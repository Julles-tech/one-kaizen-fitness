export type FaqItem = { question: string; answer: string };

export const faqCategories: { category: string; items: FaqItem[] }[] = [
  {
    category: "Membership & rates",
    items: [
      {
        question: "What's the difference between a member and a walk-in rate?",
        answer:
          "Members pay ₱800 (or ₱990 with the official shirt) for a full year of card-holder pricing on gym use, coaching, and boxing/circuit sessions, plus free WiFi, water, and coffee on every visit. Walk-ins (non-members) can still train any time without signing up — you just pay the higher non-member rate per visit, and only water and coffee are complimentary.",
      },
      {
        question: "Is there a discount for students?",
        answer:
          "Yes. Every rate on our pricing page — gym use, personal coaching, and boxing/circuit — has a lower student rate. Bring a valid school ID to register at the student tier.",
      },
      {
        question: "Can I freeze or extend my membership?",
        answer:
          "Message us on Facebook Messenger with your membership dates and reason (injury, travel, etc.) and our front desk will work out a fair extension. We handle this case-by-case rather than a fixed online policy.",
      },
      {
        question: "Do you require a long-term contract?",
        answer:
          "No. You can pay per single session, weekly, monthly, 3-month, 6-month, or annually — whichever matches how you actually train. Nothing auto-renews without you coming back in.",
      },
    ],
  },
  {
    category: "Getting started",
    items: [
      {
        question: "I've never lifted before. Is this gym beginner-friendly?",
        answer:
          "Yes — it's actually where most of our members start. Open gym is fine if you already know your way around a rack, but if this is your first time we strongly recommend starting with a few personal coaching sessions so you learn proper form before training on your own.",
      },
      {
        question: "What should I bring on my first visit?",
        answer:
          "Comfortable training clothes, a water bottle (though water's on the house), and a valid ID if you're registering as a member or student. Towels and gloves for boxing are available to use in-gym.",
      },
      {
        question: "Do I need to book a session in advance?",
        answer:
          "Open gym access doesn't require booking — just walk in during operating hours. Personal coaching and boxing/circuit sessions run best when scheduled ahead, so message us on Messenger to lock in a time with a coach.",
      },
    ],
  },
  {
    category: "Programs & coaching",
    items: [
      {
        question: "What actually happens in a personal coaching session?",
        answer:
          "Your coach builds a program around your goals and current level, walks you through every lift with hands-on form correction, and adjusts the plan as you progress. It's not a generic worksheet — it changes as you change.",
      },
      {
        question: "Do I need boxing experience for the boxing/circuit sessions?",
        answer:
          "No experience required. Sessions are coached for beginners first — pad work, footwork, and circuit intervals — with pacing that scales up as your conditioning improves.",
      },
      {
        question: "Can I combine gym access with coaching or boxing?",
        answer:
          "Most members do. A common setup is a gym membership plus a 12-session coaching or boxing block layered on top, so you get unrestricted floor time and structured coaching in the same week.",
      },
    ],
  },
  {
    category: "Visiting the gym",
    items: [
      {
        question: "Where exactly are you located?",
        answer:
          "Lotus Queen Building, Cagayan Valley Road, Santa Rita, Guiguinto, 3015 Bulacan — see the map on our Contact page for directions.",
      },
      {
        question: "What are your operating hours?",
        answer:
          "Monday–Friday 5:00 AM–9:30 PM, Saturday 6:00 AM–8:00 PM, Sunday 7:00 AM–12:00 NN. Full details are on the Contact page.",
      },
      {
        question: "What's the fastest way to reach you?",
        answer:
          "Facebook Messenger — we're most responsive there for booking questions, rate questions, and walk-in confirmations. You can also call or use the contact form on this site.",
      },
    ],
  },
];
