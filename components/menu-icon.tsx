import { motion, type Transition } from "motion/react";

const spring: Transition = { type: "spring", stiffness: 420, damping: 30 };

const bars = [
  {
    y: 10,
    color: "var(--tomato)",
    open: { y: 11, rotate: 45, scaleX: 1.05, opacity: 1 },
  },
  {
    y: 21,
    color: "var(--orange)",
    open: { y: 0, rotate: 0, scaleX: 0, opacity: 0 },
  },
  {
    y: 32,
    color: "var(--leaf)",
    open: { y: -11, rotate: -45, scaleX: 1.05, opacity: 1 },
  },
];

/** Three bars in the colors of the pyramid's top tiers. Red and green cross into a close sign. */
export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-10">
      {bars.map((bar) => (
        <motion.rect
          key={bar.y}
          x="6"
          y={bar.y}
          width="36"
          height="7"
          rx="3"
          fill={bar.color}
          initial={false}
          animate={open ? bar.open : { y: 0, rotate: 0, scaleX: 1, opacity: 1 }}
          transition={spring}
        />
      ))}
    </svg>
  );
}
