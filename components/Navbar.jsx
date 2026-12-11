"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SALON_INFO } from "@/data/salonData";
import { buildWhatsAppChatUrl } from "@/lib/whatsappUrl";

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
  const whatsappChatUrl = buildWhatsAppChatUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-[#AE7CAD]/45 bg-[#E6E6FA]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        {/* Custom Salon Logo */}
        <Link
          href="/"
          aria-label="The Poonam Hair Salon — Home"
          className="group flex shrink-0 items-center"
        >
          <BrandLogo variant="header" animated priority />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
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
                    ? "font-semibold text-[#2A0E3C]"
                    : "font-medium text-[#5E286D] hover:text-[#2A0E3C]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#5E286D]"
                  />
                )}
              </Link>
            );
          })}

          <div className="flex items-center gap-2.5 pl-1">
            <a
              href={SALON_INFO.phoneHref}
              aria-label={`Call ${SALON_INFO.name} at ${SALON_INFO.phoneDisplay}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#AE7CAD]/65 bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#5E286D] transition hover:border-[#5E286D] hover:bg-white hover:text-[#2A0E3C]"
            >
              <Phone className="h-3.5 w-3.5 text-[#5E286D]" />
              <span className="hidden xl:inline">{SALON_INFO.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>

            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${SALON_INFO.name} at ${SALON_INFO.phoneDisplay}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/50 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#1E6F3D] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 rounded-full bg-[#5E286D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6E6FA] shadow-sm transition hover:bg-[#2A0E3C]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#E6E6FA]" />
                Book Appointment
              </Link>
            </motion.div>
          </div>
        </nav>

        {/* Mobile Quick Actions + Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SALON_INFO.phoneHref}
            aria-label={`Call ${SALON_INFO.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AE7CAD]/60 bg-white text-[#5E286D] transition hover:bg-[#5E286D] hover:text-white sm:w-auto sm:gap-1.5 sm:px-3.5"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden text-xs font-semibold sm:inline">Call</span>
          </a>

          <a
            href={whatsappChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp (${SALON_INFO.phoneDisplay})`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/55 bg-white text-[#1E6F3D] transition hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AE7CAD]/60 bg-white text-[#2A0E3C] transition hover:bg-[#5E286D] hover:text-[#E6E6FA]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="max-h-[calc(100dvh-74px)] overflow-y-auto border-t border-[#AE7CAD]/45 bg-[#F6F5FD] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1 px-4 py-4"
            >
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
                        ? "bg-[#E6E6FA] font-semibold text-[#2A0E3C]"
                        : "text-[#5E286D] hover:bg-[#E6E6FA]/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href={SALON_INFO.phoneHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#5E286D] bg-white px-4 py-3 text-xs font-semibold text-[#5E286D] transition hover:bg-[#5E286D] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Salon
                </a>
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#1E9E4F]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>

              <p className="pt-1 text-center text-xs font-medium text-[#5E286D]">
                Phone / WhatsApp:{" "}
                <a href={SALON_INFO.phoneHref} className="underline">
                  {SALON_INFO.phoneDisplay}
                </a>
              </p>

              <Link
                href="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#5E286D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#E6E6FA] transition hover:bg-[#2A0E3C]"
              >
                <Calendar className="h-4 w-4 text-[#E6E6FA]" />
                Book Appointment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
