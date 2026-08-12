import type { Metadata } from "next";
import { Star } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { testimonials, videoTestimonials } from "@/content/testimonials";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { TestimonialVideos } from "@/components/sections/testimonial-videos";

export const metadata: Metadata = buildMetadata({
  title: "Testimonials",
  description:
    "What members say about training at One Kaizen Fitness — coaching, community, and results from our gym in Guiguinto, Bulacan.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="What members say."
        description="No paid reviews — just members talking about what training here actually looks like week to week."
      />

      <Section>
        <Container>
          <Reveal>
            <Eyebrow>Video Testimonials</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
              In their own words
            </h2>
          </Reveal>
          <TestimonialVideos videos={videoTestimonials} />
        </Container>
      </Section>

      <Section className="bg-void-soft">
        <Container>
          <Reveal>
            <Eyebrow>Written Reviews</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
              From the front desk logbook
            </h2>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <RevealItem key={t.name}>
                <Card className="flex h-full flex-col p-7">
                  <div className="flex gap-0.5 text-ember" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-6 border-t border-line pt-4">
                    <div className="font-display text-base uppercase tracking-wide text-ink">{t.name}</div>
                    <div className="mt-0.5 font-mono text-xs text-steel">{t.role}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-electric">
                      {t.program}
                    </div>
                  </div>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand
        title="Your first result could be next."
        subtitle="Message us and tell us what you're training for."
      />
    </>
  );
}
