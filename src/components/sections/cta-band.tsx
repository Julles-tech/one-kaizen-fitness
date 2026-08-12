"use client";

import Link from "next/link";
import { MessageCircle, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand({
  title = "Your first session is the only hard one.",
  subtitle = "Message us on Messenger and we'll get you on the floor this week.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-y border-line bg-void-soft py-16">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, var(--color-ink) 0, var(--color-ink) 1px, transparent 1px, transparent 14px)",
        }}
      />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <Reveal>
          <h2 className="text-balance font-display text-3xl uppercase leading-tight tracking-wide text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            onClick={() => window.open(siteConfig.contact.messengerUrl, "_blank")}
          >
            <MessageCircle size={18} />
            Message Us Now
          </Button>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="w-full">
              <MapPin size={18} />
              Plan a Visit
            </Button>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
