export type Program = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  description: string[];
  bestFor: string[];
  includes: string[];
  cadence: string;
  icon: "dumbbell" | "gloves" | "target";
};

export const programs: Program[] = [
  {
    slug: "gym-access",
    name: "Open Gym Access",
    shortName: "Gym Access",
    tagline: "Your floor, your pace, every day of the week.",
    summary:
      "Full run of the strength floor, free weights, and cardio line — train on your own program, whenever the gym is open.",
    description: [
      "This is the foundation membership: unrestricted access to every rack, plate, and machine on the floor during open hours. No scheduled classes to work around, no equipment gated behind add-ons.",
      "Most members start here and layer coaching or boxing on top once they know what they're chasing. Free WiFi, filtered water, and coffee are on the house for every visit.",
    ],
    bestFor: [
      "Members who already have a program or are building one",
      "Anyone who wants a straightforward, no-frills place to train",
      "Students training around class schedules",
    ],
    includes: [
      "Full strength floor & cardio access",
      "Locker use during your session",
      "Free WiFi, water, and coffee",
      "Discounted student rate",
    ],
    cadence: "Single session, weekly, monthly, 3-month, 6-month, or annual",
    icon: "dumbbell",
  },
  {
    slug: "personal-coaching",
    name: "Personal Coaching",
    shortName: "Personal Coaching",
    tagline: "A program built around your body, not a template.",
    summary:
      "One-on-one time with a coach who tracks your lifts, adjusts your program weekly, and keeps you honest between sessions.",
    description: [
      "Personal coaching pairs you with one of our trainers for direct, hands-on programming — form correction, progressive overload, and a plan that changes as you change.",
      "Sold as single sessions, 12-session blocks, or unlimited monthly coaching for members who want a coach in every session, not just the first one.",
    ],
    bestFor: [
      "First-time gym-goers who want to learn proper form from day one",
      "Members chasing a specific goal — strength, weight loss, or a physique target",
      "Anyone who's stalled training alone and needs a program overhaul",
    ],
    includes: [
      "1-on-1 coaching with a dedicated trainer",
      "Personalized program, reviewed and adjusted regularly",
      "Form correction and injury-aware progressions",
      "Gym floor access included during sessions",
    ],
    cadence: "Per session, 12-session block, or unlimited monthly",
    icon: "target",
  },
  {
    slug: "boxing-circuit",
    name: "Boxing & Circuit Training",
    shortName: "Boxing / Circuit",
    tagline: "Pads, ropes, and intervals — conditioning that doesn't get boring.",
    summary:
      "Coach-led boxing fundamentals and high-output circuit work for members who want their heart rate up and their skills sharp.",
    description: [
      "Boxing and circuit sessions are run together on the same floor time: bag work, pad rounds, and footwork drills mixed with strength-and-conditioning circuits for members who train for output, not just aesthetics.",
      "No fight experience required — sessions are coached for beginners first, with room to push harder as your conditioning improves.",
    ],
    bestFor: [
      "Members who want cardio that doesn't feel like a treadmill",
      "Anyone interested in boxing fundamentals in a low-pressure setting",
      "Athletes cross-training for conditioning and reaction speed",
    ],
    includes: [
      "Coach-led pad and bag work",
      "Circuit-style strength and conditioning blocks",
      "Beginner-friendly pacing with room to scale up",
      "Gloves and wraps available for use in-gym",
    ],
    cadence: "Per session or 12-session block",
    icon: "gloves",
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}
