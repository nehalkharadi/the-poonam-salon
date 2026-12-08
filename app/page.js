import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Sparkles,
  Heart,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import {
  FadeIn,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import ServiceMenu from "@/components/ServiceMenu";
import HomeGallery from "@/components/HomeGallery";
import { SALON_INFO, WHY_CHOOSE_US } from "@/data/salonData";

export const metadata = {
  title: {
    absolute: "THE POONAM SALON | Professional Hair Salon in Bharuch",
  },
  description:
    "Discover THE POONAM SALON in Zadeshwar, Bharuch. Explore professional hair cutting, styling, spa, hair treatments and hair color services.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "THE POONAM SALON | Professional Hair Salon in Bharuch",
    description:
      "Discover THE POONAM SALON in Zadeshwar, Bharuch. Explore professional hair cutting, styling, spa, hair treatments and hair color services.",
    url: "/",
    type: "website",
  },
};

const WHY_ICONS = [Scissors, Sparkles, Heart, ShieldCheck];

export default function HomePage() {
  return (
    <div className="bg-white text-[#262023]">
      {/* 2. Hero Section — Full-Width Editorial Salon Photography */}
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-[#262023] sm:min-h-[84vh]">
        <Image
          src="/images/hero-salon.jpg"
          alt="THE POONAM SALON interior in blush pink, white marble, and rose-gold tones"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft blush-tinted dark charcoal scrim for clean typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#262023]/82 via-[#262023]/58 to-[#262023]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/15 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <HeroReveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7C8BF]/60 bg-[#F5DCE5]/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#262023] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#C76B91]" />
                {SALON_INFO.tagline}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[64px]">
                Discover Your Beauty,{" "}
                <span className="italic text-[#F5DCE5]">Define Your Style.</span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.22}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F4EAEF] sm:text-lg">
                Welcome to {SALON_INFO.name} in Zadeshwar, Bharuch—a serene
                salon space crafted for precision hair styling, nourishing spa
                care, restorative treatments, and luminous color.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.3}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C76B91] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#B2587D]"
                >
                  <Calendar className="h-4 w-4 text-[#F5DCE5]" />
                  Book Appointment
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5DCE5]/80 bg-white/95 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#262023] transition duration-200 hover:-translate-y-0.5 hover:bg-[#F5DCE5]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4 text-[#C76B91]" />
                </Link>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 3. About Preview */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-[#F2E2E8] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-6">
            <div className="group relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-t-[200px] rounded-b-3xl border border-[#E7C8BF] bg-[#F5DCE5]/45 p-3 shadow-[0_22px_50px_-24px_rgba(38,32,35,0.2)]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[188px] rounded-b-2xl">
                <Image
                  src="/images/about-salon.jpg"
                  alt="Elegant blush and rose-gold styling station at THE POONAM SALON"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-6">
            <FadeIn delay={0.08}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                About Us
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#262023] sm:text-4xl lg:text-[42px]">
                Thoughtful Hair Care in the Heart of Zadeshwar
              </h2>
              <div className="mt-4 h-[1.5px] w-14 bg-[#C69386]" />
              <p className="mt-6 text-base leading-relaxed text-[#574C51]">
                At {SALON_INFO.name}, every visit is designed to feel calm,
                personal, and unhurried. Recognized as{" "}
                <strong className="font-medium text-[#262023]">
                  {SALON_INFO.tagline}
                </strong>
                , our studio blends refined aesthetic comfort with attentive
                hair styling tailored to each guest.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#574C51]">
                Whether you are stopping by for a fresh cut, a relaxing hair spa
                session, or luminous color and highlights, we focus on healthy
                finish, effortless elegance, and welcoming hospitality.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C76B91] bg-[#F5DCE5]/45 px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#262023] transition duration-200 hover:-translate-y-0.5 hover:bg-[#C76B91] hover:text-white"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. Services Preview — Exact 4 Categories */}
      <section
        id="services"
        className="scroll-mt-20 bg-[#F5DCE5]/35 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                Curated Categories
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#262023] sm:text-4xl">
                Our Signature Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#574C51]">
                Discover focused hair care and styling across our four signature
                service categories.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12">
            <ServiceMenu />
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="border-y border-[#F2E2E8] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                  Why Choose Us
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#262023] sm:text-4xl">
                  Designed Around Comfort, Style &amp; Care
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#574C51]">
                Every detail at {SALON_INFO.name}—from our soothing blush-and-white
                interiors to unhurried one-on-one consultations—is built around
                your comfort.
              </p>
            </div>
          </FadeIn>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <StaggerItem key={item.title}>
                  <div className="flex h-full flex-col rounded-3xl border border-[#EED3DD] bg-[#FDF8FA] p-7 transition duration-200 hover:border-[#C69386] hover:bg-[#F5DCE5]/40">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E7C8BF] bg-white text-[#C76B91]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#262023]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#574C51]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section
        id="gallery"
        className="scroll-mt-20 bg-[#F5DCE5]/28 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                  Studio Lookbook
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#262023] sm:text-4xl">
                  Inside THE POONAM SALON
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#8E6458]">
                Style · Ambience · Finish
              </p>
            </div>
          </FadeIn>

          <div className="mt-10">
            <HomeGallery />
          </div>
        </div>
      </section>

      {/* 7. Appointment CTA Banner */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[32px] border border-[#E7C8BF] bg-gradient-to-br from-[#F5DCE5] via-[#F9E9EF] to-white px-6 py-12 text-center shadow-[0_22px_50px_-28px_rgba(199,107,145,0.35)] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#C69386]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -left-14 h-56 w-56 rounded-full border border-[#C69386]/30"
              />

              <p className="relative text-xs font-semibold uppercase tracking-[0.24em] text-[#C76B91]">
                Reserve Your Time
              </p>
              <h2 className="relative mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium text-[#262023] sm:text-4xl lg:text-5xl">
                Ready for Your Next Salon Refresh?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#574C51] sm:text-base">
                Schedule your Hair Cut &amp; Styling, Hair Massage &amp; Spa,
                Hair Treatments, or Hair Color &amp; Highlights session at{" "}
                {SALON_INFO.name}.
              </p>
              <div className="relative mt-8">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C76B91] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#B2587D]"
                >
                  <Calendar className="h-4 w-4 text-[#F5DCE5]" />
                  Book Your Appointment
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. Contact Preview */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-[#F2E2E8] bg-[#FDF8FA] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                Visit Us
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#262023] sm:text-4xl">
                Find {SALON_INFO.name} in Bharuch
              </h2>
              <div className="mt-4 h-[1.5px] w-14 bg-[#C69386]" />

              <div className="mt-7 rounded-3xl border border-[#E7C8BF] bg-white p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5DCE5] text-[#C76B91]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6458]">
                      Confirmed Salon Address
                    </p>
                    <p className="mt-2 font-serif text-xl leading-snug text-[#262023]">
                      {SALON_INFO.address}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={SALON_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#262023] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#3E3539]"
                      >
                        Open in Google Maps
                        <ArrowRight className="h-3.5 w-3.5 text-[#F5DCE5]" />
                      </a>
                      <Link
                        href="/book-appointment"
                        className="inline-flex items-center gap-2 rounded-full border border-[#C76B91] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#C76B91] transition hover:bg-[#C76B91] hover:text-white"
                      >
                        Book Appointment
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Clean Verified Location Card / Map Placeholder */}
            <FadeIn delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#E7C8BF] bg-gradient-to-br from-[#F5DCE5]/70 via-white to-[#F5DCE5]/50 p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      "radial-gradient(#C69386 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative rounded-2xl border border-[#E7C8BF] bg-white/95 p-7 text-center shadow-sm backdrop-blur-xs">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#C69386] bg-[#F5DCE5] text-[#C76B91]">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <p className="mt-4 font-serif text-2xl font-medium text-[#262023]">
                    {SALON_INFO.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C76B91]">
                    {SALON_INFO.tagline}
                  </p>
                  <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#574C51]">
                    {SALON_INFO.address}
                  </p>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C76B91] underline decoration-[#C69386] underline-offset-4 hover:text-[#262023]"
                  >
                    Get Directions via Google Maps
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
