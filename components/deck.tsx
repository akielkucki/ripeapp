"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Stacks its cards: each one stays put while the next slides over it. */
export function Deck({ children }: { children: ReactNode }) {
  const deck = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = deck.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));
    let frame = 0;

    function update() {
      frame = 0;
      const height = window.innerHeight;
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const covered = 1 - next.getBoundingClientRect().top / height;
        const value = Math.min(1, Math.max(0, covered)).toFixed(4);
        if (card.style.getPropertyValue("--covered") !== value) {
          card.style.setProperty("--covered", value);
        }
      });
    }

    function schedule() {
      frame ||= requestAnimationFrame(update);
    }

    // A card taller than the screen scrolls to its end before it sticks, so it needs its height.
    const sizes = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const card = target as HTMLElement;
        card.style.setProperty("--card-h", `${card.offsetHeight}px`);
      }
      schedule();
    });
    cards.forEach((card) => sizes.observe(card));

    // Tabbing backwards can land on something hidden under a later card. Bring it back into view.
    function reveal(event: FocusEvent) {
      const target = event.target as HTMLElement;
      const card = target.closest<HTMLElement>("[data-card]");
      if (!root || !card || !target.matches(":focus-visible")) return;
      const index = cards.indexOf(card);
      const next = cards[index + 1];
      const box = target.getBoundingClientRect();
      if (!next || box.bottom < next.getBoundingClientRect().top) return;

      let top = root.getBoundingClientRect().top + window.scrollY;
      for (let i = 0; i < index; i++) {
        top +=
          cards[i].offsetHeight +
          parseFloat(getComputedStyle(cards[i + 1]).marginTop);
      }
      const inside = box.top - card.getBoundingClientRect().top;
      const end = top + card.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: Math.max(
          top,
          Math.min(end, top + inside - window.innerHeight / 3),
        ),
        behavior: "instant",
      });
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    root.addEventListener("focusin", reveal);
    update();

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <main ref={deck} className="relative bg-cream">
      {children}
    </main>
  );
}
