import Link from "next/link";
import { Calendar, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { FadeIn, HeroReveal } from "@/components/MotionPrimitives";
import ContactForm from "@/components/ContactForm";
import WhatsAppContactButton from "@/components/WhatsAppContactButton";
import { SALON_INFO } from "@/data/salonData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact",
  description: `Contact ${SALON_INFO.name} (${SALON_INFO.tagline}) at ${SALON_INFO.address}`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact | ${SALON_INFO.name}`,
    description: `Contact ${SALON_INFO.name} at ${SALON_INFO.address}`,
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER ||
    process.env.WHATSAPP_BUSINESS_NUMBER ||
    "";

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
              Contact {SALON_INFO.name}
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5B4552] sm:text-lg">
              Reach out with your hair care questions or visit us in Zadeshwar,
              Bharuch.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Salon Information, WhatsApp Contact & Contact Form */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Salon Info + WhatsApp Column */}
          <div className="space-y-6 lg:col-span-5">
            <FadeIn>
              <div className="rounded-3xl border border-[#E4C7BE] bg-[#FCF4F2] p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E6759]">
                  Salon Information
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#521D3D]">
                  {SALON_INFO.name}
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9E6759]">
                  {SALON_INFO.tagline}
                </p>

                <div className="mt-6 h-[1px] w-14 bg-[#C18879]" />

                <div className="mt-6 flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#E4C7BE] bg-white text-[#521D3D]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#745B68]">
                      Address
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-[#2D1824]">
                      {SALON_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="rounded-3xl border border-[#E4C7BE] bg-white p-7 shadow-[0_14px_34px_-24px_rgba(82,29,61,0.18)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5E5E1] text-[#521D3D]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E6759]">
                      WhatsApp Contact
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#521D3D]">
                      Connect Directly
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5B4552]">
                  Start a direct WhatsApp conversation with{" "}
                  {SALON_INFO.name} to inquire about our services.
                </p>

                <div className="mt-6">
                  <WhatsAppContactButton whatsappNumber={whatsappNumber} />
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.1}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner */}
      <section className="bg-white pb-16 pt-2 sm:pb-20">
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
                Ready for Your Next Look?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5B4552] sm:text-base">
                Choose your preferred service and send an appointment request
                online.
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
