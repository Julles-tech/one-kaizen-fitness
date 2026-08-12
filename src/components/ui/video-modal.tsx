"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Facebook's video plugin embeds public Reels and Videos via a plain
 * iframe — no app id or SDK required. `href` must be a public Reel/video
 * permalink (e.g. facebook.com/reel/XXXX or facebook.com/<page>/videos/XXXX);
 * private or restricted videos fall back to a "watch on Facebook" prompt
 * inside the frame, which is a Facebook-side limitation we can't bypass.
 */
// Reels are natively 9:16. Passing explicit width/height (not just width)
// tells Facebook's plugin to render the player at exactly that box instead
// of guessing a 16:9-ish height and padding the rest with blank space.
const EMBED_WIDTH = 360;
const EMBED_HEIGHT = 640;

function buildFacebookEmbedSrc(videoUrl: string) {
  const params = new URLSearchParams({
    href: videoUrl,
    show_text: "false",
    autoplay: "true",
    width: String(EMBED_WIDTH),
    height: String(EMBED_HEIGHT),
  });
  return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
}

export function VideoModal({
  videoUrl,
  onClose,
}: {
  videoUrl: string | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const open = videoUrl !== null;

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
      {open && videoUrl && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Video testimonial"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-md border border-line bg-void shadow-2xl"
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
              aria-label="Close video"
              className="focus-ring absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-void/80 text-ink backdrop-blur-sm transition-colors hover:text-electric"
            >
              <X size={18} />
            </button>
            <iframe
              src={buildFacebookEmbedSrc(videoUrl)}
              className="h-full w-full"
              style={{ border: "none", overflow: "hidden" }}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              title="Facebook video testimonial"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
