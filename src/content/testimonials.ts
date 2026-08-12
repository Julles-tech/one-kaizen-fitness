// Real, verbatim reviews pulled from the gym's public Facebook and Google
// listings — names and quotes are not placeholders. Star ratings aren't all
// explicitly stated in the review text (only Emmanuel Ibana's calls out
// "Five ⭐⭐⭐⭐⭐" directly); the rest are set to 5 to match the uniformly
// positive tone of what was provided. Update here if the actual per-review
// star count is confirmed later.

export type Testimonial = {
  name: string;
  quote: string;
  source: "Facebook" | "Google";
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Joys Nepomuceno",
    quote:
      "Coaches are all approachable, welcoming and friendly. You will never feel discouraged to start your fitness journey kasi the community as well won't make you feel judged even tho you are a beginner. The gym has a positive vibe na hindi nakakaintimidate kaya it makes you feel comfortable and excited to show up every session. Highly recommended!💪",
    source: "Facebook",
    rating: 5,
  },
  {
    name: "Lowie Mendoza",
    quote:
      "A huge thank you to One-Kaizen Fitness—my first-ever gym—for making my fitness journey so much easier! Never once did I feel judged here. The coaches are super knowledgeable, the community is unmatched, and the support from everyone has been incredible. Kaya kung nagdadalawang-isip ka pa, wag na! This gym is definitely awesome. Highly recommended!",
    source: "Facebook",
    rating: 5,
  },
  {
    name: "Jun Alvior",
    quote:
      "The gym has good, high-end equipment and a modern-looking environment. There are also coaches available to assist beginners, which is a plus. They also have free water, bag storage and free cofee",
    source: "Google",
    rating: 5,
  },
  {
    name: "Lowie Mark Mendoza",
    quote:
      "A huge thank you to One-Kaizen Fitness—my first-ever gym—for making my fitness journey so much easier! Never once did I feel judged here. The coaches are super knowledgeable, the community is unmatched, and the support from everyone has been incredible. Kaya kung nagdadalawang-isip ka pa, wag na! This gym is definitely awesome. Highly recommended!",
    source: "Google",
    rating: 5,
  },
  {
    name: "Emmanuel Ibana",
    quote:
      "Very nice & clean Gym. Coaches are very accommodating they will help you to do proper lifting posture without any hesitation even if you don't avail their coaching. Five ⭐️⭐️⭐️⭐️⭐️💪🏻 come & visit and schedule your workout now. …",
    source: "Google",
    rating: 5,
  },
  {
    name: "Chambinabi",
    quote:
      "A very clean gym, they have water dispenser, coaches are updated to the new programs such as push pull, and they really train ladies on high intensity intervals adjusting exercises if one could not do it properly. The vibes of the gym is lively and fun. They have cloths and spray bottles, so peeps CLAYGO! Plates dont wobble, and all of the equipments are new and working great. There's a fake grass area where you can do HIIT, core, stretching etc. My only criticism is, that the bars have an old-school threaded design and a thinner gauge, upgrading to a modern, thicker, rotating clip-in bar would make lifting exercises that needed rotation of the bar (clean and jerk) and lifting heavier sets accessible.",
    source: "Google",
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
