import { MapPin, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import BookingForm from "@/components/BookingForm";
import { SALON_INFO } from "@/data/salonData";

export const metadata = {
  title: "Book Appointment",
  description: `Request an appointment at ${SALON_INFO.name} (${SALON_INFO.tagline}), ${SALON_INFO.address}`,
  alternates: {
    canonical: "/book-appointment",
  },
  openGraph: {
    title: `Book Appointment | ${SALON_INFO.name}`,
    description: `Request your hair cut, spa, treatment, or color appointment at ${SALON_INFO.name}.`,
    url: "/book-appointment",
    type: "website",
  },
};

export default async function BookAppointmentPage({ searchParams }) {
  const params = await searchParams;
  const initialServiceId =
    typeof params?.service === "string" ? params.service : "";

  return (
    <div className="bg-white text-[#262023]">
      <section className="border-b border-[#EED3DD] bg-gradient-to-b from-[#F5DCE5]/65 via-[#F5DCE5]/35 to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <HeroReveal delay={0.04}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C8BF] bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C76B91]">
              <Sparkles className="h-3.5 w-3.5" />
              {SALON_INFO.tagline}
            </span>
          </HeroReveal>
          <HeroReveal delay={0.12}>
            <h1 className="mt-4 font-serif text-4xl font-medium text-[#262023] sm:text-5xl">
              Book Your Appointment
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.18}>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#574C51] sm:text-base">
              Select your preferred service, date, and time to submit an
              appointment request to {SALON_INFO.name}.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <FadeIn>
              <div className="rounded-3xl border border-[#E7C8BF] bg-[#F5DCE5]/40 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C76B91]">
                  Salon Location
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#262023]">
                  {SALON_INFO.name}
                </h2>
                <div className="mt-4 flex items-start gap-3 text-sm text-[#574C51]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C76B91]" />
                  <p className="leading-relaxed">{SALON_INFO.address}</p>
                </div>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[#C76B91] underline decoration-[#C69386] underline-offset-4 hover:text-[#262023]"
                >
                  Open in Google Maps
                </a>

                <div className="mt-6 border-t border-[#E7C8BF] pt-5 text-xs leading-relaxed text-[#574C51]">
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
    </div>
  );
}
