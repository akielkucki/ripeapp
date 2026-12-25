"use client";

import { motion } from "motion/react";

/** A checkmark that draws itself in. `order` staggers a list of them. */
export function Tick({ order }: { order: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mt-0.5 size-6 shrink-0"
    >
      <motion.path
        d="M4.5 12.8 10 18 19.5 6.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, pathSpacing: 2, opacity: 0 }}
        whileInView={{ pathLength: 1, pathSpacing: 2, opacity: 1 }}
        viewport={{ once: true, amount: "all" }}
        transition={{
          pathLength: {
            duration: 0.4,
            ease: "easeOut",
            delay: 0.15 + order * 0.12,
          },
          opacity: { duration: 0.01, delay: 0.15 + order * 0.12 },
        }}
      />
    </svg>
  );
}
