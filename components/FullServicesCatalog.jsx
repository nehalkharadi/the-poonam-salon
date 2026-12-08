"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/salonData";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function FullServicesCatalog({ highlightCategory = "" }) {
  return (
    <div>
      {/* Category Quick Navigation */}
      <div className="border-b border-[#EED3DD] bg-white/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2.5 px-4 py-4 sm:px-6 lg:px-8">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E6458]">
            Jump to:
          </span>
          {SERVICE_CATEGORIES.map((category) => {
            const isHighlighted = highlightCategory === category.id;
            return (
              <a
                key={category.id}
                href={`#${category.id}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition ${
                  isHighlighted
                    ? "border-[#C76B91] bg-[#C76B91] text-white"
                    : "border-[#E7C8BF] bg-[#F5DCE5]/35 text-[#262023] hover:border-[#C76B91] hover:bg-[#F5DCE5]"
                }`}
              >
                {category.title}
              </a>
            );
          })}
        </div>
      </div>

      {/* Four Separate Category Sections */}
      {SERVICE_CATEGORIES.map((category, categoryIndex) => {
        const isEven = categoryIndex % 2 === 1;
        const isHighlighted = highlightCategory === category.id;

        return (
          <section
            key={category.id}
            id={category.id}
            className={`scroll-mt-24 border-b border-[#F2E2E8] py-14 sm:py-20 ${
              isEven ? "bg-[#F5DCE5]/28" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Category Header with Photography */}
              <FadeIn>
                <div
                  className={`grid items-center gap-8 rounded-3xl border bg-white p-5 sm:p-8 lg:grid-cols-12 ${
                    isHighlighted
                      ? "border-[#C76B91] ring-2 ring-[#F5DCE5]"
                      : "border-[#EED3DD]"
                  }`}
                >
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5DCE5]/40 lg:col-span-4">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 360px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C76B91]">
                        Category 0{categoryIndex + 1}
                      </span>
                      <span className="rounded-full border border-[#E7C8BF] bg-[#F5DCE5]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#262023]">
                        {category.services.length} Services
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-3xl font-medium text-[#262023] sm:text-4xl">
                      {category.title}
                    </h2>
                    <div className="mt-3 h-[1.5px] w-12 bg-[#C69386]" />
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#574C51] sm:text-base">
                      {category.shortDesc}
                    </p>
                  </div>
                </div>
              </FadeIn>

              {/* Services Grid */}
              <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.services.map((service) => (
                  <StaggerItem key={service.id}>
                    <motion.article
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-[#EED3DD] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(38,32,35,0.22)] transition-colors hover:border-[#C76B91]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8E6458]">
                            {category.title}
                          </span>
                          {service.isStarting && (
                            <span className="shrink-0 rounded-full bg-[#F5DCE5] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C76B91]">
                              Starting
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#262023]">
                          {service.name}
                        </h3>
                      </div>

                      <div className="mt-6 border-t border-[#F4E5EC] pt-5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs uppercase tracking-[0.14em] text-[#6B5E64]">
                            {service.isStarting ? "Starting Price" : "Price"}
                          </span>
                          <span className="font-serif text-2xl font-semibold text-[#262023]">
                            {service.price}
                            {service.isStarting && (
                              <span className="ml-1.5 font-sans text-[11px] font-medium text-[#C76B91]">
                                (Starting)
                              </span>
                            )}
                          </span>
                        </div>

                        <Link
                          href={`/book-appointment?service=${service.id}`}
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C76B91] bg-[#F5DCE5]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#262023] transition duration-200 group-hover:bg-[#C76B91] group-hover:text-white"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#C76B91] transition-colors group-hover:text-[#F5DCE5]" />
                          Book Appointment
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </motion.article>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>
        );
      })}
    </div>
  );
}
