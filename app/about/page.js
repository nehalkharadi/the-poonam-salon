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
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us — Professional Salon in Zadeshwar, Bharuch",
  description:
    "Learn about The Poonam Hair Salon (Bharuch No.01 Professional Salon) in Zadeshwar, Bharuch — offering hair cuts, hair spa, hair treatments, and facials.",
  path: "/about",
  keywords: [
    "About The Poonam Hair Salon",
    "Professional Salon in Zadeshwar Bharuch",
  ],
  ogImageAlt: "About The Poonam Hair Salon in Zadeshwar, Bharuch",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
]);

const APPROACH_ICONS = [Scissors, Sparkles, Heart, ShieldCheck];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#2A0E3C]">
      {/* About Us Hero Section */}
      <section className="border-b border-[#D2C4E3] bg-gradient-to-b from-[#E6E6FA]/75 via-[#F6F5FD] to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <HeroReveal delay={0.04}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#AE7CAD]/60 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E286D]">
                <Sparkles className="h-3.5 w-3.5 text-[#5E286D]" />
                {SALON_INFO.tagline}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#5E286D] sm:text-5xl lg:text-6xl">
                {SALON_INFO.name}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-[#4B3359] sm:text-lg">
                Located in Zadeshwar, Bharuch, {SALON_INFO.name} is a dedicated
                hair and beauty salon offering hair cutting, styling, hair
                massage, hair spa, hair treatments, hair color, cleanups, and
                facials in a clean, welcoming space.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4B3359]">
                Our goal is simple—listen to what you want, take proper care of
                your hair and skin, and give you a neat, confident finish on
                every visit.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5E286D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F5FD] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#2A0E3C] sm:w-auto"
                >
                  <Calendar className="h-4 w-4 text-[#D2C4E3]" />
                  Book Appointment
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5E286D] bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E286D] transition duration-200 hover:-translate-y-0.5 hover:bg-[#5E286D] hover:text-[#F6F5FD] sm:w-auto"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.15} className="lg:col-span-6">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#AE7CAD]/60 bg-[#F6F5FD] p-2.5 shadow-[0_24px_55px_-24px_rgba(42,14,60,0.22)]">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero-salon.jpg"
                  alt="The Poonam Hair Salon interior in Zadeshwar, Bharuch with stylish mirrors and seating"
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
      <section className="border-b border-[#D2C4E3] bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-5">
            <div className="group relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-t-[140px] rounded-b-3xl border border-[#AE7CAD]/60 bg-[#F6F5FD] p-3 shadow-[0_22px_50px_-24px_rgba(42,14,60,0.2)] sm:rounded-t-[200px]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[128px] rounded-b-2xl sm:rounded-t-[188px]">
                <Image
                  src="/images/about-salon.jpg"
                  alt="Styling chair and mirror station at The Poonam Hair Salon in Zadeshwar, Bharuch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                How We Work
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#5E286D] sm:text-4xl">
                How We Care for Your Hair &amp; Skin
              </h2>
              <div className="mt-4 h-[1.5px] w-14 bg-[#AE7CAD]" />
              <p className="mt-6 text-base leading-relaxed text-[#4B3359]">
                Before starting any haircut, treatment, color, or facial, we
                take a few minutes to understand your hair type, skin needs, and
                the look you want to carry home.
              </p>

              <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2">
                {WHY_CHOOSE_US.map((item, idx) => {
                  const Icon = APPROACH_ICONS[idx % APPROACH_ICONS.length];
                  return (
                    <StaggerItem key={item.title}>
                      <div className="h-full rounded-2xl border border-[#D2C4E3] bg-[#F6F5FD] p-5 transition hover:border-[#AE7CAD] hover:bg-[#E6E6FA]/70">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D2C4E3] bg-white text-[#5E286D]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="mt-3.5 font-serif text-xl font-medium text-[#5E286D]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#4B3359]">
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
      <section className="bg-[#F6F5FD] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                Our Services
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                Clean Service Across Every Category
              </h2>
            </div>
          </FadeIn>

          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-3">
            <StaggerItem>
              <div className="group overflow-hidden rounded-3xl border border-[#D2C4E3] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/service-haircut.jpg"
                    alt="Precision hair cut and blow-dry styling at The Poonam Hair Salon in Bharuch"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#5E286D]">
                    Hair Cut &amp; Styling
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B3359]">
                    Haircuts, wash &amp; blow-dry, curls, and ironing for
                    everyday or occasion looks.
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group overflow-hidden rounded-3xl border border-[#D2C4E3] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/service-massage.jpg"
                    alt="Hair massage and hair spa suite at The Poonam Hair Salon in Zadeshwar, Bharuch"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#5E286D]">
                    Hair Massage &amp; Spa
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B3359]">
                    Oil massages and hair spa sessions to relax your scalp and
                    keep hair soft.
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group overflow-hidden rounded-3xl border border-[#D2C4E3] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/service-color.jpg"
                    alt="Hair color, highlights, and hair treatment care in Bharuch at The Poonam Hair Salon"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#5E286D]">
                    Treatments, Color &amp; Facials
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B3359]">
                    Protein, keratin, straightening, hair color, cleanups, and
                    facial care under one roof.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Visit & CTA Card */}
          <FadeIn delay={0.1}>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#D2C4E3] bg-white p-7 shadow-xs sm:flex-row sm:items-center sm:p-9">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6E6FA] text-[#5E286D]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#5E286D]">
                    Visit {SALON_INFO.name}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#5E286D]">
                    {SALON_INFO.address}
                  </p>
                  <p className="mt-2 text-sm text-[#4B3359]">
                    Phone / WhatsApp:{" "}
                    <a
                      href={SALON_INFO.phoneHref}
                      className="font-semibold text-[#5E286D] underline decoration-[#AE7CAD] underline-offset-4 hover:text-[#2A0E3C]"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <Link
                  href="/book-appointment"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5E286D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F5FD] transition hover:bg-[#2A0E3C] sm:w-auto"
                >
                  Book Appointment
                  <ArrowRight className="h-4 w-4 text-[#D2C4E3]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#5E286D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#5E286D] transition hover:bg-[#5E286D] hover:text-[#F6F5FD] sm:w-auto"
                >
                  Contact Us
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
