export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readMinutes: number;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-kaizen-means-for-your-training",
    title: "What \"Kaizen\" Actually Means for Your Training",
    excerpt:
      "Kaizen isn't a slogan on our wall — it's the reason we program in small, repeatable steps instead of chasing dramatic overnight change.",
    date: "2026-06-02",
    author: "Coach Kevin Aquino",
    category: "Philosophy",
    readMinutes: 4,
    body: [
      "Kaizen (改善) is a Japanese word that translates roughly to \"change for the better\" — continuous, incremental improvement instead of one dramatic overhaul. It's a manufacturing philosophy before it's a fitness one, but the logic transfers directly to a training program.",
      "Most people who quit training don't quit because the program was too hard. They quit because they expected a transformation in six weeks, didn't see one, and decided the whole thing wasn't working. Kaizen training starts from a different premise: if you get 1% better every session, the compounding is what actually changes your body — not any single workout.",
      "In practice, that means your first block with us won't be your hardest. It'll be the one where a coach fixes your bar path on a squat, adds 2.5kg when you're ready for it, and tracks whether last week's plan actually worked before changing anything. Small, measured, repeatable — that's the whole method.",
      "It's also why we don't sell six-week transformation packages. Every membership option on our pricing page — weekly, monthly, up to a full year — is built assuming you're staying for the compounding, not the sprint.",
    ],
  },
  {
    slug: "student-rates-off-peak-hours",
    title: "Student Budget, Real Results: Getting the Most Out of Off-Peak Hours",
    excerpt:
      "Student rates make training affordable — training smart around the schedule most students already have makes it sustainable.",
    date: "2026-05-14",
    author: "Michelle Ocampo",
    category: "Guides",
    readMinutes: 3,
    body: [
      "Every rate on our pricing page has a lower student tier — gym use, personal coaching, and boxing/circuit alike. But the rate is only half of what actually keeps students training consistently. The other half is timing.",
      "Weekday mid-mornings (after the early crowd, before lunch) and mid-afternoons before 5 PM tend to be our quietest hours. If your class schedule gives you a gap, that's when you'll get the most rack space and the most one-on-one attention from whichever coach is on the floor.",
      "If you're weighing whether to start with open gym access or a coaching block: if you already know your lifts, start with gym access and add a 12-session coaching block when you hit a plateau. If you're new to training entirely, start with coaching — the form habits you build in your first month are the ones you'll keep for years.",
    ],
  },
  {
    slug: "boxing-for-beginners-first-session",
    title: "Boxing for Beginners: What Your First Pad Session Actually Looks Like",
    excerpt:
      "No fight experience, no problem — here's exactly what to expect walking into your first boxing/circuit session.",
    date: "2026-04-20",
    author: "Coach Dennis Villaruel",
    category: "Guides",
    readMinutes: 3,
    body: [
      "The most common thing I hear from first-timers is some version of \"I don't want to look stupid.\" Fair — but every single person on our boxing floor started exactly where you are now.",
      "Your first session is stance, footwork, and your jab-cross — that's it. No sparring, no pressure to hit hard, no pace you can't hold. We're building the foundation your hands and feet will run on for every session after this one.",
      "After the fundamentals stick, sessions move into short pad rounds mixed with circuit intervals — squats, rope work, bag combinations — so your conditioning builds alongside your technique instead of separately from it.",
      "Gloves and wraps are available to use in-gym, so you don't need to buy anything for your first visit. Just show up in training clothes and message us on Messenger if you want to lock in a coach ahead of time.",
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
