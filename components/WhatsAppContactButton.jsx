"use client";

import { motion } from "framer-motion";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SALON_INFO } from "@/data/salonData";
import {
  buildWhatsAppChatUrl,
  DEFAULT_WHATSAPP_INQUIRY,
} from "@/lib/whatsappUrl";

export default function WhatsAppContactButton({
  whatsappNumber = SALON_INFO.whatsappNumber,
  message = DEFAULT_WHATSAPP_INQUIRY,
  label = "Chat on WhatsApp",
  className = "",
}) {
  const effectiveNumber = whatsappNumber || SALON_INFO.whatsappNumber;
  const whatsappUrl = buildWhatsAppChatUrl(message, effectiveNumber);

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#1E9E4F] sm:w-auto ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 text-white" />
      {label}
    </motion.a>
  );
}
