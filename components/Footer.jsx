import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";
import BrandLogo from "@/components/BrandLogo";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/book-appointment", label: "Book Appointment" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#AE7CAD]/45 bg-gradient-to-b from-[#2A0E3C] via-[#3A164F] to-[#2A0E3C] text-[#E6E6FA]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        {/* Custom Salon Logo & Brand Identity */}
        <div className="lg:col-span-5">
          <Link
            href="/"
            aria-label="THE POONAM SALON — Home"
            className="group inline-block"
          >
            <BrandLogo size="md" />
          </Link>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#AE7CAD]">
            {SALON_INFO.tagline}
          </p>

          <div className="mt-4 h-[1px] w-14 bg-[#AE7CAD]" />

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E6E6FA]/85">
            Thoughtful hair cutting, styling, relaxing hair spa rituals,
            restorative treatments, and skin care in Zadeshwar, Bharuch.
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

        {/* Confirmed Salon Address */}
        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AE7CAD]">
            Salon Address
          </h2>
          <div className="mt-4 rounded-2xl border border-[#AE7CAD]/45 bg-[#5E286D]/50 p-5 shadow-xs">
            <div className="flex items-start gap-3 text-sm text-[#E6E6FA]">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6E6FA] text-[#2A0E3C]">
                <MapPin className="h-4 w-4" />
              </span>
              <p className="leading-relaxed">{SALON_INFO.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#5E286D]/70 bg-[#2A0E3C] px-4 py-5 text-center text-xs tracking-wide text-[#E6E6FA]/80">
        {`© 2026 ${SALON_INFO.name}. All Rights Reserved.`}
      </div>
    </footer>
  );
}
