/** Flat, solid-color food for the menu pyramid. Colors come from the brand palette. */
const icon = "tier-icon";

export function Steak() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <path
        d="M10 26C11 13 24 7 37 9s21 13 18 24-13 9-18 13-8 11-17 9S9 39 10 26Z"
        fill="var(--cream)"
      />
      <path
        d="M16 27c1-9 11-13 20-12s15 9 13 16-10 6-15 10-7 9-12 8-7-13-6-22Z"
        fill="var(--blush)"
      />
      <circle cx="28" cy="27" r="6" fill="var(--cream)" />
    </svg>
  );
}

export function Egg() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <path
        d="M7 34C5 23 14 20 19 13s16-7 23-1 5 11 11 17 5 17-4 20-11 6-19 6S9 47 7 34Z"
        fill="var(--cream)"
      />
      <circle cx="31" cy="33" r="11" fill="var(--butter)" />
    </svg>
  );
}

export function Cheese() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <path
        d="M8 32 42 13c8 1 14 8 14 18v17a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V34Z"
        fill="var(--butter)"
        stroke="var(--butter)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="42" r="5" fill="var(--orange)" />
      <circle cx="41" cy="29" r="4.5" fill="var(--orange)" />
      <circle cx="43" cy="44" r="3.5" fill="var(--orange)" />
    </svg>
  );
}

export function Avocado() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <path
        d="M32 5c8 0 10 9 13 17s8 12 8 20c0 10-9 17-21 17s-21-7-21-17c0-8 5-12 8-20S24 5 32 5Z"
        fill="var(--leaf)"
      />
      <path
        d="M32 11c5 0 6 7 9 14s7 10 7 17c0 7-7 12-16 12s-16-5-16-12c0-7 4-10 7-17s4-14 9-14Z"
        fill="var(--cream)"
      />
      <circle cx="32" cy="41" r="8.5" fill="var(--cocoa)" />
    </svg>
  );
}

export function Tomato() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <path
        d="M32 17c15-6 26 4 25 19S45 58 32 58 8 51 7 36s10-25 25-19Z"
        fill="var(--tomato)"
      />
      <path
        d="M32 19c-5 6-10 6-14 4 4-1 6-4 9-7-3-1-5-3-6-6 5 0 8 2 10 5l1-10 4 1-2 9c3-3 6-5 11-5-1 3-3 5-6 6 3 3 5 6 9 7-5 2-11 2-16-4Z"
        fill="var(--lettuce)"
        stroke="var(--lettuce)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Carrot() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <g transform="rotate(38 32 32)">
        <path
          d="M32 21C29 14 24 9 21 9c-2 4 2 9 6 13m5-1c-2-7-2-13 0-18 3 5 3 11 0 18m0 0c3-7 8-12 11-12 2 4-2 9-6 13"
          fill="var(--lettuce)"
          stroke="var(--lettuce)"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M21 27c0-6 5-8 11-8s11 2 11 8c0 12-6 34-11 34S21 39 21 27Z"
          fill="var(--orange)"
        />
        <path
          d="M23 33h8M41 42h-8"
          stroke="var(--orange-deep)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function Bread() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={icon}>
      <path
        d="M12 32C5 28 5 12 20 10h24c15 2 15 18 8 22v20a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5Z"
        fill="var(--orange-deep)"
      />
      <path
        d="M18 29c-6-2-6-12 3-13h22c9 1 9 11 3 13v19a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3Z"
        fill="var(--apricot)"
      />
    </svg>
  );
}
