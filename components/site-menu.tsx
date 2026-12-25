"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { FoodPattern } from "./food-pattern";
import { MenuIcon } from "./menu-icon";

/** One full-width band per link, each in the color of its food group. */
const bands = [
  {
    href: "/#how-it-works",
    label: "How it works",
    group: "protein",
    look: "bg-tomato text-cream",
    tint: "#f4a99c",
  },
  {
    href: "/#goals",
    label: "Goals",
    group: "dairy",
    look: "bg-orange text-cream",
    tint: "#ffc797",
  },
  {
    href: "/#plans",
    label: "Plans",
    group: "vegetables",
    look: "bg-leaf text-cream",
    tint: "#9cc79a",
  },
  {
    href: "/#questions",
    label: "Questions",
    group: "grains",
    look: "bg-butter text-cocoa",
    tint: "#bd7a0c",
  },
  {
    href: "/#meal-bases",
    label: "Get Started",
    group: "fruit",
    look: "bg-beet text-cream",
    tint: "#dc97a8",
  },
];

/** Bands slide in from alternating sides, each one landing over the last. */
const slide = {
  hidden: (index: number) => ({ x: index % 2 ? "105%" : "-105%" }),
  shown: (index: number) => ({
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 170,
      damping: 24,
      delay: 0.12 + index * 0.07,
    },
  }),
};

const roundButton =
  "grid size-14 cursor-pointer place-items-center rounded-full transition-colors duration-200 hover:bg-peach";

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState("100% 0%");
  const dialog = useRef<HTMLDialogElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.setProperty("--scrollbar", `${scrollbar}px`);
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      root.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open]);

  // Next.js keeps the page alive after you leave it, so shut the menu on the way out.
  useEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  function show(button: HTMLButtonElement) {
    const box = button.getBoundingClientRect();
    setOrigin(`${box.left + box.width / 2}px ${box.top + box.height / 2}px`);
    dialog.current?.showModal();
    setOpen(true);
  }

  const close = () => setOpen(false);
  const closed = still
    ? { opacity: 0 }
    : { clipPath: `circle(0px at ${origin})` };
  const opened = still
    ? { opacity: 1 }
    : { clipPath: `circle(150vmax at ${origin})` };

  return (
    <>
      <button
        type="button"
        onClick={(event) => show(event.currentTarget)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className={roundButton}
      >
        <MenuIcon open={false} />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        className="menu"
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {open && (
            <motion.div
              key="menu"
              initial={closed}
              animate={opened}
              exit={closed}
              transition={{ duration: 0.5, ease: [0.6, 0, 0.2, 1] }}
              className="flex min-h-dvh flex-col overflow-clip bg-cream pt-4 text-cocoa"
            >
              <div className="shrink-0 pr-(--scrollbar)">
                <div className="wrap flex h-18 items-center justify-between pr-2 pl-5 sm:pr-3 sm:pl-7">
                  <Link
                    href="/"
                    onClick={close}
                    className="display text-[2rem] leading-none text-orange-deep"
                    aria-label={`${site.name}, home`}
                  >
                    {site.name}
                  </Link>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close menu"
                    className={roundButton}
                  >
                    <MenuIcon open={open} />
                  </button>
                </div>
              </div>

              <motion.nav
                aria-label="Main"
                initial="hidden"
                animate="shown"
                className="bands"
              >
                {bands.map((band, index) => (
                  <motion.div
                    key={band.href}
                    custom={index}
                    variants={slide}
                    className="band"
                  >
                    <Link
                      href={band.href}
                      onClick={close}
                      className={`band-link display ${band.look}`}
                    >
                      <span className="band-label">{band.label}</span>
                      <FoodPattern group={band.group} tint={band.tint} />
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
