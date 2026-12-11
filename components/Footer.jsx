import Link from "next/link";
import { MapPin, ArrowUpRight, Phone } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import BrandLogo from "@/components/BrandLogo";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buildWhatsAppChatUrl } from "@/lib/whatsappUrl";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/book-appointment", label: "Book Appointment" },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppChatUrl();

  return (
    <footer className="border-t border-[#AE7CAD]/45 bg-gradient-to-b from-[#2A0E3C] via-[#3A164F] to-[#2A0E3C] text-[#E6E6FA]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        {/* Custom Salon Logo & Brand Identity */}
        <div className="lg:col-span-5">
          <Link
            href="/"
            aria-label="The Poonam Hair Salon — Home"
            className="group inline-block"
          >
            <BrandLogo size="md" />
          </Link>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#AE7CAD]">
            {SALON_INFO.tagline}
          </p>

          <div className="mt-4 h-[1px] w-14 bg-[#AE7CAD]" />

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E6E6FA]/85">
            Hair cutting, styling, hair spa, hair treatments, hair color,
            cleanups, and facial services in Zadeshwar, Bharuch.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE7CAD]">
            Navigation
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 font-medium text-[#E6E6FA] transition-all duration-200 hover:translate-x-1 hover:text-white"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#AE7CAD] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Confirmed Salon Address & Official Contact */}
        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE7CAD]">
            Salon Address &amp; Contact
          </h2>
          <div className="mt-4 space-y-4 rounded-2xl border border-[#AE7CAD]/45 bg-[#5E286D]/50 p-5 shadow-xs">
            <div className="flex items-start gap-3 text-sm text-[#E6E6FA]">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6E6FA] text-[#2A0E3C]">
                <MapPin className="h-4 w-4" />
              </span>
              <p className="leading-relaxed">{SALON_INFO.address}</p>
            </div>

            <div className="flex items-center gap-3 border-t border-[#AE7CAD]/30 pt-4 text-sm text-[#E6E6FA]">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6E6FA] text-[#2A0E3C]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D2C4E3]">
                  Phone / WhatsApp
                </p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="mt-0.5 inline-block font-semibold text-white transition hover:text-[#E6E6FA] hover:underline"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-xs transition hover:bg-[#1E9E4F]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#5E286D]/70 bg-[#2A0E3C] px-4 py-5 text-center text-xs tracking-wide text-[#E6E6FA]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
          <span>{`© 2026 ${SALON_INFO.name}. All Rights Reserved.`}</span>
          <span aria-hidden="true" className="hidden text-[#AE7CAD]/70 sm:inline">
            |
          </span>
          <span className="text-[#D2C4E3]/90">
            Designed &amp; Developed by{" "}
            <a
              href="https://nk-technology.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E6E6FA] underline decoration-[#AE7CAD]/80 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              NK Technologies
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
