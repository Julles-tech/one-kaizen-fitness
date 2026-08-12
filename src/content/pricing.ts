// Sourced from the gym's published rate card. Presented in a new layout —
// the source card image is not used anywhere on the site.

export type RateRow = {
  term: string;
  student: number;
  regular: number;
};

export const membershipAddOns = [
  {
    name: "1-Year Membership + Shirt",
    price: 990,
    note: "Best value — includes the official One Kaizen training shirt.",
    featured: true,
  },
  {
    name: "1-Year Membership Only",
    price: 800,
    note: "Membership card and member gym-use rates for a full year.",
    featured: false,
  },
  {
    name: "Shirt Only",
    price: 290,
    note: "For existing members who just need the shirt.",
    featured: false,
  },
];

export const memberPerks = ["Free WiFi", "Free purified water", "Free coffee"];
export const walkInPerks = ["Free purified water", "Free coffee"];

export const gymUseMembers: RateRow[] = [
  { term: "Single session", student: 120, regular: 130 },
  { term: "Weekly", student: 440, regular: 490 },
  { term: "Monthly", student: 1300, regular: 1500 },
  { term: "3 months", student: 3400, regular: 4000 },
  { term: "6 months", student: 6200, regular: 7400 },
  { term: "1 year", student: 11200, regular: 13600 },
];

export const gymUseWalkIn: RateRow[] = [
  { term: "Single session", student: 150, regular: 160 },
  { term: "Weekly", student: 500, regular: 550 },
  { term: "Monthly", student: 1600, regular: 1800 },
  { term: "3 months", student: 4000, regular: 4600 },
];

export const coachingMembers: RateRow[] = [
  { term: "Per session", student: 320, regular: 370 },
  { term: "12-session block", student: 3200, regular: 3700 },
  { term: "1-month unlimited", student: 4700, regular: 5700 },
];

export const coachingWalkIn: RateRow[] = [
  { term: "Per session", student: 370, regular: 420 },
  { term: "12-session block", student: 3700, regular: 4200 },
  { term: "1-month unlimited", student: 5200, regular: 6200 },
];

export const boxingCircuit: RateRow[] = [
  { term: "Per session", student: 320, regular: 370 },
  { term: "12-session block", student: 3200, regular: 3700 },
];
