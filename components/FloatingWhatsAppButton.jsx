"use client";

import { motion } from "framer-motion";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SALON_INFO } from "@/data/salonData";
import { buildWhatsAppChatUrl } from "@/lib/whatsappUrl";

export default function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppChatUrl();

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SALON_INFO.name} on WhatsApp (${SALON_INFO.phoneDisplay})`}
      initial={{ opacity: 0, scale: 0.9, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#AE7CAD]/60 bg-[#2A0E3C] p-2.5 pr-2.5 text-[#F6F5FD] shadow-[0_14px_34px_-10px_rgba(42,14,60,0.45)] transition-colors hover:bg-[#5E286D] sm:bottom-6 sm:right-6 sm:py-2.5 sm:pl-2.5 sm:pr-4"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs">
        <WhatsAppIcon className="h-5 w-5" />
      </span>
      <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
}
