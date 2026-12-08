"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/salonData";

function StickyServiceCard({
  category,
  index,
  total,
  progress,
  isHighlighted,
  prefersReducedMotion,
}) {
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky pb-6 top-[calc(76px+var(--stack-idx)*7px)] sm:pb-12 sm:top-[calc(88px+var(--stack-idx)*15px)]"
      style={{ "--stack-idx": index }}
    >
      <motion.article
        style={{ scale: prefersReducedMotion ? 1 : scale }}
        className={`group mx-auto grid max-w-4xl origin-top overflow-hidden rounded-2xl border bg-white shadow-[0_22px_50px_-24px_rgba(82,29,61,0.24)] transition-colors sm:rounded-3xl md:grid-cols-12 ${
          isHighlighted
            ? "border-[#521D3D] ring-2 ring-[#F5E5E1]"
            : "border-[#E4C7BE] hover:border-[#C18879]"
        }`}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FCF4F2] md:col-span-5 md:aspect-auto md:min-h-[290px]">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#521D3D]/25 via-transparent to-transparent"
          />
          <span className="absolute left-3 top-3 rounded-full border border-[#E4C7BE]/80 bg-[#FCF4F2]/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#521D3D] shadow-xs sm:left-4 sm:top-4 sm:px-3 sm:py-1">
            0{index + 1} / 0{total}
          </span>
        </div>

        <div className="flex flex-col justify-between p-4 sm:p-8 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block h-0.5 w-8 rounded-full bg-[#C18879]" />
              <span className="rounded-full bg-[#F5E5E1] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#521D3D] sm:px-3 sm:py-1">
                {category.services.length} Services
              </span>
            </div>

            <h3 className="mt-2.5 font-serif text-xl font-medium text-[#521D3D] sm:mt-4 sm:text-3xl">
              {category.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5B4552] sm:mt-3 sm:line-clamp-none sm:text-base">
              {category.shortDesc}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#F0DDD7] pt-3.5 sm:mt-6 sm:pt-5">
            <Link
              href={`/services?category=${category.id}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#521D3D] bg-[#FCF4F2] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#521D3D] transition duration-200 group-hover:bg-[#521D3D] group-hover:text-[#FCF4F2] sm:w-auto"
            >
              View Services
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ServiceMenu({ highlightCategory = "" }) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative pt-2">
      {SERVICE_CATEGORIES.map((category, index) => (
        <StickyServiceCard
          key={category.id}
          category={category}
          index={index}
          total={SERVICE_CATEGORIES.length}
          progress={scrollYProgress}
          isHighlighted={highlightCategory === category.id}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
