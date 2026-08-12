// PLACEHOLDER content — replace names, quotes, and photos with real member
// stories once collected.
//
// Video testimonials: set `videoUrl` to the testimonial's public Facebook
// Reel or Video permalink, e.g.:
//   https://www.facebook.com/reel/1234567890123456
//   https://www.facebook.com/onekaizenfitnessgz/videos/1234567890123456/
// It's embedded via Facebook's video plugin (no app id needed) and only
// loads when a visitor clicks play. The Reel/video MUST be set to Public
// on Facebook — private or restricted ones show a "watch on Facebook"
// prompt inside the player instead of playing, which is a Facebook-side
// limitation. Leave `videoUrl` unset to keep the "coming soon" state.

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  program: string;
  rating: number;
  videoUrl?: string;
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
