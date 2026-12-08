"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { STUDIO_GALLERY } from "@/data/salonData";
import { FadeIn } from "@/components/MotionPrimitives";

const GALLERY_FILTERS = [
  "All",
  "Ambience",
  "Hair Styling",
  "Color Inspiration",
  "Spa & Treatments",
  "Studio Details",
];

export default function GalleryShowcase() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const stripRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const filteredItems =
    activeFilter === "All"
      ? STUDIO_GALLERY
      : STUDIO_GALLERY.filter((item) => item.category === activeFilter);

  const isLightboxOpen =
    lightboxIndex !== null &&
    lightboxIndex >= 0 &&
    lightboxIndex < filteredItems.length;

  const activeItem = isLightboxOpen ? filteredItems[lightboxIndex] : null;

  function openLightbox(index, triggerEl) {
    lastFocusedRef.current = triggerEl || document.activeElement;
    setLightboxIndex(index);
  }

  function closeLightbox() {
    setLightboxIndex(null);
    if (
      lastFocusedRef.current &&
      typeof lastFocusedRef.current.focus === "function"
    ) {
      setTimeout(() => lastFocusedRef.current?.focus(), 0);
    }
  }

  function showPrev() {
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }

  function showNext() {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredItems.length
    );
  }

  function scrollStrip(direction) {
    if (!stripRef.current) return;
    const distance = stripRef.current.clientWidth * 0.72;
    stripRef.current.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  // Keyboard navigation + body scroll lock for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <div>
      {/* Horizontal Snap-Scrolling Inspiration Strip */}
      <section className="border-b border-[#D2C4E3] bg-[#F6F5FD] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5E286D]">
                  Photo Highlights
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#5E286D] sm:text-3xl">
                  Salon &amp; Styling Highlights
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollStrip("prev")}
                  aria-label="Scroll gallery left"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D2C4E3] bg-white text-[#5E286D] transition hover:border-[#5E286D] hover:bg-[#5E286D] hover:text-[#F6F5FD]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStrip("next")}
                  aria-label="Scroll gallery right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D2C4E3] bg-white text-[#5E286D] transition hover:border-[#5E286D] hover:bg-[#5E286D] hover:text-[#F6F5FD]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </FadeIn>

          <div
            ref={stripRef}
            className="mt-7 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {STUDIO_GALLERY.slice(0, 6).map((item, idx) => (
              <button
                key={`strip-${item.id}`}
                type="button"
                onClick={(e) => {
                  setActiveFilter("All");
                  openLightbox(idx, e.currentTarget);
                }}
                aria-label={`View ${item.title} in lightbox`}
                className="group relative min-w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#D2C4E3] bg-white text-left shadow-xs focus:outline-none focus:ring-2 focus:ring-[#5E286D] sm:min-w-[46%] lg:min-w-[31%]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F5FD]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 31vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#5E286D]/70 via-transparent to-transparent"
                  />
                  <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#5E286D] opacity-0 shadow-xs transition duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4 text-[#5E286D]" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#F6F5FD]">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D2C4E3]">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-serif text-xl">
                      {item.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Masonry / Portrait + Landscape Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 border-b border-[#D2C4E3] pb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pb-6">
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#F6F5FD]"
                      : "border border-[#D2C4E3] bg-white text-[#5E286D] hover:bg-[#F6F5FD]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#5E286D]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#6B4E7A]">
            Click any image to open full view
          </p>
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isPortrait = item.layout === "portrait";
              const colSpanClass =
                item.layout === "landscape"
                  ? "lg:col-span-6"
                  : isPortrait
                  ? "lg:col-span-4"
                  : "lg:col-span-4";
              const aspectClass =
                item.layout === "portrait"
                  ? "aspect-[3/4]"
                  : item.layout === "landscape"
                  ? "aspect-[4/3]"
                  : "aspect-square";

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className={colSpanClass}
                >
                  <button
                    type="button"
                    onClick={(e) => openLightbox(idx, e.currentTarget)}
                    aria-label={`Open ${item.title} in full-screen gallery`}
                    className="group relative block h-full w-full overflow-hidden rounded-3xl border border-[#D2C4E3] bg-white p-2 text-left shadow-[0_14px_34px_-22px_rgba(42,14,60,0.2)] transition hover:border-[#5E286D] focus:outline-none focus:ring-2 focus:ring-[#5E286D]"
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-2xl bg-[#F6F5FD] ${aspectClass} lg:h-full lg:min-h-[300px]`}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#5E286D]/70 via-[#5E286D]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                      />
                      <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#5E286D] opacity-0 shadow-xs transition duration-200 group-hover:opacity-100">
                        <Expand className="h-4 w-4 text-[#5E286D]" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[#F6F5FD]">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D2C4E3]">
                            {item.category}
                          </span>
                          <span className="mt-1 block font-serif text-xl sm:text-2xl">
                            {item.title}
                          </span>
                        </div>
                        <span className="h-[1px] w-7 shrink-0 bg-[#AE7CAD] transition-all duration-300 group-hover:w-11" />
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && activeItem && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} image lightbox`}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0E3C]/92 p-2.5 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#AE7CAD]/55 bg-[#F6F5FD] shadow-2xl sm:rounded-3xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[#D2C4E3] px-4 py-3 sm:px-6 sm:py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E286D]">
                    {activeItem.category} · {lightboxIndex + 1} /{" "}
                    {filteredItems.length}
                  </p>
                  <p className="truncate font-serif text-lg text-[#5E286D] sm:text-xl">
                    {activeItem.title}
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D2C4E3] bg-white text-[#5E286D] transition hover:bg-[#5E286D] hover:text-[#F6F5FD] focus:outline-none focus:ring-2 focus:ring-[#5E286D] sm:h-10 sm:w-10"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Large Image Stage */}
              <div className="relative flex h-[54dvh] w-full items-center justify-center bg-[#2A0E3C] sm:h-[70vh]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeItem.src}
                      alt={activeItem.alt}
                      fill
                      sizes="95vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D2C4E3] bg-[#F6F5FD]/95 text-[#5E286D] shadow-md transition hover:bg-[#5E286D] hover:text-[#F6F5FD] focus:outline-none focus:ring-2 focus:ring-[#5E286D] sm:left-5 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D2C4E3] bg-[#F6F5FD]/95 text-[#5E286D] shadow-md transition hover:bg-[#5E286D] hover:text-[#F6F5FD] focus:outline-none focus:ring-2 focus:ring-[#5E286D] sm:right-5 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>

              {/* Caption Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F6F5FD] px-4 py-3 text-xs text-[#4B3359] sm:px-6">
                <span>{activeItem.alt}</span>
                <span className="hidden text-[11px] text-[#5E286D] sm:inline">
                  Use ← / → keys to navigate · Esc to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
