import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import FullServicesCatalog from "@/components/FullServicesCatalog";
import { SALON_INFO } from "@/data/salonData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Services & Prices — Hair Cut, Hair Spa & Facial in Bharuch",
  description:
    "Explore hair cut in Bharuch, hair spa in Bharuch, keratin treatments, highlights, cleanups, and Lotus or organic facial in Bharuch at The Poonam Hair Salon.",
  path: "/services",
  keywords: [
    "Hair Cut Price Bharuch",
    "Hair Spa Price Bharuch",
    "Keratin Treatment Bharuch",
    "Lotus Facial Bharuch",
    "Organic Facial Bharuch",
  ],
  ogImageAlt:
    "Hair Cut, Hair Spa, Hair Treatments & Facials at The Poonam Hair Salon in Bharuch",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default async function ServicesPage({ searchParams }) {
  const params = await searchParams;
  const highlightCategory =
    typeof params?.category === "string" ? params.category : "";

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
              Our Services
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B3359] sm:text-lg">
              Discover professional hair care, hair spa, styling, hair
              treatments, hair color, cleanups, and facial services at{" "}
              {SALON_INFO.name} in Zadeshwar, Bharuch.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Complete Service Menu */}
      <FullServicesCatalog highlightCategory={highlightCategory} />

      {/* Final Book Your Appointment CTA Section */}
      <section className="bg-[#F6F5FD] py-16 sm:py-20">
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
                Book Your Appointment
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4B3359] sm:text-base">
                Select your hair or facial service and request a time slot at
                our Zadeshwar, Bharuch salon.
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
