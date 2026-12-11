import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import GalleryShowcase from "@/components/GalleryShowcase";
import { SALON_INFO } from "@/data/salonData";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Salon Gallery — Hair Styling, Color & Interior in Bharuch",
  description:
    "View salon interior photos, hair cut and styling looks, hair color highlights, and hair spa care rooms at The Poonam Hair Salon in Zadeshwar, Bharuch.",
  path: "/gallery",
  keywords: [
    "Hair Styling Gallery Bharuch",
    "Hair Color & Highlights Bharuch",
    "The Poonam Hair Salon Photos",
  ],
  ogImageAlt: "Gallery of The Poonam Hair Salon in Zadeshwar, Bharuch",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Gallery", path: "/gallery" },
]);

export default function GalleryPage() {
  return (
    <div className="bg-white text-[#2A0E3C]">
      {/* Gallery Header */}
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
              Salon Gallery
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B3359] sm:text-lg">
              Take a look at our Zadeshwar, Bharuch salon space, hair styling
              looks, hair color ideas, and skin care area at {SALON_INFO.name}.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Horizontal Scroll + Masonry Grid + Accessible Lightbox */}
      <GalleryShowcase />

      {/* Final Appointment CTA */}
      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-[32px] border border-[#AE7CAD]/60 bg-gradient-to-br from-[#E6E6FA] via-[#F6F5FD] to-white px-6 py-12 text-center shadow-[0_22px_50px_-28px_rgba(42,14,60,0.22)] sm:px-12">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#5E286D]">
                {SALON_INFO.name}
              </p>
              <h2 className="mx-auto mt-3 max-w-xl font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                Inspired for Your Next Look?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4B3359] sm:text-base">
                Book your appointment online and let us know the hair or skin
                service you would like.
              </p>
              <div className="mt-7">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5E286D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F5FD] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#2A0E3C]"
                >
                  <Calendar className="h-4 w-4 text-[#D2C4E3]" />
                  Book Appointment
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
