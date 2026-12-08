import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendWhatsAppContactNotification } from "@/lib/whatsapp";

const recentContactCache = new Map();
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

function normalizeIndianMobile(rawMobile) {
  const digits = String(rawMobile || "").replace(/\D/g, "");
  if (/^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  return null;
}

function cleanupExpiredCache(now) {
  for (const [key, timestamp] of recentContactCache.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentContactCache.delete(key);
    }
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    supabaseConfigured: Boolean(getSupabaseAdmin()),
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const fullName = String(body.fullName || "").trim();
    const mobileNumber = normalizeIndianMobile(body.mobileNumber);
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (fullName.length < 2 || fullName.length > 100) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!mobileNumber) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
        },
        { status: 400 }
      );
    }

    if (subject.length < 2 || subject.length > 120) {
      return NextResponse.json(
        { error: "Please enter a subject (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 1000) {
      return NextResponse.json(
        { error: "Please enter a message (at least 5 characters)." },
        { status: 400 }
      );
    }

    const now = Date.now();
    cleanupExpiredCache(now);
    const dedupeKey = `${mobileNumber}|${subject.toLowerCase()}|${message.toLowerCase()}`;
    if (recentContactCache.has(dedupeKey)) {
      return NextResponse.json(
        {
          error:
            "This message was already submitted recently. Please wait before sending again.",
        },
        { status: 409 }
      );
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Contact message storage is not configured on the server. Please configure Supabase environment variables.",
        },
        { status: 503 }
      );
    }

    const { data: existingMessage, error: lookupError } = await supabase
      .from("contact_messages")
      .select("id")
      .eq("mobile_number", mobileNumber)
      .eq("subject", subject)
      .eq("message", message)
      .limit(1);

    if (lookupError) {
      console.error("Supabase contact lookup failed:", lookupError.message);
      return NextResponse.json(
        { error: "Unable to process your message right now. Please try again." },
        { status: 500 }
      );
    }

    if (existingMessage && existingMessage.length > 0) {
      return NextResponse.json(
        {
          error:
            "This inquiry has already been received. Please allow the salon time to respond.",
        },
        { status: 409 }
      );
    }

    const { data: insertedRow, error: insertError } = await supabase
      .from("contact_messages")
      .insert([
        {
          full_name: fullName,
          mobile_number: mobileNumber,
          subject,
          message,
          status: "New",
        },
      ])
      .select("id, full_name, mobile_number, subject, message, status, created_at")
      .single();

    if (insertError || !insertedRow) {
      console.error("Supabase contact insert failed:", insertError?.message);
      return NextResponse.json(
        { error: "Could not submit your message right now. Please try again." },
        { status: 500 }
      );
    }

    recentContactCache.set(dedupeKey, now);

    const contactDetails = {
      id: insertedRow.id,
      fullName: insertedRow.full_name,
      mobileNumber: insertedRow.mobile_number,
      subject: insertedRow.subject,
      message: insertedRow.message,
      status: insertedRow.status,
    };

    const whatsappResult = await sendWhatsAppContactNotification(contactDetails);

    return NextResponse.json(
      {
        ok: true,
        contact: contactDetails,
        whatsapp: whatsappResult,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid contact request payload." },
      { status: 400 }
    );
  }
}
