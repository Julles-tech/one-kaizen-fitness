import { Hero } from "@/components/sections/hero";
import { StatsStrip } from "@/components/sections/stats-strip";
import { WhyUs } from "@/components/sections/why-us";
import { ProgramsPreview } from "@/components/sections/programs-preview";
import { KaizenProcess } from "@/components/sections/kaizen-process";
import { PricingTeaser } from "@/components/sections/pricing-teaser";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <WhyUs />
      <ProgramsPreview />
      <KaizenProcess />
      <PricingTeaser />
      <TestimonialsPreview />
      <CtaBand />
    </>
  );
}
