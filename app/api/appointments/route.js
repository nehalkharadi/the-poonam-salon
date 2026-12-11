import { NextResponse } from "next/server";
import { ALL_SERVICES, SALON_INFO } from "@/data/salonData";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendWhatsAppOwnerNotification } from "@/lib/whatsapp";

// Short-lived in-memory guard to prevent rapid double submissions on the same instance
const recentSubmissionCache = new Map();
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

function getTodayInIST() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function formatTimeForDisplay(rawTime) {
  const value = String(rawTime || "").trim();
  const match24 = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  if (!match24) {
    return null;
  }
  const hour24 = Number(match24[1]);
  const minutes = match24[2];
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${String(hour12).padStart(2, "0")}:${minutes} ${period}`;
}

function normalizeIndianMobile(rawMobile) {
  const digits = String(rawMobile || "").replace(/\D/g, "");
  if (/^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  return null;
}

function cleanupExpiredCache(now) {
  for (const [key, timestamp] of recentSubmissionCache.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissionCache.delete(key);
    }
  }
}

export async function GET() {
  const supabaseConfigured = Boolean(getSupabaseAdmin());
  const whatsappConfigured = Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN &&
      process.env.WHATSAPP_PHONE_NUMBER_ID &&
      (process.env.WHATSAPP_BUSINESS_NUMBER || SALON_INFO.whatsappNumber)
  );

  return NextResponse.json({
    ok: true,
    supabaseConfigured,
    whatsappConfigured,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const customerName = String(body.customerName || "").trim();
    const mobileNumber = normalizeIndianMobile(body.mobileNumber);
    const serviceId = String(body.serviceId || "").trim();
    const appointmentDate = String(body.appointmentDate || "").trim();
    const formattedTime = formatTimeForDisplay(body.appointmentTime);
    const additionalMessage = String(body.additionalMessage || "")
      .trim()
      .slice(0, 500);

    // 1. Strict server-side validation
    if (customerName.length < 2 || customerName.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid full name (at least 2 characters)." },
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

    // Never trust service name, category, or price from client payload
    const trustedService = ALL_SERVICES.find((item) => item.id === serviceId);
    if (!trustedService) {
      return NextResponse.json(
        { error: "Please select a valid salon service." },
        { status: 400 }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate)) {
      return NextResponse.json(
        { error: "Please select a valid appointment date." },
        { status: 400 }
      );
    }

    const todayIST = getTodayInIST();
    if (appointmentDate < todayIST) {
      return NextResponse.json(
        { error: "Past dates cannot be selected for an appointment request." },
        { status: 400 }
      );
    }

    if (!formattedTime) {
      return NextResponse.json(
        { error: "Please select a preferred appointment time." },
        { status: 400 }
      );
    }

    const trustedPrice = trustedService.isStarting
      ? `${trustedService.price} (Starting)`
      : trustedService.price;

    // 2. Short-window duplicate submission guard
    const now = Date.now();
    cleanupExpiredCache(now);
    const dedupeKey = `${mobileNumber}|${trustedService.id}|${appointmentDate}|${formattedTime}`;
    if (recentSubmissionCache.has(dedupeKey)) {
      return NextResponse.json(
        {
          error:
            "An identical appointment request was just submitted. Please wait before submitting again.",
        },
        { status: 409 }
      );
    }

    // 3. Require configured Supabase server client (never fabricate persisted bookings)
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Appointment storage is not configured on the server. Please configure Supabase environment variables.",
        },
        { status: 503 }
      );
    }

    // 4. Check Supabase for existing pending duplicate request
    const { data: existingPending, error: lookupError } = await supabase
      .from("appointments")
      .select("id")
      .eq("mobile_number", mobileNumber)
      .eq("service_name", trustedService.name)
      .eq("appointment_date", appointmentDate)
      .eq("appointment_time", formattedTime)
      .eq("booking_status", "Pending")
      .limit(1);

    if (lookupError) {
      console.error("Supabase duplicate lookup failed:", lookupError.message);
      return NextResponse.json(
        { error: "Unable to verify appointment request right now. Please try again." },
        { status: 500 }
      );
    }

    if (existingPending && existingPending.length > 0) {
      return NextResponse.json(
        {
          error:
            "You already have a pending appointment request for this service, date, and time.",
        },
        { status: 409 }
      );
    }

    // 5. Insert appointment with server-trusted fields and default Pending status
    const { data: insertedRow, error: insertError } = await supabase
      .from("appointments")
      .insert([
        {
          customer_name: customerName,
          mobile_number: mobileNumber,
          service_category: trustedService.categoryTitle,
          service_name: trustedService.name,
          service_price: trustedPrice,
          appointment_date: appointmentDate,
          appointment_time: formattedTime,
          additional_message: additionalMessage || null,
          booking_status: "Pending",
        },
      ])
      .select(
        "id, customer_name, mobile_number, service_category, service_name, service_price, appointment_date, appointment_time, additional_message, booking_status, created_at"
      )
      .single();

    if (insertError || !insertedRow) {
      console.error("Supabase appointment insert failed:", insertError?.message);
      return NextResponse.json(
        { error: "Could not save your appointment request. Please try again." },
        { status: 500 }
      );
    }

    recentSubmissionCache.set(dedupeKey, now);

    // 6. Trigger WhatsApp notification (retain saved booking even if WhatsApp fails)
    const bookingDetails = {
      id: insertedRow.id,
      customerName: insertedRow.customer_name,
      mobileNumber: insertedRow.mobile_number,
      serviceCategory: insertedRow.service_category,
      serviceName: insertedRow.service_name,
      serviceDuration: trustedService.duration || null,
      servicePrice: insertedRow.service_price,
      appointmentDate: insertedRow.appointment_date,
      appointmentTime: insertedRow.appointment_time,
      additionalMessage: insertedRow.additional_message,
      bookingStatus: insertedRow.booking_status,
    };

    const whatsappResult = await sendWhatsAppOwnerNotification(bookingDetails);

    return NextResponse.json(
      {
        ok: true,
        booking: bookingDetails,
        whatsapp: whatsappResult,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid booking request payload." },
      { status: 400 }
    );
  }
}
