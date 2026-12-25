"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { photos } from "@/lib/photos";

/** The plate settles onto the table once, when the page opens. */
export function HeroPhoto() {
  return (
    <div className="hero-photo max-lg:-mt-6 max-lg:aspect-square max-lg:w-full sm:max-lg:aspect-4/3">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.07, rotate: 2 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Image
          src={photos.hero}
          alt="Plate of herbed salmon, quinoa and roasted broccoli with a fork and lemon wedges"
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 64rem) 88rem, 150vw"
          className="-scale-x-100 object-cover"
        />
      </motion.div>
    </div>
  );
}
