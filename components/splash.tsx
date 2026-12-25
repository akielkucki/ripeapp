"use client";

import { useAnimate, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { splat } from "@/lib/splat";
import { site } from "@/lib/site";

type Run = {
  href: string;
  /** Color that floods the screen before the splash. */
  color: string;
  /** Where the flood starts, in pixels. */
  x: number;
  y: number;
};

const SplashContext = createContext<(run: Run) => Promise<void>>(
  async () => {},
);

export function useSplash() {
  return useContext(SplashContext);
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Angle in degrees, distance and size in vmin.
const drops = [
  [12, 47, 5, "butter"],
  [48, 54, 3, "orange"],
  [83, 45, 4, "cream"],
  [121, 56, 6, "orange"],
  [158, 48, 3, "butter"],
  [201, 53, 5, "orange"],
  [236, 46, 3, "cream"],
  [272, 55, 4, "butter"],
  [308, 49, 6, "orange"],
  [341, 57, 3, "cream"],
] as const;

/** Lives in the root layout so the splash keeps playing while the page underneath changes. */
export function SplashProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [run, setRun] = useState<Run | null>(null);
  const [pending, startTransition] = useTransition();
  const finish = useRef<() => void>(() => {});

  const play = useCallback(
    (next: Run) => {
      if (reduced) {
        router.push(next.href);
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        finish.current = resolve;
        setRun(next);
      });
    },
    [reduced, router],
  );

  const navigate = useCallback(
    (href: string) => startTransition(() => router.push(href)),
    [router],
  );

  const done = useCallback(() => {
    setRun(null);
    finish.current();
  }, []);

  return (
    <SplashContext value={play}>
      {children}
      {run && (
        <Splash run={run} pending={pending} navigate={navigate} done={done} />
      )}
    </SplashContext>
  );
}

function Splash({
  run,
  pending,
  navigate,
  done,
}: {
  run: Run;
  pending: boolean;
  navigate: (href: string) => void;
  done: () => void;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const loading = useRef(false);

  useEffect(() => {
    loading.current = pending;
  }, [pending]);

  useEffect(() => {
    let live = true;

    async function show() {
      const { x, y } = run;
      await animate(
        scope.current,
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(150vmax at ${x}px ${y}px)`,
          ],
        },
        { duration: 0.5, ease: [0.5, 0, 0.3, 1] },
      );
      if (!live) return;

      loading.current = true;
      navigate(run.href);

      animate(
        "[data-splat]",
        { scale: [0, 1.14, 0.96, 1], rotate: [-30, 6, 0, 0] },
        { duration: 0.6, times: [0, 0.5, 0.78, 1], ease: "easeOut" },
      );
      scope.current
        .querySelectorAll<HTMLElement>("[data-drop]")
        .forEach((drop, index) => {
          const [angle, distance] = drops[index];
          const radians = (angle * Math.PI) / 180;
          animate(
            drop,
            {
              x: [0, `${Math.cos(radians) * distance}vmin`],
              y: [0, `${Math.sin(radians) * distance}vmin`],
              scale: [0, 1],
            },
            {
              duration: 0.55,
              delay: 0.08 + (index % 4) * 0.03,
              ease: [0.1, 0.8, 0.3, 1],
            },
          );
        });
      scope.current
        .querySelectorAll<HTMLElement>("[data-letter]")
        .forEach((letter, index) => {
          animate(
            letter,
            {
              y: ["0.7em", "-0.12em", "0em"],
              scale: [0, 1.1, 1],
              opacity: [0, 1, 1],
            },
            { duration: 0.45, delay: 0.28 + index * 0.07, ease: "easeOut" },
          );
        });

      // Hold for the logo, and for the quiz if it is still loading. Never hang longer than 6 seconds.
      await pause(1300);
      for (
        let waited = 0;
        live && loading.current && waited < 4700;
        waited += 50
      ) {
        await pause(50);
      }
      if (!live) return;

      const wipe = scope.current.querySelector<SVGElement>("[data-wipe]");
      if (wipe) wipe.style.visibility = "visible";
      await animate(
        "[data-wipe]",
        { scale: [0, 4], rotate: [0, 50] },
        { duration: 0.7, ease: [0.6, 0, 0.5, 1] },
      );
      if (!live) return;
      await animate(scope.current, { opacity: 0 }, { duration: 0.3 });
      if (live) done();
    }

    show();
    return () => {
      live = false;
    };
  }, [animate, done, navigate, run, scope]);

  return (
    <div
      ref={scope}
      data-splash
      role="status"
      className="fixed inset-0 z-100 grid place-items-center overflow-hidden"
      style={{ backgroundColor: run.color, clipPath: "circle(0px)" }}
    >
      <span className="sr-only">Opening the quiz</span>
      {drops.map(([angle, , size, color]) => (
        <span
          key={angle}
          data-drop
          className="absolute rounded-full"
          style={{
            width: `${size}vmin`,
            height: `${size}vmin`,
            backgroundColor: `var(--${color})`,
            transform: "scale(0)",
          }}
        />
      ))}
      <svg
        data-splat
        aria-hidden="true"
        viewBox="-52 -52 104 104"
        className="absolute size-[92vmin]"
        style={{ transform: "scale(0)" }}
      >
        <path d={splat} fill="var(--orange)" />
      </svg>
      <p
        aria-hidden="true"
        className="display absolute flex text-[21vmin] leading-none text-cream"
      >
        {Array.from(site.name).map((letter, index) => (
          <span key={index} data-letter className="inline-block opacity-0">
            {letter}
          </span>
        ))}
      </p>
      <svg
        data-wipe
        aria-hidden="true"
        viewBox="-52 -52 104 104"
        className="absolute size-[100vmax]"
        style={{ transform: "scale(0)", visibility: "hidden" }}
      >
        <path d={splat} fill="var(--cream)" />
      </svg>
    </div>
  );
}
