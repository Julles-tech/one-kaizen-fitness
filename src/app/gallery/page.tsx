import type { Metadata } from "next";
import { TrendingUp } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { progressWall } from "@/content/gallery";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export const metadata: Metadata = buildMetadata({
  title: "Gallery",
  description:
    "See the One Kaizen Fitness floor, coaching sessions, and member results — a look inside our gym in Guiguinto, Bulacan.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Inside the gym."
        description="Facility, training sessions, and the community that shows up for them. Full photo set is being shot and uploaded on a rolling basis."
      />

      <Section>
        <Container>
          <GalleryGrid />
        </Container>
      </Section>

      <Section className="bg-void-soft">
        <Container>
          <Reveal>
            <Eyebrow>Member Results</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
              Progress wall
            </h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              We share member results with consent, in members’ own words. Photo before/afters are
              added to this wall as they’re collected and approved.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {progressWall.map((entry) => (
              <RevealItem key={entry.member}>
                <Card className="flex h-full flex-col p-7">
                  <TrendingUp size={20} className="text-electric" />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{entry.result}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <div>
                      <div className="font-display text-lg uppercase tracking-wide text-ink">
                        {entry.member}
                      </div>
                      <div className="font-mono text-xs text-steel">{entry.program}</div>
                    </div>
                    <span className="rounded-xs border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-steel">
                      {entry.duration}
                    </span>
                  </div>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand
        title="Want your progress on this wall?"
        subtitle="Ask your coach about our results-tracking program — free for active members."
      />
    </>
  );
}
