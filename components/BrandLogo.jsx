"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SALON_INFO } from "@/data/salonData";

export default function BrandLogo({
  variant = "card",
  size = "sm",
  animated = false,
  priority = false,
  className = "",
}) {
  const isHeader = variant === "header";

  const sizeClasses = isHeader
    ? "w-[106px] min-[375px]:w-[120px] sm:w-[144px]"
    : size === "lg"
    ? "w-56 sm:w-72"
    : size === "md"
    ? "w-48 sm:w-60"
    : "w-[110px] sm:w-[132px]";

  const logoElement = isHeader ? (
    <div
      className={`relative transition-transform duration-300 group-hover:scale-[1.03] ${sizeClasses} ${className}`}
    >
      <Image
        src="/images/poonam-logo-header.png"
        alt={`${SALON_INFO.name} — ${SALON_INFO.tagline}`}
        width={788}
        height={428}
        priority={priority}
        sizes="(max-width: 640px) 118px, 144px"
        className="block h-auto w-full object-contain"
      />
    </div>
  ) : (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#AE7CAD]/45 bg-[#FCF4F2] transition-transform duration-300 group-hover:scale-[1.02] ${sizeClasses} ${className}`}
    >
      <Image
        src="/images/poonam-logo.png"
        alt={`${SALON_INFO.name} — ${SALON_INFO.tagline}`}
        width={1024}
        height={649}
        priority={priority}
        sizes={
          size === "lg"
            ? "(max-width: 640px) 256px, 288px"
            : "(max-width: 640px) 208px, 240px"
        }
        className="block h-auto w-full object-contain"
      />
    </div>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {logoElement}
      </motion.div>
    );
  }

  return logoElement;
}
