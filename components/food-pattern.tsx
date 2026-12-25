import { doodles } from "./food-icons";

/** Space between foods, in pixels. Raise it to spread them out more. */
const gap = 132;
const tall = 260;

// A little uneven on purpose, so it reads as hand placed.
const lift = [-30, 28, -22, 34, -34, 22];
const turn = [-10, 12, 8, -14, 14, -6];

type Props = {
  group: keyof typeof doodles;
  /** Every other food is drawn in this shade of the band's color. The rest are white. */
  tint: string;
};

/** A repeating strip of thin food outlines that fills its container. */
export function FoodPattern({ group, tint }: Props) {
  const foods = doodles[group];
  // Colors alternate, so an odd set needs two rounds before it can repeat.
  const count = foods.length % 2 ? foods.length * 2 : foods.length;
  const id = `food-${group}`;

  return (
    <div aria-hidden="true" className="food-pattern">
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id={id}
            width={count * gap}
            height={tall}
            y={-tall / 2}
            patternUnits="userSpaceOnUse"
          >
            {Array.from({ length: count }, (_, index) => {
              const x = gap * (index + 0.5);
              const y = tall / 2 + lift[index % lift.length];
              const color = index % 2 ? tint : "white";
              return (
                <g key={index} stroke={color}>
                  <g
                    transform={`translate(${x} ${y}) rotate(${turn[index % turn.length]})`}
                  >
                    {foods[index % foods.length]}
                  </g>
                  <circle
                    cx={x + (index % 3) * 12 - 8}
                    cy={tall - y - (index % 2) * 10}
                    r="2.5"
                  />
                </g>
              );
            })}
          </pattern>
        </defs>
        {/* Measured from the middle of the band, so foods stay centered at any height. */}
        <svg y="50%" overflow="visible">
          <g className="food-row">
            <rect y="-1000" width="200%" height="2000" fill={`url(#${id})`} />
          </g>
        </svg>
      </svg>
    </div>
  );
}
