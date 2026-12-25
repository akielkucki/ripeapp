"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Total turn in degrees while the plate crosses the screen. */
  turn?: number;
  className?: string;
};

/** Rolls a plate a little as the page scrolls, like it's being passed across a table. */
export function Roll({ children, turn = 28, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const angle = useTransform(scrollYProgress, [0, 1], [-turn / 2, turn / 2]);
  const rotate = useSpring(angle, { stiffness: 90, damping: 24 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={still ? undefined : { rotate }}>{children}</motion.div>
    </div>
  );
}
