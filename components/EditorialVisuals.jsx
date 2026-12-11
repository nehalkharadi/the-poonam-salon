"use client";

import { motion } from "framer-motion";

export function HeroAtelierVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Soft ambient warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E9DFCF] via-[#F4EEE4] to-[#E2D2B8] opacity-70 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-t-[240px] rounded-b-3xl border border-[#DFD5C5] bg-gradient-to-b from-[#F5EFE6] via-[#EFE7DA] to-[#E5D9C6] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(28,25,23,0.16)]"
      >
        {/* Architectural Arch Mirror SVG */}
        <svg
          viewBox="0 0 420 500"
          className="h-auto w-full"
          role="img"
          aria-label="Architectural salon mirror and botanical atelier illustration"
        >
          <defs>
            <linearGradient id="mirrorGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCF9F4" />
              <stop offset="55%" stopColor="#F3ECE0" />
              <stop offset="100%" stopColor="#E6DAC6" />
            </linearGradient>
            <linearGradient id="brassStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8A97E" />
              <stop offset="50%" stopColor="#9A7848" />
              <stop offset="100%" stopColor="#D6BA92" />
            </linearGradient>
            <linearGradient id="terracottaTone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#B08968" />
              <stop offset="100%" stopColor="#8B6347" />
            </linearGradient>
          </defs>

          {/* Outer limewash arch */}
          <path
            d="M45 470 V195 C45 98 118 30 210 30 C302 30 375 98 375 195 V470 Z"
            fill="url(#mirrorGlass)"
            stroke="url(#brassStroke)"
            strokeWidth="2.2"
          />

          {/* Inner mirror bevel */}
          <path
            d="M65 452 V200 C65 114 130 52 210 52 C290 52 355 114 355 200 V452"
            fill="none"
            stroke="#D6C7B2"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Sunlit window reflection diagonal */}
          <polygon
            points="95,120 175,65 280,260 155,340"
            fill="#FFFFFF"
            opacity="0.38"
          />

          {/* Travertine vanity shelf */}
          <rect
            x="55"
            y="388"
            width="310"
            height="16"
            rx="4"
            fill="#DFD3C0"
            stroke="#CBBBA3"
            strokeWidth="1"
          />
          <rect x="75" y="404" width="270" height="48" fill="#EAE0D0" opacity="0.7" />

          {/* Botanical vase & olive branches */}
          <path
            d="M115 388 C110 356 120 335 135 330 C150 335 160 356 155 388 Z"
            fill="url(#terracottaTone)"
          />
          <rect x="128" y="320" width="14" height="12" rx="2" fill="#9A7154" />
          <path
            d="M135 320 C130 272 115 230 96 196"
            stroke="#5D6B54"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M135 320 C142 268 158 228 176 190"
            stroke="#5D6B54"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          {/* Leaves */}
          <ellipse cx="114" cy="245" rx="12" ry="5" transform="rotate(-35 114 245)" fill="#728168" />
          <ellipse cx="101" cy="216" rx="11" ry="4.5" transform="rotate(-25 101 216)" fill="#5D6B54" />
          <ellipse cx="152" cy="242" rx="12" ry="5" transform="rotate(30 152 242)" fill="#728168" />
          <ellipse cx="169" cy="212" rx="11" ry="4.5" transform="rotate(20 169 212)" fill="#849379" />
          <ellipse cx="136" cy="272" rx="10" ry="4" transform="rotate(-20 136 272)" fill="#849379" />

          {/* Amber apothecary serum bottles */}
          <rect x="235" y="338" width="34" height="50" rx="6" fill="#9B6B43" opacity="0.92" />
          <rect x="246" y="324" width="12" height="14" rx="2" fill="#2A2420" />
          <rect x="242" y="354" width="20" height="22" rx="2" fill="#FAF7F2" opacity="0.9" />

          <rect x="278" y="352" width="26" height="36" rx="5" fill="#B6895B" opacity="0.9" />
          <rect x="286" y="341" width="10" height="11" rx="2" fill="#2A2420" />

          {/* Minimalist Scissors & Comb motif above mirror */}
          <circle cx="210" cy="112" r="24" fill="#FAF7F2" stroke="url(#brassStroke)" strokeWidth="1.3" />
          <path
            d="M202 104 L218 120 M218 104 L202 120"
            stroke="#9A7848"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="201" cy="121" r="3.5" fill="none" stroke="#9A7848" strokeWidth="1.4" />
          <circle cx="219" cy="121" r="3.5" fill="none" stroke="#9A7848" strokeWidth="1.4" />
        </svg>

        {/* Floating editorial studio badge */}
        <div className="mt-4 flex items-center justify-between border-t border-[#D8CCB8] pt-4 text-xs tracking-wide text-[#5C5349]">
          <span className="uppercase tracking-[0.2em] font-medium">Zadeshwar · Bharuch</span>
          <span className="font-serif italic text-sm text-[#5E286D]">Bharuch No.01 Professional Salon</span>
        </div>
      </motion.div>
    </div>
  );
}

