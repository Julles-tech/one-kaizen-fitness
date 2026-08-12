// PLACEHOLDER gallery — swap `image` for real photography as it's shot.
// Entries without an `image` render as labeled "photo coming soon" tiles
// instead of a broken image, so the grid still looks intentional.

export type GalleryItem = {
  category: "Facility" | "Training" | "Community";
  title: string;
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  { category: "Community", title: "Coaches & members, gym floor", image: "/images/community.webp" },
  { category: "Facility", title: "Free weights & squat racks" },
  { category: "Facility", title: "Cardio line" },
  { category: "Training", title: "Personal coaching, form work" },
  { category: "Training", title: "Boxing — pad rounds" },
  { category: "Facility", title: "Turf & conditioning zone" },
  { category: "Training", title: "Circuit training block" },
  { category: "Community", title: "Weekend group session" },
  { category: "Facility", title: "Front desk & lounge" },
];

export type ProgressEntry = {
  member: string;
  program: string;
  duration: string;
  result: string;
};

// "Before & after" is presented as consent-based member results rather than
// fabricated transformation photos — replace with real photos + written
// consent once collected.
export const progressWall: ProgressEntry[] = [
  {
    member: "M.S.",
    program: "Personal Coaching",
    duration: "8 months",
    result: "Added 25kg to her squat and dropped from 0 to 3 unassisted pull-ups.",
  },
  {
    member: "J.R.",
    program: "Open Gym + Boxing",
    duration: "1 year",
    result: "Down 14kg and now trains boxing conditioning three times a week.",
  },
  {
    member: "R.M.",
    program: "Personal Coaching",
    duration: "6 months",
    result: "Rebuilt strength after a shoulder injury with a coach-guided return-to-lift program.",
  },
];
