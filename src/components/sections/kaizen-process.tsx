import { kaizenSteps } from "@/content/stats";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export function KaizenProcess() {
  return (
    <Section className="bg-void-soft">
      <Container>
        <Reveal>
          <Eyebrow>How Coaching Works</Eyebrow>
          <h2 className="mt-4 max-w-xl text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
            Small, measured steps — not a six-week gamble.
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {kaizenSteps.map((step, i) => (
            <RevealItem key={step.step} className="relative border-line py-6 pr-6 sm:border-t sm:pt-8" >
              <div
                className={
                  i < kaizenSteps.length - 1
                    ? "lg:border-r lg:border-line lg:pr-8"
                    : ""
                }
              >
                <span className="font-mono text-sm text-electric">{step.step}</span>
                <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.detail}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
