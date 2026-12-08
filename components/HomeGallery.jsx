"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_ITEMS } from "@/data/salonData";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

export default function HomeGallery() {
  return (
    <StaggerGroup className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4">
      {GALLERY_ITEMS.map((item, idx) => (
        <StaggerItem
          key={item.id}
          className="min-w-[78%] snap-center sm:min-w-[48%] md:min-w-0"
        >
          <motion.figure
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className={`group relative overflow-hidden rounded-3xl border border-[#E7C8BF] bg-white shadow-[0_14px_34px_-22px_rgba(38,32,35,0.22)] ${
              idx % 2 === 1 ? "lg:mt-6" : ""
            }`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5DCE5]/40">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 48vw, 25vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#262023]/55 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-white">
                <span className="font-serif text-lg tracking-wide">
                  {item.caption}
                </span>
                <span className="h-[1px] w-7 bg-[#E7C8BF] transition-all duration-300 group-hover:w-10" />
              </figcaption>
            </div>
          </motion.figure>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
