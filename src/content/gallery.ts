// Real gym photography, organized to match the shoot categories:
// facility (the space itself), equipment (the floor's machines), and
// community (members and coaches). Add new entries the same way — drop
// the converted WebP in public/images/gallery/<category>/ and list it here.

export type GalleryItem = {
  category: "Facility" | "Equipment" | "Community";
  title: string;
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  // Facility
  { category: "Facility", title: "Main training floor", image: "/images/gallery/facility/facility1.webp" },
  { category: "Facility", title: "Member lounge", image: "/images/gallery/facility/facility2.webp" },
  { category: "Facility", title: "Gym floor, evening lighting", image: "/images/gallery/facility/facility3.webp" },

  // Equipment
  { category: "Equipment", title: "Functional trainer & cable station", image: "/images/gallery/equipment/eq1.webp" },
  { category: "Equipment", title: "Rowing machine & spin bikes", image: "/images/gallery/equipment/eq2.webp" },
  { category: "Equipment", title: "Cable crossover tower", image: "/images/gallery/equipment/eq3.webp" },
  { category: "Equipment", title: "Leg press machine", image: "/images/gallery/equipment/eq4.webp" },
  { category: "Equipment", title: "Squat rack with attachments", image: "/images/gallery/equipment/eq5.webp" },
  { category: "Equipment", title: "Lat pulldown & cable tower", image: "/images/gallery/equipment/eq6.webp" },
  { category: "Equipment", title: "Cable crossover station", image: "/images/gallery/equipment/eq7.webp" },
  { category: "Equipment", title: "Hack squat / leg press sled", image: "/images/gallery/equipment/eq8.webp" },
  { category: "Equipment", title: "Smith machine", image: "/images/gallery/equipment/eq9.webp" },
  { category: "Equipment", title: "Seated leg extension machine", image: "/images/gallery/equipment/eq10.webp" },
  { category: "Equipment", title: "Chest press machine", image: "/images/gallery/equipment/eq11.webp" },
  { category: "Equipment", title: "Treadmill", image: "/images/gallery/equipment/eq12.webp" },
  { category: "Equipment", title: "Leg curl & extension machine", image: "/images/gallery/equipment/eq13.webp" },
  { category: "Equipment", title: "Loaded squat rack", image: "/images/gallery/equipment/eq14.webp" },

  // Community
  { category: "Community", title: "Basketball team photo, courtside", image: "/images/gallery/community/c1.webp" },
  { category: "Community", title: "Team dinner", image: "/images/gallery/community/c2.webp" },
  { category: "Community", title: "Anniversary night on the gym floor", image: "/images/gallery/community/c3.webp" },
  { category: "Community", title: "Coaches' meeting", image: "/images/gallery/community/c3b.webp" },
  { category: "Community", title: "Group session on the turf", image: "/images/gallery/community/c4.webp" },
  { category: "Community", title: "Weekend group session", image: "/images/gallery/community/c5.webp" },
  { category: "Community", title: "Basketball league team", image: "/images/gallery/community/c6.webp" },
  { category: "Community", title: "Members after a session", image: "/images/gallery/community/c7.webp" },
  { category: "Community", title: "Big group photo, gym floor", image: "/images/gallery/community/c8.webp" },
  { category: "Community", title: "Coaches & members", image: "/images/gallery/community/c9.webp" },
  { category: "Community", title: "Community meetup", image: "/images/gallery/community/c10.webp" },
  { category: "Community", title: "After-hours hangout", image: "/images/gallery/community/c11.webp" },
  { category: "Community", title: "Full house group photo", image: "/images/gallery/community/c12.webp" },
  { category: "Community", title: "Basketball league lineup", image: "/images/gallery/community/c13.webp" },
  { category: "Community", title: "New member welcome", image: "/images/gallery/community/c14.webp" },
];

