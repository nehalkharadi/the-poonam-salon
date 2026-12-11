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
import { GALLERY_ITEMS, SALON_INFO } from "@/data/salonData";

function StickyGalleryCard({ item, index, total, progress, prefersReducedMotion }) {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky pb-6 top-[calc(76px+var(--stack-idx)*10px)] sm:pb-12 sm:top-[calc(88px+var(--stack-idx)*18px)]"
      style={{ "--stack-idx": index }}
    >
      <motion.figure
        style={{ scale: prefersReducedMotion ? 1 : scale }}
        className="group relative mx-auto max-w-4xl origin-top overflow-hidden rounded-2xl border border-[#D2C4E3] bg-white p-2.5 shadow-[0_24px_55px_-24px_rgba(42,14,60,0.25)] transition-colors hover:border-[#AE7CAD] sm:rounded-3xl sm:p-4"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F6F5FD] sm:aspect-[16/9] sm:rounded-2xl">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, 880px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5E286D]/70 via-[#5E286D]/15 to-transparent"
          />
          <span className="absolute left-3 top-3 rounded-full border border-[#D2C4E3]/80 bg-[#F6F5FD]/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E286D] shadow-xs sm:left-4 sm:top-4 sm:px-3 sm:py-1">
            0{index + 1} / 0{total}
          </span>

          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 text-[#F6F5FD] sm:gap-4 sm:p-7">
            <div>
              <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#D2C4E3] sm:text-xs">
                {SALON_INFO.name}
              </span>
              <span className="mt-0.5 block font-serif text-xl tracking-wide sm:mt-1 sm:text-3xl">
                {item.caption}
              </span>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D2C4E3]/80 bg-[#F6F5FD]/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5E286D] transition hover:bg-[#5E286D] hover:text-[#F6F5FD] sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px]"
            >
              View Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </figcaption>
        </div>
      </motion.figure>
    </div>
  );
}

export default function HomeGallery() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative pt-2">
      {GALLERY_ITEMS.map((item, index) => (
        <StickyGalleryCard
          key={item.id}
          item={item}
          index={index}
          total={GALLERY_ITEMS.length}
          progress={scrollYProgress}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
