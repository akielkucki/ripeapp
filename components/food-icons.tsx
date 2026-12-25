import type { ReactNode } from "react";

/**
 * Thin line drawings for the menu, one set per food group.
 * Each one is centered on 0,0 and about 56 units across. Color and line width come from outside.
 */
const steak = (
  <>
    <path d="M-23-6C-22-19-9-25 2-20c4 2 6 2 11 1 9-1 14 8 11 17C21 9 10 10 4 16s-13 9-20 4-8-15-7-26Z" />
    <path d="M-17-6c1-9 9-13 17-9 5 2 8 2 13 1 5 0 7 5 5 10C16 4 6 5 0 11s-9 6-13 3-5-12-4-20Z" />
    <path d="M-9-7c4 1 8 1 12-2m-7 2c1 5 0 9-2 13" />
  </>
);

const drumstick = (
  <>
    <path d="M7 12C-4 19-19 15-22 3s6-24 18-26 22 9 19 20c-1 6-4 10-8 15Z" />
    <path d="m7 12 7 7c-1 4 3 7 6 5 1 3 6 3 7 0s-2-6-5-6c1-3-2-6-5-5l-5-7" />
    <path d="M-15 1c0-8 4-13 10-15M-4 7h.1M3 2h.1M5-6h.1" />
  </>
);

const sausage = (
  <>
    <path d="M-23-7c-5 3-4 10 0 13C-10 17 12 17 23 5c4-4 3-11-2-12-4-1-6 1-9 4C5 2-7 3-13-4c-3-3-6-5-10-3Z" />
    <path d="m-25-6-4-4m52 3 3-5M-12 2l-2 5M-2 5v5M8 3l3 5" />
  </>
);

const skewer = (
  <g transform="rotate(-38)">
    <path d="M-31 0h9M22 0h10" />
    <rect x="-22" y="-8" width="11" height="16" rx="4" />
    <rect x="-9" y="-10" width="7" height="20" rx="3.5" />
    <rect x="0" y="-8" width="11" height="16" rx="4" />
    <rect x="13" y="-10" width="7" height="20" rx="3.5" />
    <path d="M-18-3v5M4-3v5" />
  </g>
);

const fish = (
  <>
    <path d="M-27 1C-17-14 5-16 17 0 5 16-17 15-27 1Z" />
    <path d="M17 0 28-9c-3 6-3 12 0 18L17 0ZM-14-9c5 6 5 13 0 19M-4-4c3 3 3 6 0 9M5-4c3 3 3 6 0 9" />
    <circle cx="-19" cy="-1" r="1.3" />
  </>
);

const egg = (
  <>
    <path d="M-24 3c-2-11 7-13 12-20s15-6 21-1 5 10 11 16 4 16-4 19S6 22-2 22-22 15-24 3Z" />
    <circle cx="0" cy="1" r="9.5" />
    <path d="M-4-1c1-2 2-3 4-3" />
  </>
);

const cheese = (
  <>
    <path d="M-26 0 9-18c9 0 16 8 17 18v16a3 3 0 0 1-3 3h-46a3 3 0 0 1-3-3V0Zm0 0h52" />
    <circle cx="-13" cy="10" r="4" />
    <circle cx="8" cy="7" r="2.5" />
    <circle cx="15" cy="14" r="2.5" />
    <path d="M2-7c2-3 7-3 9 0" />
  </>
);

const milk = (
  <>
    <path d="M-14-9v33a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V-9L8-20H-8l-6 11Zm0 0h28M-8-20v-6H8v6" />
    <path d="M-14 7c6-5 9 5 14 0s8 5 14 0" />
  </>
);

const avocado = (
  <>
    <path d="M0-27c7 0 9 8 11 15s8 11 8 20C19 19 11 27 0 27s-19-8-19-19c0-9 6-13 8-20s4-15 11-15Z" />
    <path d="M0-21c4 0 5 6 7 12S14 1 14 8 8 21 0 21-14 15-14 8-9-3-7-9s3-12 7-12Z" />
    <circle cx="0" cy="8" r="7" />
  </>
);

const olives = (
  <>
    <ellipse cx="-9" cy="10" rx="10" ry="13" transform="rotate(18 -9 10)" />
    <ellipse cx="14" cy="6" rx="9" ry="12" transform="rotate(-14 14 6)" />
    <path d="M-5-3C-3-12 2-18 10-22M11-6c0-7 0-11-1-16m0 0c-9-6-18-5-24 1 8 5 17 6 24-1Z" />
  </>
);

const carrot = (
  <g transform="rotate(32)">
    <path d="M-9-8c0-5 4-7 9-7s9 2 9 7C9 6 3 28 0 28S-9 6-9-8Z" />
    <path d="M0-15c-4-4-9-5-12-11 6-1 10 3 12 11Zm0 0c-3-7-2-12 0-15 2 3 3 8 0 15Zm0 0c4-4 9-5 12-11-6-1-10 3-12 11ZM-7 0h6M7 7H2M-4 14h4" />
  </g>
);

const broccoli = (
  <>
    <path d="M-16 5c-9 1-14-9-7-14-2-9 8-14 14-9 4-8 17-8 20 0 9-3 16 6 11 13 6 6-1 14-8 11" />
    <path d="M-16 5c3 5 9 5 12 1 3 4 9 4 11 0 3 3 6 2 7 0M-11 8C-6 13-7 20-9 26H9C7 20 7 13 12 8M0 9v9" />
    <path d="M-13-6h.1M-3-13h.1M8-8h.1M-4-3h.1M15-3h.1" />
  </>
);

