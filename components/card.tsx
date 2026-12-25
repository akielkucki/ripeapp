import type { ComponentProps } from "react";

type Props = ComponentProps<"section"> & {
  /** Link target, for example "plans" for /#plans. */
  anchor?: string;
};

/**
 * One sheet in the stack. The outer section sticks, the inner sheet shrinks back
 * as the next one slides over it. See Deck for the scroll part.
 */
export function Card({ anchor, className = "", children, ...props }: Props) {
  return (
    <>
      {/* Sticky elements move, so links point at this marker, which never does. */}
      {anchor && <span id={anchor} className="card-anchor" />}
      <section data-card className="card">
        <div
          className={`sheet ${className}`}
          {...(props as ComponentProps<"div">)}
        >
          {children}
        </div>
      </section>
    </>
  );
}
