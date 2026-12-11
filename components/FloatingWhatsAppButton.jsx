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
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/85 bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-colors hover:bg-[#1EBE5D] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </motion.a>
  );
}
