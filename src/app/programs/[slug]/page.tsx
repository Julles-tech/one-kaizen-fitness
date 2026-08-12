import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Dumbbell, Target, Swords, ArrowRight, Check, ArrowLeft } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { programs, getProgram } from "@/content/programs";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";

const icons = { dumbbell: Dumbbell, target: Target, gloves: Swords };

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  return buildMetadata({
    title: program.name,
    description: program.summary,
    path: `/programs/${program.slug}`,
  });
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const Icon = icons[program.icon];
  const others = programs.filter((p) => p.slug !== program.slug);

  return (
    <>
      <PageHeader eyebrow={program.tagline} title={program.name} />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <div>
            <Reveal>
              <Link
                href="/programs"
                className="focus-ring inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel hover:text-electric"
              >
                <ArrowLeft size={14} /> All programs
              </Link>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
                {program.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <h2 className="mt-10 font-display text-2xl uppercase tracking-wide text-ink">
                Best for
              </h2>
              <ul className="mt-4 space-y-3">
                {program.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-soft">
                    <Check size={18} className="mt-0.5 shrink-0 text-electric" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Card className="sticky top-28 p-7">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-line bg-void-soft text-electric">
                <Icon size={26} />
              </div>
              <h3 className="mt-5 font-display text-xl uppercase tracking-wide text-ink">
                What’s included
              </h3>
              <ul className="mt-4 space-y-3">
                {program.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check size={16} className="mt-0.5 shrink-0 text-electric" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-4">
                <span className="font-mono text-xs uppercase tracking-widest text-steel">
                  Billed as
                </span>
                <p className="mt-1 text-sm text-ink">{program.cadence}</p>
              </div>
              <Link href="/pricing" className="mt-6 block">
                <Button className="w-full">
                  See Rates <ArrowRight size={16} />
                </Button>
              </Link>
            </Card>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-void-soft">
        <Container>
          <Eyebrow>Other Programs</Eyebrow>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {others.map((p) => {
              const OtherIcon = icons[p.icon];
              return (
                <Link key={p.slug} href={`/programs/${p.slug}`} className="focus-ring block">
                  <Card className="group flex items-center gap-4 p-6 hover:border-electric/50">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-line bg-surface text-electric">
                      <OtherIcon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg uppercase tracking-wide text-ink">
                        {p.name}
                      </h3>
                      <p className="text-sm text-ink-soft">{p.tagline}</p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="ml-auto shrink-0 text-steel transition-transform group-hover:translate-x-1 group-hover:text-electric"
                    />
                  </Card>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
