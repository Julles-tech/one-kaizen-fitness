"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ProgressPhoto } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/use-media-query";

const filters: (ProgressPhoto["category"] | "All")[] = ["All", "Placements", "Transformations"];

function ProgressModal({
  photo,
  onClose,
}: {
  photo: ProgressPhoto | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const open = photo !== null;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-md border border-line bg-surface shadow-2xl"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="focus-ring absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-void/80 text-bone backdrop-blur-sm transition-colors hover:text-electric"
            >
              <X size={18} />
            </button>
            <div className="relative w-full shrink-0 overflow-y-auto">
              <Image
                src={photo.image}
                alt={photo.title}
                width={photo.width}
                height={photo.height}
                className="h-auto max-h-[60vh] w-full object-contain bg-void"
                sizes="(max-width: 640px) 100vw, 42rem"
              />
              <div className="p-6">
                <h3 className="font-display text-xl uppercase tracking-wide text-ink">{photo.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{photo.description}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function ProgressWall({ photos }: { photos: ProgressPhoto[] }) {
  const [active, setActive] = useState<ProgressPhoto | null>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const filtered = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "focus-ring rounded-xs border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
              filter === f
                ? "border-electric bg-electric text-[#06090b]"
                : "border-line text-ink-soft hover:border-electric hover:text-electric"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {filtered.map((photo) => (
            <motion.button
              key={photo.image}
              type="button"
              layout={!reduced}
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActive(photo)}
              aria-label={`View ${photo.title}`}
              className="focus-ring group block w-full overflow-hidden rounded-md border border-line bg-void-soft"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-electric-bright">
                    View story
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-bone">{photo.title}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <ProgressModal photo={active} onClose={() => setActive(null)} />
    </>
  );
}
