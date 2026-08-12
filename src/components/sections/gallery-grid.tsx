"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems, type GalleryItem } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/use-media-query";

const categories: (GalleryItem["category"] | "All")[] = ["All", "Facility", "Equipment", "Community"];

function Tile({ item }: { item: GalleryItem }) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-void-soft">
      {item.image ? (
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,var(--color-surface)_0,var(--color-surface)_10px,var(--color-void-soft)_10px,var(--color-void-soft)_20px)]">
          <ImageIcon size={22} className="text-steel" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-steel">
            Photo coming soon
          </span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-electric-bright">
          {item.category}
        </span>
        <p className="mt-0.5 text-sm font-medium text-bone">{item.title}</p>
      </div>
    </div>
  );
}

export function GalleryGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const filtered = active === "All" ? galleryItems : galleryItems.filter((i) => i.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "focus-ring rounded-xs border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
              active === cat
                ? "border-electric bg-electric text-[#06090b]"
                : "border-line text-ink-soft hover:border-electric hover:text-electric"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {filtered.map((item) => (
            <motion.div
              key={item.title}
              layout={!reduced}
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Tile item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