// Real before/after photos from One Kaizen's 100-Day Challenge, sourced
// from photos/progress-wall/. Five are the challenge's competition-result
// slides (Grand Winner through 4th Place); the other five are individual
// member before/afters shared with the gym's consent for marketing. Only
// Marie Bedania's photo has a name and measurements attached to it in the
// source image — the rest stay unnamed rather than inventing an identity
// to go with a real, identifiable person's photo. width/height are each
// photo's real pixel dimensions so the grid never crops or distorts them.
export type ProgressPhoto = {
  category: "Placements" | "Transformations";
  image: string;
  width: number;
  height: number;
  title: string;
  description: string;
};

export const progressWall: ProgressPhoto[] = [
  // Competition placements, ranked Grand Winner through 4th Place.
  {
    category: "Placements",
    image: "/images/progress-wall/progress2.webp",
    width: 1400,
    height: 788,
    title: "Grand Winner — 100-Day Challenge",
    description:
      "Named Grand Winner of One Kaizen's 100-Day Challenge — the most complete transformation of the cohort, built through consistent coaching and daily accountability on the floor.",
  },
  {
    category: "Placements",
    image: "/images/progress-wall/progress4.webp",
    width: 1400,
    height: 788,
    title: "1st Place — 100-Day Challenge",
    description:
      "Placed 1st in One Kaizen's 100-Day Challenge, turning 100 days of consistent training and coaching into a complete physique transformation.",
  },
  {
    category: "Placements",
    image: "/images/progress-wall/progress6.webp",
    width: 1400,
    height: 788,
    title: "2nd Place — 100-Day Challenge",
    description:
      "Placed 2nd in One Kaizen's 100-Day Challenge — proof that 100 days of consistent coaching and training compounds fast.",
  },
  {
    category: "Placements",
    image: "/images/progress-wall/progress8.webp",
    width: 1400,
    height: 788,
    title: "3rd Place — 100-Day Challenge",
    description:
      "Placed 3rd in One Kaizen's 100-Day Challenge, built on 100 straight days of coached training on the gym floor.",
  },
  {
    category: "Placements",
    image: "/images/progress-wall/progress10.webp",
    width: 1400,
    height: 788,
    title: "4th Place — 100-Day Challenge",
    description:
      "Placed 4th in One Kaizen's 100-Day Challenge — a full 100 days of consistent training and coaching, floor to finish.",
  },

  // Individual member before/afters.
  {
    category: "Transformations",
    image: "/images/progress-wall/progress1.webp",
    width: 1080,
    height: 1080,
    title: "Member Transformation — 100-Day Challenge",
    description:
      "Started the 100-Day Challenge at 80kg and used every one of those days to rebuild her routine from the ground up, one coached session at a time.",
  },
  {
    category: "Transformations",
    image: "/images/progress-wall/progress9.webp",
    width: 1080,
    height: 1080,
    title: "Marie Bedania — 100-Day Challenge",
    description:
      "From November 17, 2025 to February 11, 2026, Marie went from 64kg to 61kg and trimmed her waist from 34in to 30in — logged, measured progress, week over week.",
  },
  {
    category: "Transformations",
    image: "/images/progress-wall/progress5.webp",
    width: 1080,
    height: 1080,
    title: "Member Transformation — 100-Day Challenge",
    description:
      "100 days of consistent training and coaching, turned into a complete transformation from day one to day one hundred.",
  },
  {
    category: "Transformations",
    image: "/images/progress-wall/progress7.webp",
    width: 1080,
    height: 1080,
    title: "Member Transformation — 100-Day Challenge",
    description:
      "100 days of consistent training and coaching turned into a transformation she carries with her well past the challenge's finish line.",
  },
  {
    category: "Transformations",
    image: "/images/progress-wall/progress3.webp",
    width: 1080,
    height: 1080,
    title: "Member Transformation — 100-Day Challenge",
    description:
      "Logged in at 63kg to start the 100-Day Challenge and used the full 100 days to rebuild strength and confidence on the floor.",
  },
];
