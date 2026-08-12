import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqCategories } from "@/content/faq";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const metadata: Metadata = buildMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about membership, rates, coaching, and visiting One Kaizen Fitness in Guiguinto, Bulacan.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Questions, answered."
        description="Can't find what you're looking for? Message us on Messenger and we'll answer directly."
      />

      <Section>
        <Container className="max-w-3xl space-y-14">
          {faqCategories.map((category) => (
            <Reveal key={category.category}>
              <h2 className="font-display text-2xl uppercase tracking-wide text-electric">
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="mt-3">
                {category.items.map((item, i) => (
                  <AccordionItem key={item.question} value={`${category.category}-${i}`}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          ))}
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
