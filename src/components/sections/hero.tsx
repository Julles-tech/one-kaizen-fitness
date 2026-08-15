"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroCollage } from "@/components/sections/hero-collage";
import { useMediaQuery } from "@/lib/use-media-query";

// The 3D icosahedron scene (src/components/three/) has been retired from the
// homepage in favor of a real member-photo collage — see HeroCollage. The R3F
// scene files are untouched and still importable if it's ever reused elsewhere.

const chips = ["Free WiFi · Water · Coffee", "Student Rates Available", "No Long-Term Contract"];

const headline = ["SHOW UP.", "GET 1% BETTER.", "REPEAT."];

export function Hero() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const t = reduced ? { duration: 0 } : undefined;

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32">
      <HeroCollage />

      <Container className="relative">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t ?? { duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-xs border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#6ecdf5] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#6ecdf5]" />
            Guiguinto, Bulacan · Est. {siteConfig.founded}
          </motion.div>

          <h1 className="mt-6 font-display text-[15vw] leading-[0.92] tracking-tight text-[#f5f3ec] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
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
                    GET <span className="text-electric-bright">1%</span> BETTER.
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
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-[#c9c6bc]"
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
              <Button
                variant="outline"
                size="lg"
                className="w-full border-white/25 text-[#f5f3ec] hover:border-electric-bright hover:text-electric-bright"
              >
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
              <li key={chip} className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9aa2a9]">
                <span className="h-1 w-1 rounded-full bg-ember-bright" />
                {chip}
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
}
