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
          <div className="clip-kaizen relative grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-1 overflow-hidden border border-line bg-void">
            <div className="relative row-span-2 overflow-hidden">
              <Image
                src="/images/community/community2.webp"
                alt="One Kaizen Fitness members and coaches posing together on the gym floor in Guiguinto, Bulacan"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
                style={{ objectPosition: "50% 70%" }}
              />
            </div>
            <div className="relative overflow-hidden">
              <Image
                src="/images/community/community1.webp"
                alt="A large group of One Kaizen Fitness members gathered for a photo inside the gym"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
                style={{ objectPosition: "50% 35%" }}
              />
            </div>
            <div className="relative overflow-hidden">
              <Image
                src="/images/community/community3.webp"
                alt="One Kaizen Fitness's team at a Kenyo Premier League basketball event"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
                style={{ objectPosition: "50% 65%" }}
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/60 via-void/0 to-void/0" />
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
