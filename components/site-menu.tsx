"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { BurgerIcon } from "./burger-icon";

/** The menu is a burger: one layer per link, top bun first. */
const layers = [
  {
    href: "/#how-it-works",
    label: "How it works",
    look: "bg-leaf text-cream lettuce",
  },
  { href: "/#goals", label: "Goals", look: "bg-beet text-cream" },
  { href: "/#meal-bases", label: "Meal bases", look: "bg-butter text-cocoa" },
  { href: "/#plans", label: "Plans", look: "bg-cocoa text-cream" },
  { href: "/#questions", label: "Questions", look: "bg-blush text-cocoa" },
  { href: "/get-started", label: "Get Started", look: "bg-bun text-cocoa" },
];

const drop = {
  hidden: (index: number) => ({
    y: "-115dvh",
    transition: {
      duration: 0.42,
      ease: [0.6, 0, 0.8, 0.4] as const,
      delay: index * 0.035,
    },
  }),
  shown: (index: number) => ({
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 190,
      damping: 22,
      // The bottom bun lands first.
      delay: (layers.length - index) * 0.06,
    },
  }),
};

const burgerButton =
  "grid size-14 cursor-pointer place-items-center rounded-full transition-colors duration-200 hover:bg-peach";

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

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

  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className={burgerButton}
      >
        <BurgerIcon open={false} />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        className="menu"
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {open && (
            <motion.div
              key="burger"
              initial="hidden"
              animate="shown"
              exit="hidden"
              className="flex min-h-dvh flex-col"
            >
              <motion.div
                custom={0}
                variants={drop}
                className="menu-layer z-10 shrink-0 bg-bun pt-4 pb-5 text-cocoa"
              >
                <Seeds />
                <div className="pr-(--scrollbar)">
                  <div className="wrap relative flex h-18 items-center justify-between pr-2 pl-5 sm:pr-3 sm:pl-7">
                    <Link
                      href="/"
                      onClick={() => setOpen(false)}
                      className="display text-[2rem] leading-none"
                      aria-label={`${site.name}, home`}
                    >
                      {site.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                      className="grid size-14 cursor-pointer place-items-center rounded-full bg-cream transition-colors duration-200 hover:bg-white"
                    >
                      <BurgerIcon open={open} />
                    </button>
                  </div>
                </div>
              </motion.div>

              <nav aria-label="Main" className="flex flex-1 flex-col">
                {layers.map((layer, index) => (
                  <motion.div
                    key={layer.href}
                    custom={index + 1}
                    variants={drop}
                    className={`menu-layer group flex flex-1 ${layer.look}`}
                    style={{ zIndex: layers.length - index }}
                  >
                    <Link
                      href={layer.href}
                      onClick={() => setOpen(false)}
                      className="menu-link display"
                    >
                      <span className="wrap block px-5 sm:px-7">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-4">
                          {layer.label}
                        </span>
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}

function Seeds() {
  const seeds = [
    [36, 28, -24],
    [42, 62, 16],
    [48, 34, 30],
    [54, 68, -12],
    [60, 26, 8],
    [66, 60, -30],
    [72, 34, 22],
  ];
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {seeds.map(([left, top, turn]) => (
        <span
          key={left}
          className="absolute h-2 w-3.5 rounded-full bg-cream sm:h-2.5 sm:w-5"
          style={{ left: `${left}%`, top: `${top}%`, rotate: `${turn}deg` }}
        />
      ))}
    </div>
  );
}
