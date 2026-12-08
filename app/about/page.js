import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Sparkles,
  Scissors,
  Heart,
  ShieldCheck,
} from "lucide-react";
import {
  FadeIn,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { SALON_INFO, WHY_CHOOSE_US } from "@/data/salonData";

export const metadata = {
  title: "About Us",
  description: `Learn about ${SALON_INFO.name} (${SALON_INFO.tagline}) — our salon philosophy, hair care approach, and Zadeshwar, Bharuch studio.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${SALON_INFO.name}`,
    description: `Learn about ${SALON_INFO.name} (${SALON_INFO.tagline}) in Zadeshwar, Bharuch.`,
    url: "/about",
    type: "website",
  },
};

const APPROACH_ICONS = [Scissors, Sparkles, Heart, ShieldCheck];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#2D1824]">
      {/* About Us Hero Section */}
      <section className="border-b border-[#E4C7BE] bg-gradient-to-b from-[#F5E5E1]/75 via-[#FCF4F2] to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <HeroReveal delay={0.04}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C18879]/60 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E6759]">
                <Sparkles className="h-3.5 w-3.5 text-[#521D3D]" />
                {SALON_INFO.tagline}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#521D3D] sm:text-5xl lg:text-6xl">
                {SALON_INFO.name}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-[#5B4552] sm:text-lg">
                Welcome to {SALON_INFO.name} in Zadeshwar, Bharuch—a serene,
                modern beauty space dedicated to thoughtful hair styling,
                restorative hair care, relaxing scalp spa rituals, and tailored
                treatments.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5B4552]">
                Every session is centered on unhurried personal attention,
                helping you feel comfortable in our studio and confident in a
                refined, wearable look tailored to your natural hair.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#521D3D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FCF4F2] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#3D142C] sm:w-auto"
                >
                  <Calendar className="h-4 w-4 text-[#E4C7BE]" />
                  Book Appointment
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#521D3D] bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#521D3D] transition duration-200 hover:-translate-y-0.5 hover:bg-[#521D3D] hover:text-[#FCF4F2] sm:w-auto"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.15} className="lg:col-span-6">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#C18879]/60 bg-[#FCF4F2] p-2.5 shadow-[0_24px_55px_-24px_rgba(82,29,61,0.22)]">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero-salon.jpg"
                  alt="THE POONAM SALON interior with blush cream seating, white marble, and rose-gold mirrors"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* Salon Philosophy & Visual Story */}
      <section className="border-b border-[#E4C7BE] bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-5">
            <div className="group relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-t-[140px] rounded-b-3xl border border-[#C18879]/60 bg-[#FCF4F2] p-3 shadow-[0_22px_50px_-24px_rgba(82,29,61,0.2)] sm:rounded-t-[200px]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[128px] rounded-b-2xl sm:rounded-t-[188px]">
                <Image
                  src="/images/about-salon.jpg"
                  alt="Styling station at THE POONAM SALON with blush chair and rose-gold mirror"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E6759]">
                Our Service Approach
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#521D3D] sm:text-4xl">
                Hair Styling, Spa Care &amp; Treatments Tailored Around You
              </h2>
              <div className="mt-4 h-[1.5px] w-14 bg-[#C18879]" />
              <p className="mt-6 text-base leading-relaxed text-[#5B4552]">
                Great hair begins with listening. Before any cut, spa ritual,
                treatment, or color service, we take time to understand your
                hair texture, styling routine, and the look you want to carry
                effortlessly beyond the salon chair.
              </p>

              <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2">
                {WHY_CHOOSE_US.map((item, idx) => {
                  const Icon = APPROACH_ICONS[idx % APPROACH_ICONS.length];
                  return (
                    <StaggerItem key={item.title}>
                      <div className="h-full rounded-2xl border border-[#E4C7BE] bg-[#FCF4F2] p-5 transition hover:border-[#C18879] hover:bg-[#F5E5E1]/70">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4C7BE] bg-white text-[#521D3D]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="mt-3.5 font-serif text-xl font-medium text-[#521D3D]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5B4552]">
                          {item.description}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Visual Salon Craft & Spa Showcase */}
      <section className="bg-[#FCF4F2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E6759]">
                Inside the Studio
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#521D3D] sm:text-4xl">
                Designed for Calm, Comfort &amp; Refined Care
              </h2>
            </div>
          </FadeIn>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            <StaggerItem>
              <div className="group overflow-hidden rounded-3xl border border-[#E4C7BE] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/service-haircut.jpg"
                    alt="Precision hair styling and blowout care"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#521D3D]">
                    Hair Cut &amp; Styling
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B4552]">
                    Balanced silhouettes, blowouts, and occasion finishes shaped
                    for everyday movement.
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group overflow-hidden rounded-3xl border border-[#E4C7BE] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/service-massage.jpg"
                    alt="Calming hair massage and spa care suite"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#521D3D]">
                    Hair Massage &amp; Spa
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B4552]">
                    Soothing scalp massage and hydrating spa rituals in a quiet,
                    clean studio atmosphere.
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group overflow-hidden rounded-3xl border border-[#E4C7BE] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/service-color.jpg"
                    alt="Glossy hair color and dimensional highlights"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#521D3D]">
                    Treatments &amp; Color
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B4552]">
                    Nourishing hair treatments and seamless color &amp;
                    highlights focused on glossy, healthy-looking hair.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Visit & CTA Card */}
          <FadeIn delay={0.1}>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E4C7BE] bg-white p-7 shadow-xs sm:flex-row sm:items-center sm:p-9">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5E5E1] text-[#521D3D]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6759]">
                    Visit {SALON_INFO.name}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#521D3D]">
                    {SALON_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#521D3D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FCF4F2] transition hover:bg-[#3D142C] sm:w-auto"
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4 text-[#E4C7BE]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#521D3D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#521D3D] transition hover:bg-[#521D3D] hover:text-[#FCF4F2] sm:w-auto"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
