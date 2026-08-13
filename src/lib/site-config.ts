// Central business data. Anything marked PLACEHOLDER is an invented value —
// see the "Placeholders / Assumptions" section of CLAUDE.md before launch.

export const siteConfig = {
  name: "One Kaizen Fitness",
  shortName: "One Kaizen",
  tagline: "Continuous Improvement.",
  description:
    "A community strength gym in Guiguinto, Bulacan offering open gym access, one-on-one coaching, and boxing/circuit training for every age and body — built on the practice of getting 1% better, one session at a time.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://onekaizenfitness.ph", // PLACEHOLDER domain
  ogImage: "/images/community.webp",

  address: {
    line1: "Lotus Queen Building",
    line2: "Cagayan Valley Road, Santa Rita",
    city: "Guiguinto",
    province: "Bulacan",
    zip: "3015",
    country: "Philippines",
    full: "Lotus Queen Building, Cagayan Valley Road, Santa Rita, Guiguinto, 3015 Bulacan, Philippines",
    mapsQuery:
      "Lotus Queen Building, Cagayan Valley Road, Santa Rita, Guiguinto, Bulacan",
  },

  // PLACEHOLDER — replace with the gym's real published numbers/handles.
  contact: {
    phone: "0917 214 3390",
    phoneHref: "tel:+639172143390",
    email: "hello@onekaizenfitness.ph",
    messengerHandle: "onekaizenfitnessgz",
    messengerUrl: "https://m.me/onekaizenfitnessgz",
    facebookUrl: "https://facebook.com/onekaizenfitnessgz",
    instagramUrl: "https://instagram.com/onekaizen.fitness",
  },

  hours: [
    { day: "Monday – Friday", time: "5:00 AM – 9:30 PM" },
    { day: "Saturday", time: "6:00 AM – 8:00 PM" },
    { day: "Sunday", time: "7:00 AM – 12:00 NN" },
  ],

  founded: 2021, // PLACEHOLDER
  memberCount: "300+", // PLACEHOLDER
  coachCount: 6, // confirmed — matches the 6 real coaches in src/content/team.ts

  nav: [
    { label: "Programs", href: "/programs" },
    { label: "Pricing", href: "/pricing" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
  ],

  social: [
    { label: "Facebook", href: "https://facebook.com/onekaizenfitnessgz" },
    { label: "Instagram", href: "https://instagram.com/onekaizen.fitness" },
    { label: "Messenger", href: "https://m.me/onekaizenfitnessgz" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
