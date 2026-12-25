import { photos } from "./photos";

/** Meal bases shown in the picker. `sheet` colors the whole section, `ink` is the text on top. */
export const bases = [
  {
    id: "red-meat",
    name: "Red meat",
    photo: photos.steak,
    alt: "Grilled steak on tomato rice",
    sheet: "var(--beet)",
    ink: "var(--cream)",
    day: {
      Breakfast: "Steak and eggs with roasted potatoes",
      Lunch: "Beef burrito bowl with beans and salsa",
      Dinner: "Grilled sirloin over tomato rice",
    },
  },
  {
    id: "fish",
    name: "Fish and seafood",
    photo: photos.salmon,
    alt: "Herbed salmon with quinoa and roasted broccoli",
    sheet: "var(--marine)",
    ink: "var(--cream)",
    day: {
      Breakfast: "Smoked salmon and eggs on sourdough",
      Lunch: "Tuna rice bowl with cucumber and avocado",
      Dinner: "Herbed salmon, quinoa and roasted broccoli",
    },
  },
  {
    id: "poultry",
    name: "Chicken and turkey",
    photo: photos.chicken,
    alt: "Sliced grilled chicken salad with avocado and apple",
    sheet: "var(--apricot)",
    ink: "var(--cocoa)",
    day: {
      Breakfast: "Turkey sausage, eggs and fruit",
      Lunch: "Grilled chicken salad with avocado and apple",
      Dinner: "Roast chicken, sweet potato and green beans",
    },
  },
  {
    id: "eggs-dairy",
    name: "Eggs and dairy",
    photo: photos.egg,
    alt: "Fried egg with crisp golden edges",
    sheet: "var(--blush)",
    ink: "var(--cocoa)",
    day: {
      Breakfast: "Fried eggs on toast with fruit",
      Lunch: "Cottage cheese bowl with tomato and pita",
      Dinner: "Spinach and feta omelet with potatoes",
    },
  },
] as const;

export type BaseId = (typeof bases)[number]["id"];
