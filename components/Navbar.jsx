"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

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
    <header className="sticky top-0 z-50 border-b border-[#E4C7BE] bg-[#FCF4F2]/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        {/* Custom Salon Logo */}
        <Link
          href="/"
          aria-label="THE POONAM SALON — Home"
          className="group flex shrink-0 items-center"
        >
          <BrandLogo variant="header" animated priority />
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
                    ? "font-semibold text-[#521D3D]"
                    : "font-medium text-[#5B4552] hover:text-[#521D3D]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#C18879]"
                  />
                )}
              </Link>
            );
          })}
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 rounded-full bg-[#521D3D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FCF4F2] shadow-sm transition hover:bg-[#3D142C]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#E4C7BE]" />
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C18879]/60 bg-white text-[#521D3D] transition hover:bg-[#F5E5E1] lg:hidden"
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
            className="max-h-[calc(100dvh-74px)] overflow-y-auto border-t border-[#E4C7BE] bg-[#FCF4F2] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "bg-[#F5E5E1] font-semibold text-[#521D3D]"
                        : "text-[#521D3D] hover:bg-[#F5E5E1]/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#521D3D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FCF4F2] transition hover:bg-[#3D142C]"
              >
                <Calendar className="h-4 w-4 text-[#E4C7BE]" />
                Book Appointment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
