/**
 * Server-side WhatsApp Business Cloud API notification helper.
 * Never import this file in Client Components.
 */

import { SALON_INFO } from "@/data/salonData";

export function formatWhatsAppAppointmentMessage(booking) {
  return [
    "NEW APPOINTMENT REQUEST",
    "",
    `Salon: ${SALON_INFO.name}`,
    "",
    `Customer Name: ${booking.customerName}`,
    `Mobile: ${booking.mobileNumber}`,
    `Service: ${booking.serviceName}`,
    `Price: ${booking.servicePrice}`,
    `Date: ${booking.appointmentDate}`,
    `Time: ${booking.appointmentTime}`,
    ...(booking.additionalMessage
      ? [`Additional Message: ${booking.additionalMessage}`]
      : []),
    "",
    "Status: PENDING",
    "",
    "Please contact the customer to confirm the appointment.",
  ].join("\n");
}

export async function sendWhatsAppOwnerNotification(booking) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const businessNumber =
    process.env.WHATSAPP_BUSINESS_NUMBER || SALON_INFO.whatsappNumber;
  const templateName = (process.env.WHATSAPP_TEMPLATE_NAME || "").trim();

  if (!accessToken || !phoneNumberId || !businessNumber) {
    return {
      sent: false,
      status: "not_configured",
      message:
        "WhatsApp notification credentials are not configured on the server.",
    };
  }

  const recipient = businessNumber.replace(/[^\d]/g, "");
  if (!recipient) {
    return {
      sent: false,
      status: "failed",
      message: "Configured WHATSAPP_BUSINESS_NUMBER is invalid.",
    };
  }

  const formattedMessage = formatWhatsAppAppointmentMessage(booking);
  const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(
    phoneNumberId
  )}/messages`;

  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        to: recipient,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en" },
          ...(templateName !== "hello_world"
            ? {
                components: [
                  {
                    type: "body",
                    parameters: [
                      { type: "text", text: booking.customerName },
                      { type: "text", text: booking.mobileNumber },
                      { type: "text", text: booking.serviceName },
                      { type: "text", text: booking.servicePrice },
                      { type: "text", text: booking.appointmentDate },
                      { type: "text", text: booking.appointmentTime },
                    ],
                  },
                ],
              }
            : {}),
        },
      }
    : {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "text",
        text: {
          preview_url: false,
          body: formattedMessage,
        },
      };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const apiErr =
        data?.error?.message ||
        `WhatsApp Cloud API returned HTTP ${response.status}.`;
      console.error("WhatsApp notification error:", apiErr);
      return {
        sent: false,
        status: "failed",
        message: "Booking saved, but WhatsApp notification failed to deliver.",
      };
    }

    return {
      sent: true,
      status: "sent",
      messageId: data?.messages?.[0]?.id || null,
      message: "Salon owner notified via WhatsApp.",
    };
  } catch (error) {
    console.error("WhatsApp network error:", error?.message || error);
    return {
      sent: false,
      status: "failed",
      message: "Booking saved, but WhatsApp notification request failed.",
    };
  }
}

export function formatWhatsAppContactMessage(contact) {
  return [
    "NEW CONTACT INQUIRY",
    "",
    "Salon: The Poonam Hair Salon",
    "",
    `Full Name: ${contact.fullName}`,
    `Mobile: ${contact.mobileNumber}`,
    `Subject: ${contact.subject}`,
    `Message: ${contact.message}`,
  ].join("\n");
}

export async function sendWhatsAppContactNotification(contact) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const businessNumber =
    process.env.WHATSAPP_BUSINESS_NUMBER || SALON_INFO.whatsappNumber;

  if (!accessToken || !phoneNumberId || !businessNumber) {
    return {
      sent: false,
      status: "not_configured",
      message: "WhatsApp notification credentials are not configured.",
    };
  }

  const recipient = businessNumber.replace(/[^\d]/g, "");
  if (!recipient) {
    return {
      sent: false,
      status: "failed",
      message: "Configured WHATSAPP_BUSINESS_NUMBER is invalid.",
    };
  }

  const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(
    phoneNumberId
  )}/messages`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "text",
        text: {
          preview_url: false,
          body: formatWhatsAppContactMessage(contact),
        },
      }),
    });

    if (!response.ok) {
      return {
        sent: false,
        status: "failed",
        message: "Message saved, but WhatsApp notification failed to deliver.",
      };
    }

    return {
      sent: true,
      status: "sent",
      message: "Salon notified via WhatsApp.",
    };
  } catch {
    return {
      sent: false,
      status: "failed",
      message: "Message saved, but WhatsApp notification request failed.",
    };
  }
}
