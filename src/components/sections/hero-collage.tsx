"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/use-media-query";

type Tile = {
  area: "mid" | "mid2" | "low" | "tall1" | "tall2" | "wide";
  src: string;
  alt: string;
  position?: string;
};

const tiles: Tile[] = [
  { area: "mid", src: "/images/gallery/community/c3.webp", alt: "One Kaizen Fitness members and coaches on the gym floor" },
  { area: "mid2", src: "/images/gallery/community/c8.webp", alt: "Members training together at One Kaizen Fitness" },
  { area: "low", src: "/images/gallery/community/c10.webp", alt: "One Kaizen Fitness community celebrating an anniversary on the floor" },
  { area: "wide", src: "/images/gallery/community/c5.webp", alt: "Full view of the One Kaizen Fitness training floor" },
  { area: "tall1", src: "/images/gallery/community/c4.webp", alt: "One Kaizen Fitness members under the gym's sign" },
  { area: "tall2", src: "/images/gallery/community/c6.webp", alt: "One Kaizen Fitness basketball team", position: "50% 20%" },
];

export function HeroCollage() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const rootRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springX = useSpring(px, { stiffness: 60, damping: 18 });
  const springY = useSpring(py, { stiffness: 60, damping: 18 });
  const rotateX = useTransform(springY, [0, 1], [3.5, -3.5]);
  const rotateY = useTransform(springX, [0, 1], [-4, 4]);
  const shiftX = useTransform(springX, [0, 1], [-10, 10]);
  const shiftY = useTransform(springY, [0, 1], [-8, 8]);

  useEffect(() => {
    if (reduced) return;
    function onMove(e: PointerEvent) {
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      px.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
      py.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, px, py]);

  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);

  return (
    <div ref={rootRef} className="absolute inset-0 -z-10 overflow-hidden bg-[#05070a]">
      <motion.div
        className="absolute inset-0"
        style={{
          y: parallaxY,
          rotateX: reduced ? 0 : rotateX,
          rotateY: reduced ? 0 : rotateY,
          transformPerspective: 1200,
        }}
      >
        {isDesktop ? (
          /* Desktop: the full bento weave spans the entire hero — the "mid" tile
             (the strongest, most-branded photo) runs underneath the headline column
             too, just heavily darkened by the scrim below, so the left side reads as
             photo-with-a-dark-wash rather than empty black. */
          <motion.div
            className="hero-collage-grid absolute inset-0 scale-[1.06]"
            style={{ x: shiftX, y: shiftY }}
          >
            {tiles.map((tile) => (
              <motion.div
                key={tile.area}
                style={{ gridArea: tile.area }}
                className="relative overflow-hidden"
                initial={reduced ? undefined : { opacity: 0, scale: 1.06 }}
                whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="60vw"
                  style={{ objectPosition: tile.position }}
                  className={cn(
                    "object-cover contrast-[1.08] brightness-[0.95] saturate-[0.9]",
                    !reduced && "animate-hero-pan"
                  )}
                  priority={tile.area === "mid"}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Mobile & tablet: one strong photo, full-bleed — the bento weave has no
             room to breathe at these widths, so simplicity keeps the copy legible. */
          <motion.div className="absolute inset-0 scale-[1.06]" style={{ x: shiftX, y: shiftY }}>
            <Image
              src="/images/gallery/community/c3.webp"
              alt="One Kaizen Fitness members and coaches on the gym floor"
              fill
              sizes="100vw"
              className={cn(
                "object-cover contrast-[1.08] brightness-[0.85] saturate-[0.9]",
                !reduced && "animate-hero-pan"
              )}
              priority
            />
          </motion.div>
        )}
      </motion.div>

      {/* Blue-black duotone + left-side legibility scrim, combined into one multiply pass
          so the photos stay readable instead of crushing to black under stacked layers.
          Mobile/tablet run the photo full-bleed behind the copy, so the dark zone has
          to reach further right than on desktop, where the bento sits clear of the text. */}
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-multiply lg:hidden"
        style={{
          background:
            "linear-gradient(100deg, rgba(4,7,12,0.97) 0%, rgba(6,15,25,0.92) 40%, rgba(8,24,38,0.72) 62%, rgba(11,36,58,0.45) 82%, rgba(14,45,70,0.32) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden mix-blend-multiply lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 32%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.16) 75%, rgba(0,0,0,0) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 90% at 100% 8%, rgba(41,169,224,0.16) 0%, rgba(4,6,10,0) 60%)",
        }}
      />

      {/* Top/bottom edge fade so the collage blends into the header and next section */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#04060a]/70 via-transparent to-[#04060a]/45" />

      {/* Fine diagonal grain, matching the site's angular texture motif */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, #f5f3ec 0, #f5f3ec 1px, transparent 1px, transparent 64px)",
        }}
      />
    </div>
  );
}
