"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_PREFILLED_MESSAGE =
  "Hello The Poonam Hair Salon, I would like to know more about your salon services.";

export default function WhatsAppContactButton({ whatsappNumber = "" }) {
  const sanitizedNumber = String(whatsappNumber || "").replace(/[^\d]/g, "");
  const isConfigured = sanitizedNumber.length >= 10;

  if (!isConfigured) {
    return (
      <div className="space-y-2.5">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-[#D2C4E3] bg-[#F6F5FD] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4E7A] opacity-75 sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 text-[#AE7CAD]" />
          Chat on WhatsApp
        </button>
        <p className="text-xs leading-relaxed text-[#6B4E7A]">
          WhatsApp chat is currently unavailable until the studio WhatsApp
          number is configured in environment variables.
        </p>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(
    WHATSAPP_PREFILLED_MESSAGE
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5E286D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F5FD] shadow-sm transition hover:bg-[#2A0E3C] sm:w-auto"
    >
      <MessageCircle className="h-4 w-4 text-[#D2C4E3]" />
      Chat on WhatsApp
    </motion.a>
  );
}