const tomato = (
  <>
    <path d="M0-12c13-6 25 3 24 16S13 25 0 25-23 17-24 4s11-22 24-16Z" />
    <path d="M0-12c-4 5-9 6-13 4 4-2 5-4 8-7-3 0-5-2-6-5 5 0 8 1 10 4l1-9 2 9c3-3 6-4 10-3-1 3-3 5-6 5 3 3 5 5 8 6-5 2-10 1-14-4Z" />
    <path d="M-17 7c1 5 4 9 9 11" />
  </>
);

const peas = (
  <g transform="rotate(-24)">
    <path d="M-28-6C-16-2 15-2 28-7 24 9 11 15 0 15S-24 9-28-6Zm0 0-4-4" />
    <path d="M-28-6C-20-13 20-14 28-7" />
    <circle cx="-13" cy="3" r="4.5" />
    <circle cx="0" cy="5" r="5" />
    <circle cx="13" cy="3" r="4.5" />
  </g>
);

const bread = (
  <>
    <path d="M-18-1c-8-4-7-19 7-21h22c14 2 15 17 7 21v20a4 4 0 0 1-4 4h-28a4 4 0 0 1-4-4V-1Z" />
    <path d="M-13-4c-6-2-5-12 4-13H9c9 1 10 11 4 13v19a3 3 0 0 1-3 3h-20a3 3 0 0 1-3-3V-4Z" />
  </>
);

const wheat = (
  <g transform="rotate(20)">
    <path d="M0 29V-13" />
    <path d="M0-14c-5-4-5-10 0-16 5 6 5 12 0 16ZM0-3c-7 0-11-4-11-11 7 0 11 4 11 11Zm0 0c7 0 11-4 11-11C4-14 0-10 0-3ZM0 8C-7 8-11 4-11-3-4-3 0 1 0 8Zm0 0c7 0 11-4 11-11C4-3 0 1 0 8Zm0 11c-7 0-11-4-11-11 7 0 11 4 11 11Zm0 0c7 0 11-4 11-11C4 8 0 12 0 19Z" />
  </g>
);

const rice = (
  <>
    <path d="M-27 1h54C27 14 17 23 7 24H-7C-17 23-27 14-27 1Zm19 23v3H8v-3" />
    <path d="M-22 1c-1-7 5-10 9-9 2-7 9-9 14-7 6-3 13 1 13 7 6-1 9 4 8 9M-10-3l3-2M0-9h3M6-2l3 1M-2-3h2" />
  </>
);

const baguette = (
  <g transform="rotate(-32)">
    <path d="M-29 0c0-6 6-9 13-9h32c7 0 13 3 13 9s-6 9-13 9h-32c-7 0-13-3-13-9Z" />
    <path d="m-17-5 6 8M-6-5 0 3M5-5l6 8m5-8 5 7" />
  </g>
);

const strawberry = (
  <>
    <path d="M0 27C-13 20-23 6-20-5c2-9 12-11 20-6 8-5 18-3 20 6C23 6 13 20 0 27Z" />
    <path d="M0-11c-5 4-10 3-13 0 4-1 6-3 7-6-2-1-3-2-4-5 5 0 8 2 10 6 2-4 5-6 10-6-1 3-2 4-4 5 1 3 3 5 7 6-3 3-8 4-13 0ZM-11 1v3M0 0v3M11 1v3M-6 10v3M6 10v3M0 18v2" />
  </>
);

const banana = (
  <>
    <path d="M-20-24c-2-1-5 0-5 3C-26 6-8 26 19 24c5-1 7-4 5-7C5 18-12 3-17-20c0-2-1-4-3-4Z" />
    <path d="M-21-19C-19 5-3 20 21 20" />
  </>
);

const pear = (
  <>
    <path d="M0-15c6 0 8 6 10 13S20 9 19 17 10 28 0 28s-18-3-19-11S-13 5-10-2-6-15 0-15Z" />
    <path d="M0-15c0-5 1-8 4-12m-3 7c5-6 10-7 15-6-2 6-8 9-15 6ZM-13 14c0 4 3 7 7 8" />
  </>
);

const cherries = (
  <>
    <circle cx="-12" cy="14" r="10.5" />
    <circle cx="13" cy="17" r="9.5" />
    <path d="M-10 4C-7-9 0-19 9-25c-2 12 0 22 3 33M9-25c6-3 13-1 17 4-6 4-13 3-17-4ZM-18 13c0-3 2-5 4-6" />
  </>
);

const melon = (
  <g transform="rotate(-14)">
    <path d="M-28-10h56C27 7 15 19 0 19S-27 7-28-10Z" />
    <path d="M-21-10C-20 3-11 12 0 12S20 3 21-10M-10-4v3M0 0v3M10-4v3" />
  </g>
);

export const doodles: Record<string, ReactNode[]> = {
  protein: [steak, drumstick, skewer, fish, sausage, egg],
  dairy: [cheese, avocado, milk, olives],
  vegetables: [broccoli, carrot, tomato, peas],
  grains: [wheat, bread, baguette, rice],
  fruit: [strawberry, banana, pear, melon, cherries],
};
