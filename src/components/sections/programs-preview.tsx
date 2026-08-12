import Link from "next/link";
import { Dumbbell, Target, Swords, ArrowRight } from "lucide-react";
import { programs } from "@/content/programs";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

const icons = { dumbbell: Dumbbell, target: Target, gloves: Swords };

export function ProgramsPreview() {
  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>What We Offer</Eyebrow>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="max-w-xl text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
              Three ways to train, one standard of coaching.
            </h2>
            <Link
              href="/programs"
              className="focus-ring inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-wider text-electric hover:text-electric-bright"
            >
              All programs <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {programs.map((program) => {
            const Icon = icons[program.icon];
            return (
              <RevealItem key={program.slug}>
                <Link href={`/programs/${program.slug}`} className="focus-ring block h-full">
                  <Card className="group flex h-full flex-col p-7 hover:border-electric/50">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-line bg-void-soft text-electric transition-colors group-hover:border-electric group-hover:bg-electric/10">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 font-display text-2xl uppercase tracking-wide text-ink">
                      {program.name}
                    </h3>
                    <p className="mt-2 text-sm italic text-electric">{program.tagline}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                      {program.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-soft transition-colors group-hover:text-electric">
                      Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
