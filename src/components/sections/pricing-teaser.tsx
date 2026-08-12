import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { membershipAddOns, memberPerks } from "@/content/pricing";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function PricingTeaser() {
  const featured = membershipAddOns.find((m) => m.featured)!;

  return (
    <Section className="bg-void-soft">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Membership</Eyebrow>
          <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[0.95] tracking-wide text-ink sm:text-5xl">
            One year of member rates for less than ₱1,000.
          </h2>
          <p className="mt-5 max-w-md text-ink-soft">
            No contracts, no lock-in fees. Pay per session, weekly, monthly, or lock in the whole
            year — every plan carries a lower student rate, and members always train cheaper than
            walk-ins.
          </p>
          <Link href="/pricing" className="mt-7 inline-block">
            <Button size="lg">
              See Full Pricing
              <ArrowRight size={18} />
            </Button>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="clip-kaizen relative overflow-hidden border-electric/40 p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-electric/10 blur-2xl" />
            <span className="font-mono text-xs uppercase tracking-widest text-ember">Most Popular</span>
            <div className="mt-3 font-display text-2xl uppercase tracking-wide text-ink">
              {featured.name}
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-5xl text-electric">₱{featured.price}</span>
              <span className="font-mono text-sm text-steel">/ year</span>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{featured.note}</p>
            <ul className="mt-6 space-y-2.5">
              {memberPerks.map((perk) => (
                <li key={perk} className="flex items-center gap-2.5 text-sm text-ink-soft">
                  <Check size={16} className="text-electric" />
                  {perk}
                </li>
              ))}
              <li className="flex items-center gap-2.5 text-sm text-ink-soft">
                <Check size={16} className="text-electric" />
                Member rates on gym use, coaching &amp; boxing
              </li>
            </ul>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
