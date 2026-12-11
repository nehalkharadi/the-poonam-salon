import { SALON_INFO } from "@/data/salonData";

export const DEFAULT_WHATSAPP_INQUIRY =
  "Hello The Poonam Hair Salon, I would like to know more about your salon services.";

/**
 * Sanitizes a WhatsApp phone number down to digits and returns a wa.me URL.
 */
export function buildWhatsAppChatUrl(
  message = DEFAULT_WHATSAPP_INQUIRY,
  rawNumber = SALON_INFO.whatsappNumber
) {
  const digits = String(rawNumber || SALON_INFO.whatsappNumber).replace(
    /[^\d]/g,
    ""
  );
  const baseUrl = `https://wa.me/${digits}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates the pre-filled WhatsApp message shown to customers after submitting
 * an appointment booking request.
 */
export function formatCustomerWhatsAppBookingMessage(booking) {
  const lines = [
    `Hello ${SALON_INFO.name}, I would like to confirm my appointment request:`,
    "",
    `Customer Name: ${booking.customerName}`,
    `Customer Mobile: ${booking.mobileNumber}`,
    `Selected Service: ${booking.serviceName}`,
    ...(booking.servicePrice ? [`Service Price: ${booking.servicePrice}`] : []),
    `Appointment Date: ${booking.appointmentDate}`,
    `Preferred Time: ${booking.appointmentTime}`,
  ];

  if (booking.additionalMessage) {
    lines.push(`Additional Message: ${booking.additionalMessage}`);
  }

  lines.push("", "Please confirm my appointment.");
  return lines.join("\n");
}
