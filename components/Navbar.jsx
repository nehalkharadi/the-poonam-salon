"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EED3DD] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Custom Salon Logo (preserved emblem + brand identity) */}
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C69386] bg-[#F5DCE5] font-serif text-base font-semibold tracking-wider text-[#262023] shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 sm:text-lg">
            P
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-base font-semibold tracking-[0.09em] text-[#262023] sm:text-xl sm:tracking-[0.14em]">
              {SALON_INFO.name}
            </span>
            <span className="block truncate text-[9px] font-medium uppercase tracking-[0.13em] text-[#C76B91] sm:text-[10px] sm:tracking-[0.2em]">
              {SALON_INFO.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.startsWith("/#") && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm tracking-wide transition-colors ${
                  isActive
                    ? "font-semibold text-[#C76B91]"
                    : "font-medium text-[#3B3337] hover:text-[#C76B91]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#C69386]"
                  />
                )}
              </Link>
            );
          })}
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-full bg-[#C76B91] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-[#B2587D]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#F5DCE5]" />
              Book Appointment
            </Link>
          </motion.div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7C8BF] bg-[#F5DCE5]/50 text-[#262023] transition hover:bg-[#F5DCE5] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#EED3DD] bg-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#262023] transition hover:bg-[#F5DCE5]/60 hover:text-[#C76B91]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C76B91] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#B2587D]"
              >
                <Calendar className="h-4 w-4 text-[#F5DCE5]" />
                Book Appointment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
