import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { progressWall } from "@/content/gallery";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { ProgressWall } from "@/components/sections/progress-wall";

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
        description="The floor, the equipment, and the community that shows up for it every day — a real look inside our gym in Guiguinto, Bulacan."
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
              Real results from One Kaizen’s 100-Day Challenge, shared with consent. Tap any photo
              for the story behind it.
            </p>
          </Reveal>

          <div className="mt-10">
            <ProgressWall photos={progressWall} />
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Want your progress on this wall?"
        subtitle="Ask your coach about our results-tracking program — free for active members."
      />
    </>
  );
}
