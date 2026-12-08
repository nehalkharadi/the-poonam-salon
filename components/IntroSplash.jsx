"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SALON_INFO } from "@/data/salonData";

const INTRO_DURATION_MS = 2800;
const EASE_LUXURY = [0.22, 1, 0.36, 1];
const POONAM_LETTERS = ["P", "O", "O", "N", "A", "M"];

export default function IntroSplash() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => pathname === "/");

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = prefersReducedMotion ? 500 : INTRO_DURATION_MS;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setVisible(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="poonam-text-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: prefersReducedMotion ? 0 : -32,
            transition: { duration: 0.7, ease: EASE_LUXURY },
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to THE POONAM SALON"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FCF4F2] via-[#F5E5E1] to-[#FCF4F2] px-4 text-center"
        >
          {/* Soft Ambient Rose-Gold Aura */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 0.55 }}
            transition={{ duration: 1.8, ease: EASE_LUXURY }}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#F5E5E1] via-white to-[#E4C7BE] blur-3xl sm:h-[460px] sm:w-[460px]"
          />

          {/* Subtle Decorative Framed Border */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_LUXURY }}
            className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C18879]/35 sm:inset-8 sm:rounded-3xl"
          />

          {/* Skip Button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-5 top-5 z-10 rounded-full border border-[#C18879]/50 bg-white/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#521D3D] backdrop-blur-xs transition hover:bg-[#521D3D] hover:text-white sm:right-12 sm:top-11 sm:px-4 sm:text-[11px]"
          >
            Skip
          </button>

          {/* Animated Typography Centerpiece: THE POONAM SALON */}
          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-2">
            {/* "THE" */}
            <motion.span
              initial={{ opacity: 0, y: 12, letterSpacing: "0.22em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.38em" }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE_LUXURY }}
              className="pl-[0.38em] font-serif text-lg font-semibold uppercase text-[#C18879] min-[375px]:text-xl sm:text-2xl md:text-3xl"
            >
              THE
            </motion.span>

            {/* "POONAM" — Staggered Masked Letter-by-Letter Reveal */}
            <p
              aria-label="THE POONAM SALON"
              className="mt-2 flex items-center justify-center gap-[0.1em] overflow-hidden py-2 font-serif text-[38px] font-semibold text-[#521D3D] min-[375px]:text-5xl sm:gap-[0.18em] sm:text-7xl md:text-8xl"
            >
              {POONAM_LETTERS.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{
                    y: prefersReducedMotion ? 0 : "105%",
                    opacity: 0,
                  }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: prefersReducedMotion ? 0 : 0.24 + index * 0.075,
                    ease: EASE_LUXURY,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </p>

            {/* "SALON" with Expanding Rose-Gold Hairlines */}
            <div className="mt-2.5 flex items-center justify-center gap-3 sm:mt-3 sm:gap-6">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.85, ease: EASE_LUXURY }}
                className="h-[1.5px] w-7 origin-right bg-[#C18879] min-[375px]:w-10 sm:w-24"
              />
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.24em" }}
                animate={{ opacity: 1, letterSpacing: "0.42em" }}
                transition={{ duration: 0.85, delay: 0.78, ease: EASE_LUXURY }}
                className="pl-[0.42em] font-sans text-xs font-semibold uppercase text-[#521D3D] min-[375px]:text-sm sm:text-base md:text-lg"
              >
                SALON
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.85, ease: EASE_LUXURY }}
                className="h-[1.5px] w-7 origin-left bg-[#C18879] min-[375px]:w-10 sm:w-24"
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.15, ease: EASE_LUXURY }}
              className="mt-4 pl-[0.18em] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E6759] sm:mt-5 sm:pl-[0.22em] sm:text-xs sm:tracking-[0.22em]"
            >
              {SALON_INFO.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
