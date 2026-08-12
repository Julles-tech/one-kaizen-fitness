// PLACEHOLDER team bios — replace with the real coaching staff's names,
// certifications, and photos.

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  focus: string[];
};

export const team: TeamMember[] = [
  {
    name: "Kevin Aquino",
    role: "Founder & Head Coach",
    bio: "Opened One Kaizen in 2021 after years of coaching out of borrowed gym space around Bulacan. Believes the best program is the one a member will actually keep showing up for.",
    focus: ["Strength programming", "Powerlifting", "Coach development"],
  },
  {
    name: "Michelle Ocampo",
    role: "Personal Coach",
    bio: "Specializes in first-time gym-goers — building confidence and correct form before load ever becomes the priority.",
    focus: ["Beginner coaching", "Mobility", "Weight management"],
  },
  {
    name: "Dennis Villaruel",
    role: "Boxing & Circuit Coach",
    bio: "Former amateur boxer who now runs the gym's pad work and circuit sessions with an emphasis on technique over speed.",
    focus: ["Boxing fundamentals", "Conditioning circuits", "Footwork"],
  },
];
