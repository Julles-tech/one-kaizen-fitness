import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { testimonials } from "@/content/testimonials";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card, Badge } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export function TestimonialsPreview() {
  const featured = testimonials.slice(0, 3);

  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>Member Results</Eyebrow>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="max-w-xl text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
              Real progress, from a small gym that notices.
            </h2>
            <Link
              href="/testimonials"
              className="focus-ring inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-wider text-electric hover:text-electric-bright"
            >
              All testimonials <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {featured.map((t) => (
            <RevealItem key={t.name}>
              <Card className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-0.5 text-ember" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  <Badge variant="neutral">{t.source}</Badge>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 border-t border-line pt-4">
                  <div className="font-display text-base uppercase tracking-wide text-ink">{t.name}</div>
                </div>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
