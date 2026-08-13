// Real coaching staff — names, photos, and certifications are sourced
// directly from the gym's own coach-profile posters (photos/coaches/),
// not invented. Bios are kept short and factual since we only have each
// coach's certifications on file, not a personal background story.

export type TeamMember = {
  name: string;
  photo: string;
  bio: string;
  focus: string[];
};

export const team: TeamMember[] = [
  {
    name: "Coach Jayson",
    photo: "/images/team/coach-jayson.webp",
    bio: "Certified fitness practitioner leading functional training assessments and boxing striking protocol for members at every level.",
    focus: ["Certified Fitness Practitioner", "Boxing — Striking Protocol", "Functional Training Assessment"],
  },
  {
    name: "Coach Enrico",
    photo: "/images/team/coach-enrico.webp",
    bio: "Gold's Gym-certified fitness instructor coaching functional training assessment and programming on the floor.",
    focus: ["Gold's Gym Fitness Instructor (FIC)", "Functional Training Assessment"],
  },
  {
    name: "Coach Bert",
    photo: "/images/team/coach-bert.webp",
    bio: "Coaches functional training assessment and programming, building each member's plan around how they actually move.",
    focus: ["Functional Training Assessment", "Programming"],
  },
  {
    name: "Coach RJay",
    photo: "/images/team/coach-rjay.webp",
    bio: "Coaches functional training assessment and programming, building each member's plan around how they actually move.",
    focus: ["Functional Training Assessment", "Programming"],
  },
  {
    name: "Coach Eman",
    photo: "/images/team/coach-eman.webp",
    bio: "Coaches functional training assessment and programming, building each member's plan around how they actually move.",
    focus: ["Functional Training Assessment", "Programming"],
  },
  {
    name: "Coach Abby",
    photo: "/images/team/coach-abby.webp",
    bio: "Coaches functional training assessment and programming, building each member's plan around how they actually move.",
    focus: ["Functional Training Assessment", "Programming"],
  },
];
