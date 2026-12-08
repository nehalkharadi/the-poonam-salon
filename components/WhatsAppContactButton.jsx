"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_PREFILLED_MESSAGE =
  "Hello THE POONAM SALON, I would like to know more about your salon services.";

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
          className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-[#E7C8BF] bg-[#F5DCE5]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B5E64] opacity-75 sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 text-[#C76B91]" />
          Chat on WhatsApp
        </button>
        <p className="text-xs leading-relaxed text-[#6B5E64]">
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
      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C76B91] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#B2587D] sm:w-auto"
    >
      <MessageCircle className="h-4 w-4 text-[#F5DCE5]" />
      Chat on WhatsApp
    </motion.a>
  );
}
