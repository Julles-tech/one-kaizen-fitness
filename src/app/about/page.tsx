import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, Users2, ShieldCheck, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { team } from "@/content/team";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "One Kaizen Fitness is a community strength gym in Guiguinto, Bulacan built on continuous, incremental improvement — meet the coaches and the philosophy behind the name.",
  path: "/about",
});

const trustSignals = [
  {
    icon: Clock,
    title: `${new Date().getFullYear() - siteConfig.founded}+ years in Guiguinto`,
    detail: `Training the same community consistently since ${siteConfig.founded}.`,
  },
  {
    icon: Users2,
    title: `${siteConfig.coachCount} coaches on staff`,
    detail: "A small, hands-on team — not rotating shifts of unfamiliar faces.",
  },
  {
    icon: GraduationCap,
    title: "Student-first pricing",
    detail: "Every program has a lower rate for students, by design, not as a promo.",
  },
  {
    icon: ShieldCheck,
    title: "Coached, not just supervised",
    detail: "Personal coaching and boxing/circuit sessions are actively led, every round.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About One Kaizen"
        title="Built on getting 1% better, not on hype."
        description="We're a small, independent gym in Santa Rita, Guiguinto — run by coaches who'd rather you keep a habit for years than chase a six-week transformation and quit."
      />

      <Section>
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="clip-kaizen relative aspect-[1640/924] overflow-hidden border border-line">
            <Image
              src="/images/community.webp"
              alt="One Kaizen Fitness coaches and members inside the gym"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
              <h2 className="mt-4 text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
                Named after a philosophy, not a founder.
              </h2>
              <div className="mt-5 space-y-4 text-ink-soft leading-relaxed">
                <p>
                  One Kaizen Fitness opened in {siteConfig.founded} out of a simple frustration: most gyms sell
                  intensity, not consistency. Members would sprint hard for a month and burn out,
                  or feel too intimidated by a crowded floor to come back a second time.
                </p>
                <p>
                  We built this gym around <strong className="text-ink">kaizen</strong> — the
                  practice of small, continuous improvement — because it’s the only training
                  philosophy that’s actually held up for the members who’ve stayed with us for
                  years. A program that gets 1% better every week beats one that demands
                  everything for a month and nothing after.
                </p>
                <p>
                  That’s why every membership option is flexible, every rate has a student price,
                  and every coach on our floor is expected to know your name and your program —
                  not just your check-in time.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="bg-void-soft">
        <Container>
          <Reveal>
            <Eyebrow>Why Members Trust Us</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
              Small gym. Real accountability.
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustSignals.map((signal) => {
              const Icon = signal.icon;
              return (
                <RevealItem key={signal.title}>
                  <Card className="h-full p-6">
                    <Icon size={22} className="text-electric" />
                    <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-ink">
                      {signal.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{signal.detail}</p>
                  </Card>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <Eyebrow>The Coaching Team</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
              Meet the coaches on the floor.
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <RevealItem key={member.name}>
                <Card className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-square w-full overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={`${member.name}, coach at One Kaizen Fitness`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-xl uppercase tracking-wide text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{member.bio}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {member.focus.map((f) => (
                        <li
                          key={f}
                          className="rounded-xs border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-steel"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand
        title="Come see the floor for yourself."
        subtitle="No pressure, no hard sell — just message us and we’ll walk you through it."
      />
    </>
  );
}
