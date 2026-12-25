"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type CSSProperties, type MouseEvent } from "react";
import { bases, type BaseId } from "@/lib/bases";
import { ButtonLink } from "./button";
import { Plate } from "./plate";
import { Roll } from "./roll";
import { useSplash } from "./splash";

/** Position in the fade-out order. */
const order = (index: number) => ({ "--order": index }) as CSSProperties;

export function BasePicker() {
  const [selected, setSelected] = useState<BaseId>("red-meat");
  const [leaving, setLeaving] = useState(false);
  const splash = useSplash();
  const base = bases.find((item) => item.id === selected) ?? bases[0];

  async function start(event: MouseEvent<HTMLAnchorElement>) {
    // Leave "open in a new tab" and similar clicks alone.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (leaving) return;

    const { href } = event.currentTarget;
    const box = event.currentTarget.getBoundingClientRect();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setLeaving(true);
    if (!still) await new Promise((resolve) => setTimeout(resolve, 850));
    await splash({
      href: href.replace(window.location.origin, ""),
      color: base.sheet,
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    });
    setLeaving(false);
  }

  return (
    <section
      id="meal-bases"
      data-leaving={leaving || undefined}
      inert={leaving}
      className="sheet transition-colors duration-500"
      style={{ backgroundColor: base.sheet, color: base.ink }}
    >
      <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_minmax(0,36rem)] lg:grid-rows-[auto_1fr]">
        <div>
          <h2
            className="leaves display display-lg max-w-[14ch]"
            style={order(0)}
          >
            Getting in shape doesn&apos;t have to taste bad
          </h2>
          <p className="leaves mt-7 max-w-[34rem] text-xl" style={order(1)}>
            Pick the protein you&apos;d happily eat every week. We build your
            meals around it.
          </p>

          <fieldset className="mt-10">
            <legend className="sr-only">Choose your meal base</legend>
            <div className="flex flex-wrap gap-2.5">
              {bases.map((item, index) => (
                <div
                  key={item.id}
                  className="leaves"
                  style={order(2 + index * 0.5)}
                >
                  <label className="relative block cursor-pointer rounded-full border-2 border-current px-5 py-2.5 font-medium transition-colors duration-300 has-checked:border-transparent has-checked:text-cocoa has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-current">
                    <input
                      type="radio"
                      name="preview-base"
                      value={item.id}
                      checked={item.id === selected}
                      onChange={() => setSelected(item.id)}
                      className="sr-only"
                    />
                    {item.id === selected && (
                      <motion.span
                        layoutId="base-pill"
                        className="absolute -inset-0.5 rounded-full bg-cream"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
        </div>

        <div
          className="leaves lg:col-start-2 lg:row-span-2 lg:row-start-1"
          style={order(4)}
        >
          <Roll turn={20}>
            <Plate
              key={base.id}
              src={base.photo}
              alt={base.alt}
              sizes="(min-width: 64rem) 36rem, (min-width: 40rem) 26rem, 80vw"
              className="plate-in mx-auto w-[min(80vw,26rem)] lg:w-full"
            />
          </Roll>
        </div>

        <div aria-live="polite" className="self-start">
          <h3 className="leaves display display-md" style={order(5)}>
            A day of eating
          </h3>
          <dl className="mt-6 space-y-4">
            {Object.entries(base.day).map(([meal, dish], index) => (
              <div
                key={meal}
                className="leaves sm:grid sm:grid-cols-[7rem_1fr] sm:gap-4"
                style={order(5.5 + index * 0.5)}
              >
                <dt className="text-lg opacity-80">{meal}</dt>
                <dd className="text-xl leading-snug font-medium">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={dish}
                      className="block"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                    >
                      {dish}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </div>
            ))}
          </dl>
          <div className="leaves mt-10" style={order(7)}>
            <ButtonLink
              href={`/get-started?base=${base.id}`}
              look="cream"
              onClick={start}
            >
              Get Started
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
