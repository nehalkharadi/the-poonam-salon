import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import GalleryShowcase from "@/components/GalleryShowcase";
import { SALON_INFO } from "@/data/salonData";

export const metadata = {
  title: "Gallery",
  description: `Explore salon interior aesthetics, hair styling inspiration, hair color & highlights, and spa care imagery at ${SALON_INFO.name}.`,
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: `Gallery | ${SALON_INFO.name}`,
    description: `Explore studio ambience, hair styling inspiration, hair color & highlights, and spa care imagery at ${SALON_INFO.name}.`,
    url: "/gallery",
    type: "website",
  },
};

export default function GalleryPage() {
  return (
    <div className="bg-white text-[#262023]">
      {/* Gallery Header */}
      <section className="border-b border-[#EED3DD] bg-gradient-to-b from-[#F5DCE5]/65 via-[#F5DCE5]/35 to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <HeroReveal delay={0.04}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C8BF] bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C76B91]">
              <Sparkles className="h-3.5 w-3.5" />
              {SALON_INFO.tagline}
            </span>
          </HeroReveal>

          <HeroReveal delay={0.12}>
            <h1 className="mt-5 font-serif text-4xl font-medium text-[#262023] sm:text-5xl lg:text-6xl">
              Studio &amp; Style Gallery
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#574C51] sm:text-lg">
              A curated visual showcase of salon ambience, hair styling
              inspiration, dimensional color tones, and soothing spa care at{" "}
              {SALON_INFO.name}.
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
            <div className="rounded-[32px] border border-[#E7C8BF] bg-gradient-to-br from-[#F5DCE5] via-[#F9E9EF] to-white px-6 py-12 text-center shadow-[0_22px_50px_-28px_rgba(199,107,145,0.3)] sm:px-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                {SALON_INFO.name}
              </p>
              <h2 className="mx-auto mt-3 max-w-xl font-serif text-3xl font-medium text-[#262023] sm:text-4xl">
                Inspired for Your Next Look?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#574C51] sm:text-base">
                Book your appointment online and share your hair styling or
                color inspiration with us.
              </p>
              <div className="mt-7">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C76B91] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#B2587D]"
                >
                  <Calendar className="h-4 w-4 text-[#F5DCE5]" />
                  Book Appointment
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
