"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroScene } from "@/components/three/hero-scene";
import { useMediaQuery } from "@/lib/use-media-query";

const chips = ["Free WiFi · Water · Coffee", "Student Rates Available", "No Long-Term Contract"];

const headline = ["SHOW UP.", "GET 1% BETTER.", "REPEAT."];

export function Hero() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const t = reduced ? { duration: 0 } : undefined;

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-void pt-24 pb-16 sm:pt-28">
      {/* Angular texture backdrop */}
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
        className="pointer-events-none absolute -right-1/4 top-0 h-full w-3/4 bg-[radial-gradient(ellipse_at_center,var(--color-electric)_0%,transparent_65%)] opacity-[0.14]"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t ?? { duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-xs border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-electric"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-electric" />
            Guiguinto, Bulacan · Est. {siteConfig.founded}
          </motion.div>

          <h1 className="mt-6 font-display text-[15vw] leading-[0.92] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            {headline.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={t ?? { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block uppercase"
              >
                {i === 1 ? (
                  <>
                    GET <span className="text-electric">1%</span> BETTER.
                  </>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t ?? { duration: 0.5, delay: 0.55 }}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-ink-soft"
          >
            Guiguinto&apos;s home gym for open training, one-on-one coaching, and boxing &amp;
            circuit work — built for every age, every body, and every budget in Sta. Rita.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t ?? { duration: 0.5, delay: 0.68 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button size="lg" onClick={() => window.open(siteConfig.contact.messengerUrl, "_blank")}>
              <MessageCircle size={18} />
              Message Us on Messenger
            </Button>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="w-full">
                See Programs
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={t ?? { duration: 0.6, delay: 0.85 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
          >
            {chips.map((chip) => (
              <li key={chip} className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel">
                <span className="h-1 w-1 rounded-full bg-ember" />
                {chip}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative hidden h-[420px] lg:block xl:h-[480px]" aria-hidden>
          <HeroScene />
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
    </section>
  );
}
