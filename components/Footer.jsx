import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { SALON_INFO } from "@/data/salonData";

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
    <footer className="border-t border-[#E7C8BF] bg-gradient-to-b from-[#F5DCE5]/70 via-[#F5DCE5]/45 to-white text-[#262023]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        {/* Custom Salon Logo & Brand Identity */}
        <div className="lg:col-span-5">
          <Link href="/" className="group inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C69386] bg-white font-serif text-lg font-semibold tracking-wider text-[#262023] shadow-xs transition-transform duration-300 group-hover:scale-105">
              P
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block font-serif text-xl font-semibold tracking-[0.12em] text-[#262023]">
                {SALON_INFO.name}
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C76B91]">
                {SALON_INFO.tagline}
              </span>
            </div>
          </Link>

          <div className="mt-5 h-[1px] w-14 bg-[#C69386]" />

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#574C51]">
            Thoughtful hair cutting, styling, relaxing hair spa rituals,
            restorative treatments, and hair color in Zadeshwar, Bharuch.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B91]">
            Navigation
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 font-medium text-[#3B3337] transition-all duration-200 hover:translate-x-1 hover:text-[#C76B91]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Confirmed Salon Address */}
        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C76B91]">
            Salon Address
          </h2>
          <div className="mt-4 rounded-2xl border border-[#E7C8BF] bg-white/85 p-5 shadow-xs">
            <div className="flex items-start gap-3 text-sm text-[#3B3337]">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5DCE5] text-[#C76B91]">
                <MapPin className="h-4 w-4" />
              </span>
              <p className="leading-relaxed">{SALON_INFO.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#EED3DD] bg-white/90 px-4 py-5 text-center text-xs tracking-wide text-[#574C51]">
        {`© 2026 ${SALON_INFO.name}. All Rights Reserved.`}
      </div>
    </footer>
  );
}
