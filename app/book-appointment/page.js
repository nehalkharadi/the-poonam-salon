import { MapPin, Phone, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import BookingForm from "@/components/BookingForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SALON_INFO } from "@/data/salonData";
import { buildWhatsAppChatUrl } from "@/lib/whatsappUrl";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Book Appointment — Hair & Facial Salon in Bharuch",
  description: `Book an appointment online at ${SALON_INFO.name} in Zadeshwar, Bharuch for hair cuts, hair spa, keratin hair treatments, hair color, cleanups, or facials.`,
  path: "/book-appointment",
  keywords: [
    "Book Salon Appointment Bharuch",
    "Online Hair Salon Booking Zadeshwar",
  ],
  ogImageAlt: "Book Appointment at The Poonam Hair Salon in Zadeshwar, Bharuch",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Book Appointment", path: "/book-appointment" },
]);

export default async function BookAppointmentPage({ searchParams }) {
  const params = await searchParams;
  const initialServiceId =
    typeof params?.service === "string" ? params.service : "";

  return (
    <div className="bg-white text-[#2A0E3C]">
      <section className="border-b border-[#D2C4E3] bg-gradient-to-b from-[#E6E6FA]/75 via-[#F6F5FD] to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <HeroReveal delay={0.04}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AE7CAD]/60 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E286D]">
              <Sparkles className="h-3.5 w-3.5 text-[#5E286D]" />
              {SALON_INFO.tagline}
            </span>
          </HeroReveal>
          <HeroReveal delay={0.12}>
            <h1 className="mt-4 font-serif text-4xl font-medium text-[#5E286D] sm:text-5xl">
              Book Your Appointment
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.18}>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B3359] sm:text-base">
              Select your preferred hair cut, hair spa, treatment, cleanup, or
              facial service along with a date and time to request an
              appointment at {SALON_INFO.name} in Zadeshwar, Bharuch.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <FadeIn>
              <div className="rounded-3xl border border-[#D2C4E3] bg-[#F6F5FD] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                  Salon Location
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#5E286D]">
                  {SALON_INFO.name}
                </h2>
                <div className="mt-4 flex items-start gap-3 text-sm text-[#4B3359]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5E286D]" />
                  <p className="leading-relaxed">{SALON_INFO.address}</p>
                </div>
                <div className="mt-3.5 flex items-center gap-3 text-sm text-[#4B3359]">
                  <Phone className="h-4 w-4 shrink-0 text-[#5E286D]" />
                  <a
                    href={SALON_INFO.phoneHref}
                    className="font-semibold text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4 hover:text-[#2A0E3C]"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppChatUrl(
                      "Hello The Poonam Hair Salon, I would like to book an appointment."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-xs transition hover:bg-[#1E9E4F]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4 hover:text-[#2A0E3C]"
                  >
                    Open in Google Maps
                  </a>
                </div>

                <div className="mt-6 border-t border-[#D2C4E3] pt-5 text-xs leading-relaxed text-[#4B3359]">
                  Submitted dates and times are treated as appointment requests
                  and remain <strong>Pending</strong> until confirmed by the
                  salon.
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-8">
            <BookingForm initialServiceId={initialServiceId} />
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
