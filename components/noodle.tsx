"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

// Bubble centers in the 1200 x 260 drawing. Each one sits above its own column.
// `at` is how far along the noodle the bubble sits, from 0 to 1.
const stops = [
  { x: 62, y: 178, at: 0.244 },
  { x: 462, y: 70, at: 0.422 },
  { x: 862, y: 168, at: 0.599 },
];

/** One long noodle that draws itself as you scroll. Each step pops up as it gets there. */
export function Noodle() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "end 0.6"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });

  return (
    <div ref={ref} className="relative hidden lg:block">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 260"
        className="w-full overflow-visible"
      >
        <motion.path
          d="M-500 60 C-300 60 -160 178 62 178 S270 70 462 70 S650 168 862 168 S1180 20 1800 90"
          fill="none"
          stroke="var(--butter)"
          strokeWidth="34"
          strokeLinecap="round"
          style={still ? undefined : { pathLength: drawn }}
        />
        {stops.map((stop, index) => (
          <Bubble
            key={stop.x}
            {...stop}
            label={index + 1}
            drawn={drawn}
            still={Boolean(still)}
          />
        ))}
      </svg>
    </div>
  );
}

function Bubble({
  x,
  y,
  at,
  label,
  drawn,
  still,
}: (typeof stops)[number] & {
  label: number;
  drawn: MotionValue<number>;
  still: boolean;
}) {
  const scale = useTransform(
    drawn,
    [at - 0.04, at + 0.05, at + 0.1],
    [0, 1.1, 1],
  );

  return (
    <motion.g style={still ? undefined : { scale }}>
      <circle cx={x} cy={y} r="58" fill="var(--orange)" />
      <text
        x={x}
        y={y + 21}
        textAnchor="middle"
        className="display"
        fontSize="62"
        fill="var(--cream)"
      >
        {label}
      </text>
    </motion.g>
  );
}

/** The same step number for small screens, where the steps stack. */
export function StepBubble({ label }: { label: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="display grid size-16 shrink-0 place-items-center rounded-full bg-orange text-4xl text-cream lg:hidden"
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {label}
    </motion.span>
  );
}
