import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Sparkles,
  Heart,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buildWhatsAppChatUrl } from "@/lib/whatsappUrl";
import {
  FadeIn,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import ServiceMenu from "@/components/ServiceMenu";
import HomeGallery from "@/components/HomeGallery";
import { SALON_INFO, WHY_CHOOSE_US } from "@/data/salonData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  absoluteTitle:
    "The Poonam Hair Salon | Best Hair Salon in Zadeshwar, Bharuch",
  description:
    "Looking for the best salon in Bharuch? Visit The Poonam Hair Salon in Zadeshwar for hair cut, hair spa, hair treatment, hair color, and facial services.",
  path: "/",
  keywords: [
    "Hair Salon in Zadeshwar Bharuch",
    "Rang Complex INOX salon Bharuch",
  ],
  ogImageAlt:
    "The Poonam Hair Salon — Professional Hair Salon in Zadeshwar, Bharuch",
});

const WHY_ICONS = [Scissors, Sparkles, Heart, ShieldCheck];

export default function HomePage() {
  return (
    <div className="bg-white text-[#2A0E3C]">
      {/* Hero Section */}
      <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-[#2A0E3C] sm:min-h-[82vh]">
        <Image
          src="/images/hero-salon.jpg"
          alt="The Poonam Hair Salon interior in Zadeshwar, Bharuch with modern mirrors and comfortable styling chairs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Deep plum-charcoal editorial scrim for clean contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2A0E3C]/86 via-[#2A0E3C]/62 to-[#2A0E3C]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F6F5FD]/18 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <HeroReveal delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#AE7CAD]/70 bg-[#F6F5FD]/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E286D] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#AE7CAD]" />
                {SALON_INFO.tagline}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[64px]">
                Discover Your Beauty,{" "}
                <span className="italic text-[#E6E6FA]">Define Your Style.</span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.22}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E6E6FA] sm:text-lg">
                Visit {SALON_INFO.name}, a trusted professional hair salon in
                Zadeshwar, Bharuch for haircuts, hair spa, keratin treatments,
                hair color, cleanups, and facials.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.3}>
              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5E286D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F5FD] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#2A0E3C] sm:w-auto"
                >
                  <Calendar className="h-4 w-4 text-[#D2C4E3]" />
                  Book Appointment
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D2C4E3] bg-[#F6F5FD]/96 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5E286D] transition duration-200 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4 text-[#AE7CAD]" />
                </Link>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-[#D2C4E3] bg-white py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-6">
            <div className="group relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-t-[140px] rounded-b-3xl border border-[#AE7CAD]/60 bg-[#F6F5FD] p-3 shadow-[0_22px_50px_-24px_rgba(42,14,60,0.2)] sm:rounded-t-[200px]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[128px] rounded-b-2xl sm:rounded-t-[188px]">
                <Image
                  src="/images/about-salon.jpg"
                  alt="Clean styling station and mirror at The Poonam Hair Salon in Zadeshwar, Bharuch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-6">
            <FadeIn delay={0.08}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                About Us
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#5E286D] sm:text-4xl lg:text-[42px]">
                Professional Hair Salon in Zadeshwar, Bharuch
              </h2>
              <div className="mt-4 h-[1.5px] w-14 bg-[#AE7CAD]" />
              <p className="mt-6 text-base leading-relaxed text-[#4B3359]">
                At {SALON_INFO.name}, we focus on giving every guest clean
                service, honest advice, and results you feel confident wearing.
                Known as{" "}
                <strong className="font-medium text-[#5E286D]">
                  {SALON_INFO.tagline}
                </strong>
                , we offer complete hair and skin care under one roof.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4B3359]">
                From a quick haircut or hair wash to hair spa, straightening,
                color, and Lotus or organic facials, every service is done with
                care and attention.
              </p>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5E286D] bg-[#F6F5FD] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E286D] transition duration-200 hover:-translate-y-0.5 hover:bg-[#5E286D] hover:text-[#F6F5FD] sm:w-auto"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section
        id="services"
        className="scroll-mt-20 bg-[#F6F5FD] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                Our Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B3359]">
                Explore hair cut, hair spa, hair treatments, hair color,
                cleanups, and facial services in Bharuch across our seven
                categories.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12">
            <ServiceMenu />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-[#D2C4E3] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                  Why Choose Us
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                  Why Visit Our Salon
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4B3359]">
                Clean surroundings, friendly service, and care suited to what
                your hair and skin actually need.
              </p>
            </div>
          </FadeIn>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <StaggerItem key={item.title}>
                  <div className="flex h-full flex-col rounded-3xl border border-[#D2C4E3] bg-[#F6F5FD] p-7 transition duration-200 hover:border-[#AE7CAD] hover:bg-[#E6E6FA]/70">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D2C4E3] bg-white text-[#5E286D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#5E286D]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B3359]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Gallery Preview */}
      <section
        id="gallery"
        className="scroll-mt-20 bg-[#F6F5FD] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                  Photo Gallery
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                  Inside {SALON_INFO.name}
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#5E286D]">
                Hair · Skin · Salon
              </p>
            </div>
          </FadeIn>

          <div className="mt-10">
            <HomeGallery />
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[32px] border border-[#AE7CAD]/65 bg-gradient-to-br from-[#E6E6FA] via-[#F6F5FD] to-white px-6 py-12 text-center shadow-[0_22px_50px_-28px_rgba(42,14,60,0.22)] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#AE7CAD]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -left-14 h-56 w-56 rounded-full border border-[#AE7CAD]/30"
              />

              <p className="relative text-xs font-semibold uppercase tracking-[0.24em] text-[#5E286D]">
                Book Online
              </p>
              <h2 className="relative mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl lg:text-5xl">
                Ready for Your Next Salon Visit?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4B3359] sm:text-base">
                Pick your service and request an appointment time at{" "}
                {SALON_INFO.name}.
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

      {/* Contact Preview */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-[#D2C4E3] bg-[#F6F5FD] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                Visit Us
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                Find {SALON_INFO.name} in Bharuch
              </h2>
              <div className="mt-4 h-[1.5px] w-14 bg-[#AE7CAD]" />

              <div className="mt-7 rounded-3xl border border-[#D2C4E3] bg-white p-6 sm:p-8">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6E6FA] text-[#5E286D]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                        Confirmed Salon Address
                      </p>
                      <p className="mt-2 font-serif text-xl leading-snug text-[#5E286D]">
                        {SALON_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-t border-[#E6E6FA] pt-5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6E6FA] text-[#5E286D]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={SALON_INFO.phoneHref}
                        className="mt-1 inline-block font-serif text-xl font-medium text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4 transition hover:text-[#2A0E3C]"
                      >
                        {SALON_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={buildWhatsAppChatUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-xs transition hover:bg-[#1E9E4F] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5E286D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F6F5FD] transition hover:bg-[#2A0E3C] sm:w-auto"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D2C4E3]" />
                    Call Salon
                  </a>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5E286D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#5E286D] transition hover:bg-[#5E286D] hover:text-[#F6F5FD] sm:w-auto"
                  >
                    Open in Google Maps
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Studio Location Card */}
            <FadeIn delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#AE7CAD]/60 bg-gradient-to-br from-[#E6E6FA] via-white to-[#F6F5FD] p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      "radial-gradient(#AE7CAD 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative rounded-2xl border border-[#D2C4E3] bg-white/95 p-7 text-center shadow-sm backdrop-blur-xs">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#AE7CAD] bg-[#F6F5FD] text-[#5E286D]">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <p className="mt-4 font-serif text-2xl font-medium text-[#5E286D]">
                    {SALON_INFO.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                    {SALON_INFO.tagline}
                  </p>
                  <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#4B3359]">
                    {SALON_INFO.address}
                  </p>
                  <p className="mt-2.5 text-sm font-semibold text-[#5E286D]">
                    <a
                      href={SALON_INFO.phoneHref}
                      className="underline decoration-[#AE7CAD] underline-offset-4 hover:text-[#2A0E3C]"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                    <Link
                      href="/book-appointment"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#5E286D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F6F5FD] transition hover:bg-[#2A0E3C]"
                    >
                      Book Appointment
                    </Link>
                    <a
                      href={SALON_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4 hover:text-[#2A0E3C]"
                    >
                      Get Directions
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