export function PillarArtwork({ variant = "hair" }) {
  if (variant === "bridal") {
    return (
      <svg viewBox="0 0 280 180" className="h-44 w-full rounded-xl bg-[#F4ECE0]" aria-hidden="true">
        <circle cx="140" cy="90" r="62" fill="#EFE3D1" />
        <path
          d="M95 145 C102 105 120 82 140 82 C160 82 178 105 185 145"
          fill="none"
          stroke="#9A7848"
          strokeWidth="1.6"
        />
        <circle cx="140" cy="64" r="22" fill="#E3D2BA" stroke="#9A7848" strokeWidth="1.4" />
        {/* Jasmine & gold hairpins */}
        <circle cx="122" cy="54" r="4" fill="#FAF7F2" />
        <circle cx="131" cy="46" r="4.5" fill="#FAF7F2" />
        <circle cx="143" cy="45" r="4" fill="#FAF7F2" />
        <circle cx="154" cy="50" r="4" fill="#FAF7F2" />
        <path d="M158 56 L172 42" stroke="#B8945A" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M161 63 L177 54" stroke="#B8945A" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "skin") {
    return (
      <svg viewBox="0 0 280 180" className="h-44 w-full rounded-xl bg-[#EEF0EA]" aria-hidden="true">
        <circle cx="140" cy="90" r="60" fill="#E2E6DC" />
        <rect x="116" y="64" width="30" height="58" rx="7" fill="#8C623D" />
        <rect x="125" y="50" width="12" height="14" rx="2" fill="#292524" />
        <rect x="122" y="82" width="18" height="22" rx="2" fill="#FAF7F2" />
        <path
          d="M156 122 C164 100 176 78 190 62"
          stroke="#4E5D47"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="174" cy="84" rx="10" ry="4.5" transform="rotate(-30 174 84)" fill="#67795F" />
        <ellipse cx="163" cy="100" rx="9" ry="4" transform="rotate(20 163 100)" fill="#7F9076" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 180" className="h-44 w-full rounded-xl bg-[#F2EBE0]" aria-hidden="true">
      <circle cx="140" cy="90" r="62" fill="#E8DCCB" />
      <path
        d="M90 120 C112 70 155 56 190 92"
        fill="none"
        stroke="#8C6A43"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M98 134 C124 88 164 76 196 108"
        fill="none"
        stroke="#B08D5B"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M108 144 C132 106 168 96 194 122"
        fill="none"
        stroke="#6B533B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="140" cy="60" r="3" fill="#B8945A" />
    </svg>
  );
}

export function FounderPortraitFrame({ name = "The Poonam Hair Salon" }) {
  return (
    <div className="relative overflow-hidden rounded-t-[180px] rounded-b-2xl border border-[#D2C4E3] bg-gradient-to-b from-[#F6F5FD] to-white p-8 text-center">
      <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-[#AE7CAD]/50 bg-[#FCF4F2] shadow-sm">
        <img
          src="/images/poonam-logo.svg"
          alt={name}
          className="block h-auto w-full object-contain"
        />
      </div>
      <p className="mt-6 font-serif text-2xl tracking-[0.06em] text-[#5E286D]">{name}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#AE7CAD]">
        Bharuch No.01 Professional Salon
      </p>
      <div className="mx-auto mt-5 h-px w-16 bg-[#C8A97E]" />
      <p className="mt-4 text-sm italic text-[#575049]">
        &ldquo;Healthy hair is never rushed. Every appointment starts with listening.&rdquo;
      </p>
    </div>
  );
}
