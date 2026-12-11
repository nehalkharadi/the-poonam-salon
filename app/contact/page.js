import Link from "next/link";
import { Calendar, MapPin, Phone, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import ContactForm from "@/components/ContactForm";
import WhatsAppContactButton from "@/components/WhatsAppContactButton";
import { SALON_INFO } from "@/data/salonData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Contact — Salon in Zadeshwar, Bharuch",
  description: `Contact ${SALON_INFO.name} at ${SALON_INFO.address} Message us on WhatsApp or send a salon inquiry online.`,
  path: "/contact",
  keywords: [
    "Contact The Poonam Hair Salon",
    "Salon Address Zadeshwar Bharuch",
    "Rang Complex INOX Zadeshwar Salon",
  ],
  ogImageAlt: "Contact The Poonam Hair Salon in Zadeshwar, Bharuch",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER ||
    process.env.WHATSAPP_BUSINESS_NUMBER ||
    SALON_INFO.whatsappNumber;

  return (
    <div className="bg-white text-[#2A0E3C]">
      {/* Page Header */}
      <section className="border-b border-[#D2C4E3] bg-gradient-to-b from-[#E6E6FA]/75 via-[#F6F5FD] to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <HeroReveal delay={0.04}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AE7CAD]/60 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E286D]">
              <Sparkles className="h-3.5 w-3.5 text-[#5E286D]" />
              {SALON_INFO.tagline}
            </span>
          </HeroReveal>

          <HeroReveal delay={0.12}>
            <h1 className="mt-5 font-serif text-4xl font-medium text-[#5E286D] sm:text-5xl lg:text-6xl">
              Contact {SALON_INFO.name}
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B3359] sm:text-lg">
              Have a question or want to visit us? Reach out to{" "}
              {SALON_INFO.name} in Zadeshwar, Bharuch.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Salon Information, WhatsApp Contact & Contact Form */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Salon Info + WhatsApp Column */}
          <div className="space-y-6 lg:col-span-5">
            <FadeIn>
              <div className="rounded-3xl border border-[#D2C4E3] bg-[#F6F5FD] p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5E286D]">
                  Salon Information
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#5E286D]">
                  {SALON_INFO.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E286D]">
                  {SALON_INFO.tagline}
                </p>

                <div className="mt-6 h-[1px] w-14 bg-[#AE7CAD]" />

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#D2C4E3] bg-white text-[#5E286D]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B4E7A]">
                        Address
                      </p>
                      <p className="mt-1.5 text-base leading-relaxed text-[#2A0E3C]">
                        {SALON_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-[#D2C4E3]/70 pt-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#D2C4E3] bg-white text-[#5E286D]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B4E7A]">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={SALON_INFO.phoneHref}
                        className="mt-1.5 inline-block text-base font-semibold text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4 transition hover:text-[#2A0E3C]"
                      >
                        {SALON_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="rounded-3xl border border-[#D2C4E3] bg-white p-7 shadow-[0_14px_34px_-24px_rgba(42,14,60,0.18)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#1E6F3D]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                      WhatsApp Contact
                    </p>
                    <h2 className="font-serif text-2xl font-medium text-[#5E286D]">
                      Connect Directly
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4B3359]">
                  Message {SALON_INFO.name} directly on WhatsApp at{" "}
                  <a
                    href={SALON_INFO.phoneHref}
                    className="font-semibold text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>{" "}
                  to ask about services or pricing.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <WhatsAppContactButton whatsappNumber={whatsappNumber} />
                  <a
                    href={SALON_INFO.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5E286D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E286D] transition hover:bg-[#5E286D] hover:text-white sm:w-auto"
                  >
                    <Phone className="h-4 w-4" />
                    Call Salon
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.1}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="bg-white pb-16 pt-2 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[32px] border border-[#AE7CAD]/60 bg-gradient-to-br from-[#E6E6FA] via-[#F6F5FD] to-white px-6 py-12 text-center shadow-[0_22px_50px_-28px_rgba(42,14,60,0.22)] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#AE7CAD]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -left-14 h-52 w-52 rounded-full border border-[#AE7CAD]/30"
              />

              <p className="relative text-xs font-semibold tracking-[0.16em] text-[#5E286D]">
                {SALON_INFO.name}
              </p>
              <h2 className="relative mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                Ready for Your Next Look?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4B3359] sm:text-base">
                Choose your service and send an appointment request online.
              </p>
              <div className="relative mt-8">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#5E286D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F5FD] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#2A0E3C]"
                >
                  <Calendar className="h-4 w-4 text-[#D2C4E3]" />
                  Book Your Appointment
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
