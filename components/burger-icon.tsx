import { motion, type Transition } from "motion/react";

const spring: Transition = { type: "spring", stiffness: 420, damping: 24 };

/** A cheeseburger. When open, the buns fly off and the fillings cross into a close sign. */
export function BurgerIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="size-11 overflow-visible"
      initial={false}
      animate={open ? "open" : "closed"}
      whileHover="hover"
      transition={spring}
    >
      <motion.g
        variants={{
          closed: { y: 0, opacity: 1, rotate: 0 },
          hover: open ? {} : { y: -3, opacity: 1, rotate: -5 },
          open: { y: -16, opacity: 0, rotate: -20 },
        }}
      >
        <path
          d="M5 20.5C5 11 13 6 24 6s19 5 19 14.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"
          fill="var(--bun)"
        />
        <g fill="var(--cream)">
          <ellipse
            cx="15.5"
            cy="14.5"
            rx="1.7"
            ry="1.1"
            transform="rotate(-28 15.5 14.5)"
          />
          <ellipse
            cx="22.5"
            cy="10.8"
            rx="1.7"
            ry="1.1"
            transform="rotate(12 22.5 10.8)"
          />
          <ellipse
            cx="26"
            cy="16.2"
            rx="1.7"
            ry="1.1"
            transform="rotate(-10 26 16.2)"
          />
          <ellipse
            cx="32.8"
            cy="13.6"
            rx="1.7"
            ry="1.1"
            transform="rotate(28 32.8 13.6)"
          />
        </g>
      </motion.g>

      {/* Patty first, so cheese and lettuce sit on top of it. */}
      <motion.rect
        x="4.5"
        y="29"
        width="39"
        height="7"
        rx="3.5"
        fill="var(--cocoa)"
        variants={{
          closed: { y: 0, rotate: 0 },
          hover: open ? {} : { y: 0, rotate: 0 },
          open: { y: -8.5, rotate: 45 },
        }}
      />
      <motion.path
        d="M8 27h32l-6.3 5.6a2 2 0 0 1-2.7 0L25.5 27Z"
        fill="var(--butter)"
        stroke="var(--butter)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        variants={{
          closed: { opacity: 1, scale: 1 },
          hover: open ? {} : { opacity: 1, scale: 1 },
          open: { opacity: 0, scale: 0.4 },
        }}
      />
      <motion.path
        d="M5.5 25.5c2.3-2.6 4.3-2.6 6.2 0s4.3 2.6 6.2 0 4.3-2.6 6.2 0 4.3 2.6 6.2 0 4.3-2.6 6.2 0 3.9 2.6 6 0"
        fill="none"
        stroke="var(--lettuce)"
        strokeWidth="4"
        strokeLinecap="round"
        variants={{
          closed: { opacity: 1, y: 0 },
          hover: open ? {} : { opacity: 1, y: -1 },
          open: { opacity: 0, y: 0 },
        }}
      />
      {/* Second half of the close sign. It hides behind the patty until it's needed. */}
      <motion.rect
        x="4.5"
        y="29"
        width="39"
        height="7"
        rx="3.5"
        fill="var(--cocoa)"
        variants={{
          closed: { y: 0, rotate: 0, opacity: 0 },
          hover: open ? {} : { y: 0, rotate: 0, opacity: 0 },
          open: { y: -8.5, rotate: -45, opacity: 1 },
        }}
      />

      <motion.path
        d="M6 38.5h36a1.5 1.5 0 0 1 1.5 1.7C43 43.5 40.5 45 37.5 45h-27c-3 0-5.5-1.5-6-4.8A1.5 1.5 0 0 1 6 38.5Z"
        fill="var(--bun)"
        variants={{
          closed: { y: -1.4, opacity: 1, rotate: 0 },
          hover: open ? {} : { y: 0.5, opacity: 1, rotate: 0 },
          open: { y: 12, opacity: 0, rotate: 12 },
        }}
      />
    </motion.svg>
  );
}
