import { stats } from "@/content/stats";
import { Container } from "@/components/ui/container";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export function StatsStrip() {
  return (
    <section className="border-y border-line bg-void-soft">
      <Container>
        <RevealGroup className="grid grid-cols-2 divide-y divide-line sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
          {stats.map((stat) => (
            <RevealItem key={stat.label} className="px-2 py-8 text-center sm:px-6">
              <div className="font-display text-4xl text-electric sm:text-5xl">{stat.value}</div>
              <div className="mt-2 font-mono text-xs uppercase tracking-widest text-steel">
                {stat.label}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
