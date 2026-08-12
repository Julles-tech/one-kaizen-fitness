import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { membershipAddOns } from "@/content/pricing";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { GymUsePricing, CoachingPricing, BoxingPricing } from "@/components/sections/pricing-tables";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description:
    "One Kaizen Fitness rates for gym use, personal coaching, and boxing/circuit training in Guiguinto, Bulacan — member and student pricing, no long-term contract.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Straightforward rates. No fine print."
        description="Pay per session, weekly, monthly, or lock in a full year. Every rate below has a lower student price — members always train cheaper than walk-ins."
      />

      <Section>
        <Container>
          <Reveal>
            <Eyebrow>Membership</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
              Start with a membership, save on everything after.
            </h2>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {membershipAddOns.map((addon) => (
              <RevealItem key={addon.name}>
                <Card
                  className={cn(
                    "relative flex h-full flex-col p-7",
                    addon.featured && "border-electric/50 shadow-[0_0_40px_-12px_var(--color-electric)]"
                  )}
                >
                  {addon.featured && (
                    <span className="absolute -top-3 left-7 rounded-xs bg-ember px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#1a0f00]">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-xl uppercase tracking-wide text-ink">{addon.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-4xl text-electric">₱{addon.price}</span>
                    {addon.name.toLowerCase().includes("year") && (
                      <span className="font-mono text-sm text-steel">/ year</span>
                    )}
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{addon.note}</p>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section className="bg-void-soft">
        <Container className="space-y-6">
          <Reveal>
            <Eyebrow>Session Rates</Eyebrow>
            <h2 className="mt-4 max-w-xl text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
              Gym use, coaching &amp; boxing
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <GymUsePricing />
          </Reveal>
          <Reveal delay={0.1}>
            <CoachingPricing />
          </Reveal>
          <Reveal delay={0.15}>
            <BoxingPricing />
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <RevealGroup className="grid gap-6 rounded-md border border-line bg-surface p-8 sm:grid-cols-[1fr_auto] sm:items-center sm:p-10">
            <RevealItem>
              <h2 className="font-display text-2xl uppercase tracking-wide text-ink">
                Still deciding what fits your budget?
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink-soft">
                Message us your schedule and goal — we’ll tell you honestly which plan makes sense
                before you pay for anything.
              </p>
            </RevealItem>
            <RevealItem>
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  Ask About Rates <ArrowRight size={16} />
                </Button>
              </Link>
            </RevealItem>
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand
        title="Bring a valid ID, walk in, and start today."
        subtitle="No online sign-up required — registration happens at the front desk."
      />
    </>
  );
}
