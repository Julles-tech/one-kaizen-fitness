import Image from "next/image";
import { Wifi, Coffee, GraduationCap, Users } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

const reasons = [
  {
    icon: GraduationCap,
    title: "Every rate has a student price",
    detail:
      "Gym use, coaching, and boxing/circuit sessions are all cheaper with a valid school ID — because staying consistent shouldn't depend on your allowance.",
  },
  {
    icon: Users,
    title: "A small team that knows your name",
    detail:
      "Six coaches, one floor. You're not a headcount here — the same coaches see you every week and actually track how your program is going.",
  },
  {
    icon: Wifi,
    title: "WiFi, water, and coffee — on us",
    detail:
      "Every member visit includes free WiFi, filtered water, and coffee. Small comforts that make a 6 AM session easier to show up for.",
  },
  {
    icon: Coffee,
    title: "No contracts, real flexibility",
    detail:
      "Single session, weekly, monthly, or annual — pick whatever matches how you actually train, and change it whenever your schedule does.",
  },
];

export function WhyUs() {
  return (
    <Section>
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative">
          <div className="clip-kaizen relative aspect-[4/3] overflow-hidden border border-line">
            <Image
              src="/images/community.webp"
              alt="One Kaizen Fitness coaches and members at the gym in Guiguinto, Bulacan"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/0 to-void/0" />
          </div>
          <div className="absolute -bottom-5 -right-5 hidden rounded-sm border border-line bg-surface px-5 py-4 shadow-xl sm:block">
            <div className="font-display text-3xl text-electric">改善</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-steel">Kaizen · Continuous Improvement</div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Why One Kaizen</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
              A community gym, run like one.
            </h2>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <RevealItem key={reason.title}>
                  <Icon size={20} className="text-electric" />
                  <h3 className="mt-3 font-display text-lg uppercase tracking-wide text-ink">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{reason.detail}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
}
