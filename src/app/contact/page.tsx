import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Container, Section, Eyebrow } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { FacebookGlyph, InstagramGlyph } from "@/components/ui/social-icons";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Visit, call, or message One Kaizen Fitness in Guiguinto, Bulacan. Get directions, hours, and book a coaching session.",
  path: "/contact",
});

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  siteConfig.address.mapsQuery
)}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Come see the floor."
        description="Walk in during open hours, or reach out first — Messenger is the fastest way to get a same-day answer."
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <Reveal>
              <Card className="p-7">
                <Eyebrow>Fastest Response</Eyebrow>
                <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-ink">
                  Message us on Messenger
                </h2>
                <p className="mt-2 text-sm text-ink-soft">
                  Rate questions, walk-in confirmations, and coaching bookings — we’re most
                  responsive here.
                </p>
                <a
                  href={siteConfig.contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-electric px-6 font-display text-sm uppercase tracking-wide text-[#06090b] transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={16} /> Open Messenger
                </a>
              </Card>
            </Reveal>

            <Reveal delay={0.05}>
              <Card className="divide-y divide-line p-7">
                <div className="flex gap-4 pb-5">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Location</h3>
                    <p className="mt-1 text-sm text-ink">{siteConfig.address.full}</p>
                  </div>
                </div>
                <div className="flex gap-4 py-5">
                  <Clock size={20} className="mt-0.5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Hours</h3>
                    <ul className="mt-1 space-y-0.5">
                      {siteConfig.hours.map((h) => (
                        <li key={h.day} className="flex justify-between gap-6 text-sm text-ink">
                          <span className="text-ink-soft">{h.day}</span>
                          <span>{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex gap-4 py-5">
                  <Phone size={20} className="mt-0.5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Phone</h3>
                    <a href={siteConfig.contact.phoneHref} className="focus-ring mt-1 block text-sm text-ink hover:text-electric">
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 pt-5">
                  <Mail size={20} className="mt-0.5 shrink-0 text-electric" />
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-steel">Email</h3>
                    <a href={`mailto:${siteConfig.contact.email}`} className="focus-ring mt-1 block text-sm text-ink hover:text-electric">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex gap-3">
                <a
                  href={siteConfig.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="One Kaizen Fitness on Facebook"
                  className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-ink-soft transition-colors hover:border-electric hover:text-electric"
                >
                  <FacebookGlyph size={18} />
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="One Kaizen Fitness on Instagram"
                  className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-ink-soft transition-colors hover:border-electric hover:text-electric"
                >
                  <InstagramGlyph size={18} />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal>
              <Card className="overflow-hidden">
                <iframe
                  title="Map to One Kaizen Fitness"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 grayscale-[0.3] contrast-[1.1]"
                />
              </Card>
            </Reveal>
            <Reveal delay={0.05}>
              <Card className="p-7 sm:p-9">
                <Eyebrow>Send a Message</Eyebrow>
                <h2 className="mt-3 font-display text-2xl uppercase tracking-wide text-ink">
                  Or fill out the form
                </h2>
                <p className="mt-2 text-sm text-ink-soft">
                  We’ll get back to you by email within a day.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
