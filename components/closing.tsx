"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { photos } from "@/lib/photos";
import { ButtonLink } from "./button";
import { Plate } from "./plate";
import { Roll } from "./roll";

const words = "Your next meal is a good place to start".split(" ");

export function Closing() {
  const section = useRef<HTMLElement>(null);
  // Watch the whole section, so jumping straight to the bottom still reveals everything.
  const seen = useInView(section, { once: true, margin: "0px 0px -20% 0px" });
  const [ctaVisible, setCtaVisible] = useState(false);

  return (
    <section ref={section} className="sheet bg-orange pb-0!">
      <div className="wrap flex flex-col items-center text-center">
        <div className="flex flex-col items-center">
          <h2 className="display display-lg max-w-[17ch] text-cream">
            {words.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: seen ? 1 : 0 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: 0.1 * index,
                }}
                onAnimationComplete={() => {
                  if (seen && index === words.length - 1) setCtaVisible(true);
                }}
              >
                {word}{" "}
              </motion.span>
            ))}
          </h2>
          <ButtonLink
            href="/get-started"
            look="cream"
            className={`mt-10 transition-opacity duration-500 ${ctaVisible ? "opacity-100" : "opacity-0"}`}
          >
            Get Started
          </ButtonLink>
        </div>

        {/* A window half as tall as the plate, sitting on the section's bottom edge. */}
        <div className="w-[min(92vw,48rem,150svh)] pt-16">
          <div className="aspect-2/1 overflow-hidden">
            <Roll turn={40}>
              <Plate
                src={photos.steak}
                alt="Bowl of steak, rice, garnishes"
                sizes="(min-width: 52rem) 48rem, 92vw"
                className={`transition-all delay-100 duration-700 ease-out ${ctaVisible ? "rotate-0 opacity-100" : "-rotate-180 opacity-0"}`}
              />
            </Roll>
          </div>
        </div>
      </div>
    </section>
  );
}
