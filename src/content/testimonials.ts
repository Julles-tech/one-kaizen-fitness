// PLACEHOLDER content — replace names, quotes, and photos with real member
// stories once collected.

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  program: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Marielle Santos",
    role: "Member since 2022",
    quote:
      "I walked in not knowing what a barbell row was. Two years later I'm coaching my sister through her first program. Nobody here made me feel out of place for being new.",
    program: "Personal Coaching → Open Gym",
    rating: 5,
  },
  {
    name: "Jayvee Ramos",
    role: "Student member",
    quote:
      "The student rate is the only reason I could afford to stay consistent through college. Consistency is the whole game, and this gym made it possible to keep showing up.",
    program: "Open Gym Access",
    rating: 5,
  },
  {
    name: "Coach Anton dela Cruz",
    role: "Boxing / Circuit member",
    quote:
      "I've trained in bigger gyms with worse coaching. Here, someone actually watches your form on every round. That's rare at this price point.",
    program: "Boxing & Circuit Training",
    rating: 5,
  },
  {
    name: "Liza Fernandez",
    role: "Member since 2023",
    quote:
      "Kaizen isn't just the name on the wall. Every block my coach adjusts something — a little heavier, a little cleaner. It adds up faster than I expected.",
    program: "Personal Coaching",
    rating: 5,
  },
  {
    name: "Ronald Mendoza",
    role: "Non-member drop-in, now member",
    quote:
      "I tried it as a walk-in on a work trip through Bulacan and signed up for the year before I left. Small gym, but it runs tighter than most.",
    program: "Open Gym Access",
    rating: 5,
  },
  {
    name: "Ana Bautista",
    role: "Member since 2021",
    quote:
      "Free coffee sounds like a small thing until it's 6am and you're the only one awake in your house. This place made mornings something I look forward to.",
    program: "Open Gym Access",
    rating: 5,
  },
];

// Real member Reels, embedded via Facebook's video plugin (see VideoModal) —
// unlike the written quotes above, these link to actual, identifiable
// people. We don't have their real names/roles on file, so captions stay
// generic rather than pairing a real video with an invented identity.
// Swap `label` for the real name/role once confirmed with each member.
//
// `thumbnail` is a real poster frame captured from the Reel itself (see
// public/images/testimonials/) — leave it unset to fall back to a plain
// "coming soon" tile, which is also what happens while a Reel is still
// private/unpublished on Facebook's side.
export type VideoTestimonial = {
  videoUrl: string;
  label: string;
  thumbnail?: string;
};

export const videoTestimonials: VideoTestimonial[] = [
  // Private/restricted on Facebook's side as of the last check — re-add a
  // thumbnail once it's public and re-verified.
  { videoUrl: "https://www.facebook.com/reel/1629444788275463", label: "Member Testimonial" },
  {
    videoUrl: "https://www.facebook.com/reel/1313184453638700",
    label: "Member Testimonial",
    thumbnail: "/images/testimonials/thumb-2.webp",
  },
  {
    videoUrl: "https://www.facebook.com/reel/2444810379319772",
    label: "Member Testimonial",
    thumbnail: "/images/testimonials/thumb-3.webp",
  },
  {
    videoUrl: "https://www.facebook.com/reel/27377785981862571",
    label: "Member Testimonial",
    thumbnail: "/images/testimonials/thumb-4.webp",
  },
  {
    videoUrl: "https://www.facebook.com/reel/1024355870179812",
    label: "Member Testimonial",
    thumbnail: "/images/testimonials/thumb-5.webp",
  },
  {
    videoUrl: "https://www.facebook.com/reel/27605311335792314",
    label: "Member Testimonial",
    thumbnail: "/images/testimonials/thumb-6.webp",
  },
];
