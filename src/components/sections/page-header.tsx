import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-void pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, var(--color-ink) 0, var(--color-ink) 1px, transparent 1px, transparent 64px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,var(--color-electric)_0%,transparent_65%)] opacity-[0.12]"
      />
      <Container className="relative">
        <Reveal>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-electric">
            <span className="h-1.5 w-1.5 rounded-full bg-electric" />
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-ink-soft">
              {description}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
