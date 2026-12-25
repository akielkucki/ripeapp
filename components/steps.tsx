import { Noodle, StepBubble } from "./noodle";

const steps = [
  {
    title: "Tell us your goal",
    body: "Clear your skin, beat the bloat, build muscle or lean out. Pick the one that matters most.",
  },
  {
    title: "Pick your meal base",
    body: "Red meat, fish, chicken or eggs. We start with food you already like.",
  },
  {
    title: "Follow your roadmap",
    body: "What to eat, how much and when, in plain English. No nutrition knowledge needed.",
  },
];

export function Steps() {
  return (
    <section id="how-it-works" className="sheet bg-cream">
      <div className="wrap">
        <h2 className="display display-lg max-w-[13ch]">
          From guessing to a clear plan
        </h2>
      </div>

      <div className="wrap mt-16 lg:mt-14">
        <Noodle />

        <ol className="grid gap-14 lg:mt-6 lg:grid-cols-3 lg:gap-0">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-6 lg:block lg:pr-20">
              <StepBubble label={index + 1} />
              <div>
                <h3 className="display display-md">{step.title}</h3>
                <p className="mt-4 max-w-[22rem]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
