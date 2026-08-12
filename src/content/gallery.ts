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
