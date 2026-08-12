import type { Metadata } from "next";
import Link from "next/link";
import { Dumbbell, Target, Swords, ArrowRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { programs } from "@/content/programs";
import { Container, Section } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = buildMetadata({
  title: "Programs",
  description:
    "Open gym access, one-on-one personal coaching, and boxing/circuit training at One Kaizen Fitness in Guiguinto, Bulacan — with student rates on every program.",
  path: "/programs",
});

const icons = { dumbbell: Dumbbell, target: Target, gloves: Swords };

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Three ways to train. One floor."
        description="Whether you're building a habit, chasing a specific goal, or want your conditioning coached properly, there's a program built for it — and every one has a student rate."
      />

      <Section>
        <Container className="space-y-6">
          {programs.map((program, i) => {
            const Icon = icons[program.icon];
            return (
              <Reveal key={program.slug} delay={i * 0.05}>
                <Card className="grid gap-8 p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:p-10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-line bg-void-soft text-electric">
                    <Icon size={28} />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
                      {program.name}
                    </h2>
                    <p className="mt-1 text-sm italic text-electric">{program.tagline}</p>
                    <p className="mt-3 max-w-2xl text-ink-soft leading-relaxed">{program.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                      {program.includes.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                          <Check size={14} className="text-electric" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/programs/${program.slug}`} className="lg:justify-self-end">
                    <Button variant="outline" size="md" className="w-full lg:w-auto">
                      Details <ArrowRight size={16} />
                    </Button>
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </Container>
      </Section>

      <Section className="bg-void-soft pt-0">
        <Container>
          <RevealGroup className="grid gap-6 rounded-md border border-line bg-surface p-8 sm:grid-cols-3 sm:p-10">
            <RevealItem className="sm:col-span-3">
              <h2 className="font-display text-2xl uppercase tracking-wide text-ink">
                Not sure which program fits?
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink-soft">
                Most members start with open gym access or a coaching block and add boxing/circuit
                later. Message us with your goal and we’ll tell you straight which one to start
                with.
              </p>
              <Link href="/contact" className="mt-5 inline-block">
                <Button>
                  Ask a Coach <ArrowRight size={16} />
                </Button>
              </Link>
            </RevealItem>
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
