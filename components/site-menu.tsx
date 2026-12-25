"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import {
  Avocado,
  Bread,
  Carrot,
  Cheese,
  Egg,
  Steak,
  Tomato,
} from "./food-icons";
import { MenuIcon } from "./menu-icon";

/** The menu is an inverted food pyramid: proteins on top, grains at the point. */
const tiers = [
  {
    href: "/#how-it-works",
    label: "How it works",
    fill: "var(--tomato)",
    ink: "text-cream",
    icons: [Steak, Egg],
  },
  {
    href: "/#goals",
    label: "Goals",
    fill: "var(--orange)",
    ink: "text-cream",
    icons: [Cheese, Avocado],
  },
  {
    href: "/#plans",
    label: "Plans",
    fill: "var(--leaf)",
    ink: "text-cream",
    icons: [Tomato, Carrot],
  },
  {
    href: "/#questions",
    label: "Questions",
    fill: "var(--butter)",
    ink: "text-cocoa",
    icons: [Bread],
  },
];

/** How far each side moves in per tier, in percent of the pyramid's width. */
const slope = 8.25;

const tier = {
  hidden: { opacity: 0, y: -48, scale: 0.86 },
  shown: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 24,
      delay: 0.16 + index * 0.07,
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
              key="pyramid"
              initial={closed}
              animate={opened}
              exit={closed}
              transition={{ duration: 0.5, ease: [0.6, 0, 0.2, 1] }}
              className="flex min-h-dvh flex-col bg-cream pt-4 text-cocoa"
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
                className="pyramid"
              >
                {tiers.map((item, index) => {
                  const [Left, Right] = item.icons;
                  const top = index * slope;
                  const bottom = top + slope;
                  return (
                    <motion.div
                      key={item.href}
                      custom={index}
                      variants={tier}
                      className="tier"
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        className={`tier-link display ${item.ink}`}
                        style={{ marginInline: `${top}%` }}
                      >
                        <Left />
                        {item.label}
                        {Right && <Right />}
                      </Link>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="tier-shape"
                        style={{ color: item.fill }}
                      >
                        <polygon
                          points={`${top},0 ${100 - top},0 ${100 - bottom},100 ${bottom},100`}
                        />
                      </svg>
                    </motion.div>
                  );
                })}

                <motion.div
                  custom={tiers.length}
                  variants={tier}
                  className="tier tier-base"
                >
                  <Link
                    href="/#meal-bases"
                    onClick={close}
                    className="tier-link display text-cream"
                  >
                    Get Started
                  </Link>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="tier-shape"
                    style={{ color: "var(--tomato)" }}
                  >
                    <polygon points="0,0 100,0 100,72 50,100 0,72" />
                  </svg>
                </motion.div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
