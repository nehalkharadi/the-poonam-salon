import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import FullServicesCatalog from "@/components/FullServicesCatalog";
import { SALON_INFO } from "@/data/salonData";

export const metadata = {
  title: "Our Services",
  description: `Discover professional hair care, styling and treatment services at ${SALON_INFO.name}.`,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Our Services | ${SALON_INFO.name}`,
    description: `Discover Hair Cut & Styling, Hair Massage & Spa, Hair Treatments, Hair Color & Highlights, Cleanup, Lotus Facial, and Organic Facial at ${SALON_INFO.name}.`,
    url: "/services",
    type: "website",
  },
};

export default async function ServicesPage({ searchParams }) {
  const params = await searchParams;
  const highlightCategory =
    typeof params?.category === "string" ? params.category : "";

  return (
    <div className="bg-white text-[#2D1824]">
      {/* Page Header */}
      <section className="border-b border-[#E4C7BE] bg-gradient-to-b from-[#F5E5E1]/75 via-[#FCF4F2] to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <HeroReveal delay={0.04}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C18879]/60 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E6759]">
              <Sparkles className="h-3.5 w-3.5 text-[#521D3D]" />
              {SALON_INFO.tagline}
            </span>
          </HeroReveal>

          <HeroReveal delay={0.12}>
            <h1 className="mt-5 font-serif text-4xl font-medium text-[#521D3D] sm:text-5xl lg:text-6xl">
              Our Services
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5B4552] sm:text-lg">
              Discover professional hair care, styling and treatment services at{" "}
              {SALON_INFO.name}.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Complete Service Menu */}
      <FullServicesCatalog highlightCategory={highlightCategory} />

      {/* Final Book Your Appointment CTA Section */}
      <section className="bg-[#FCF4F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[32px] border border-[#C18879]/60 bg-gradient-to-br from-[#F5E5E1] via-[#FCF4F2] to-white px-6 py-12 text-center shadow-[0_22px_50px_-28px_rgba(82,29,61,0.22)] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#C18879]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -left-14 h-52 w-52 rounded-full border border-[#C18879]/30"
              />

              <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-[#9E6759]">
                {SALON_INFO.name}
              </p>
              <h2 className="relative mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium text-[#521D3D] sm:text-4xl">
                Book Your Appointment
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5B4552] sm:text-base">
                Choose your preferred service and reserve a time that suits your
                schedule at our Zadeshwar, Bharuch studio.
              </p>
              <div className="relative mt-8">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#521D3D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FCF4F2] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#3D142C]"
                >
                  <Calendar className="h-4 w-4 text-[#E4C7BE]" />
                  Book Your Appointment
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
