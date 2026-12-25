/** Brand details in one place. Change the name here and it updates everywhere. */
export const site = {
  name: "ripe",
  year: 2026,
};

export const goals = [
  {
    id: "skin",
    name: "Clearer skin",
    detail:
      "Fewer sugar spikes and more whole foods. For some people, that means calmer skin.",
  },
  {
    id: "bloating",
    name: "Less bloating",
    detail:
      "Steady meals and fiber added slowly, so you can spot the foods that don't agree with you.",
  },
  {
    id: "muscle",
    name: "More muscle",
    detail:
      "Enough protein at every meal, with carbs placed around your training.",
  },
  {
    id: "lean",
    name: "A leaner body",
    detail:
      "Filling meals and a small, steady change. No starving and no banned foods.",
  },
  {
    id: "hormones",
    name: "Balanced hormones",
    detail:
      "Enough food, healthy fats and key minerals, which your body needs to make them.",
  },
] as const;

/**
 * `price` is hidden on the page while it is null.
 * Set it to something like "$29" or "$99 a month" and it shows up on the card.
 */
export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: null as string | null,
    pitch: "One straightforward document you can follow from day one.",
    features: [
      "Written for gaining muscle or leaning out",
      "Food choices that support healthy hormones",
      "Built on the meal base you pick",
    ],
  },
  {
    id: "dedicated",
    name: "Dedicated",
    price: null as string | null,
    pitch: "A roadmap made for you, and a coach who helps you stick to it.",
    features: [
      "Nutrition roadmap optimized for your goal",
      "Meal timings that fit your actual day",
      "Personalized one-on-one coaching",
      "Built on the meal base you pick",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    price: null as string | null,
    pitch:
      "Training for a sport, eating around an allergy or working odd hours? Tell us what you need and we'll shape the coaching around it.",
    features: [],
  },
] as const;

export type GoalId = (typeof goals)[number]["id"];
export type PlanId = (typeof plans)[number]["id"];
