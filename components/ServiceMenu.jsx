"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/salonData";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function ServiceMenu({ highlightCategory = "" }) {
  return (
    <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICE_CATEGORIES.map((category) => {
        const isHighlighted = highlightCategory === category.id;
        return (
          <StaggerItem key={category.id}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-[0_14px_36px_-22px_rgba(38,32,35,0.2)] transition-colors ${
                isHighlighted
                  ? "border-[#C76B91] ring-2 ring-[#F5DCE5]"
                  : "border-[#EED3DD] hover:border-[#C69386]"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5DCE5]/40">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262023]/20 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-block h-0.5 w-8 rounded-full bg-[#C69386]" />
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#262023]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#574C51]">
                    {category.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/services?category=${category.id}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#C76B91] transition hover:text-[#262023]"
                  >
                    View Services
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
