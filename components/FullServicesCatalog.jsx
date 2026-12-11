"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/salonData";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function FullServicesCatalog({ highlightCategory = "" }) {
  return (
    <div>
      {/* Category Quick Navigation */}
      <div className="border-b border-[#D2C4E3] bg-[#F6F5FD]/95">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3.5 sm:flex-wrap sm:overflow-visible sm:px-6 sm:py-4 lg:px-8">
          <span className="mr-1 shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
            Jump to:
          </span>
          {SERVICE_CATEGORIES.map((category) => {
            const isHighlighted = highlightCategory === category.id;
            return (
              <a
                key={category.id}
                href={`#${category.id}`}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition sm:px-4 ${
                  isHighlighted
                    ? "border-[#5E286D] bg-[#5E286D] text-[#F6F5FD]"
                    : "border-[#D2C4E3] bg-white text-[#5E286D] hover:border-[#5E286D] hover:bg-[#E6E6FA]"
                }`}
              >
                {category.title}
              </a>
            );
          })}
        </div>
      </div>

      {/* Separate Category Sections */}
      {SERVICE_CATEGORIES.map((category, categoryIndex) => {
        const isEven = categoryIndex % 2 === 1;
        const isHighlighted = highlightCategory === category.id;

        return (
          <section
            key={category.id}
            id={category.id}
            className={`scroll-mt-24 border-b border-[#D2C4E3]/75 py-14 sm:py-20 ${
              isEven ? "bg-[#F6F5FD]" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Category Header with Photography */}
              <FadeIn>
                <div
                  className={`grid items-center gap-8 rounded-3xl border bg-white p-5 sm:p-8 lg:grid-cols-12 ${
                    isHighlighted
                      ? "border-[#5E286D] ring-2 ring-[#E6E6FA]"
                      : "border-[#D2C4E3]"
                  }`}
                >
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F6F5FD] lg:col-span-4">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      priority={categoryIndex === 0}
                      sizes="(max-width: 1024px) 100vw, 360px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                        Category 0{categoryIndex + 1}
                      </span>
                      <span className="rounded-full border border-[#D2C4E3] bg-[#F6F5FD] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E286D]">
                        {category.services.length} Services
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-3xl font-medium text-[#5E286D] sm:text-4xl">
                      {category.title}
                    </h2>
                    <div className="mt-3 h-[1.5px] w-12 bg-[#AE7CAD]" />
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B3359] sm:text-base">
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
                      className="group flex h-full flex-col justify-between rounded-2xl border border-[#D2C4E3] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(42,14,60,0.18)] transition-colors hover:border-[#5E286D]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                            {category.title}
                          </span>
                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            {service.duration && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D2C4E3] bg-[#F6F5FD] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B3359]">
                                <Clock className="h-3 w-3 text-[#AE7CAD]" />
                                {service.duration}
                              </span>
                            )}
                            {service.isStarting && (
                              <span className="shrink-0 rounded-full bg-[#E6E6FA] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E286D]">
                                Starting
                              </span>
                            )}
                          </div>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#5E286D]">
                          {service.name}
                        </h3>
                      </div>

                      <div className="mt-6 border-t border-[#E6E6FA] pt-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-xs uppercase tracking-[0.14em] text-[#6B4E7A]">
                            {service.isStarting ? "Starting Price" : "Price"}
                          </span>
                          <span className="font-serif text-xl font-semibold text-[#5E286D] sm:text-2xl">
                            {service.price}
                            {service.isStarting && (
                              <span className="ml-1.5 font-sans text-[11px] font-medium text-[#5E286D]">
                                (Starting)
                              </span>
                            )}
                          </span>
                        </div>

                        <Link
                          href={`/book-appointment?service=${service.id}`}
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5E286D] bg-[#F6F5FD] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#5E286D] transition duration-200 group-hover:bg-[#5E286D] group-hover:text-[#F6F5FD]"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#AE7CAD] transition-colors group-hover:text-[#D2C4E3]" />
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
