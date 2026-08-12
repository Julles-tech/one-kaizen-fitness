"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { VideoModal } from "@/components/ui/video-modal";

function VideoTile({ testimonial, onPlay }: { testimonial: Testimonial; onPlay: () => void }) {
  const hasVideo = Boolean(testimonial.videoUrl);

  return (
    <div className="group relative aspect-[9/16] max-h-[440px] overflow-hidden rounded-md border border-line bg-void-soft">
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(135deg,var(--color-surface)_0,var(--color-surface)_10px,var(--color-void-soft)_10px,var(--color-void-soft)_20px)] p-6 text-center">
        {hasVideo ? (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video testimonial from ${testimonial.name}`}
            className="focus-ring flex h-14 w-14 items-center justify-center rounded-full border-2 border-electric text-electric transition-transform hover:scale-105 hover:bg-electric hover:text-[#06090b]"
          >
            <Play size={20} className="ml-0.5 fill-current" />
          </button>
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-electric text-electric">
            <Play size={20} className="ml-0.5 fill-current" />
          </div>
        )}
        <span className="font-mono text-[10px] uppercase tracking-widest text-steel">
          {hasVideo ? "Watch on Facebook" : "Video coming soon"}
        </span>
        <p className="font-display text-lg uppercase tracking-wide text-ink">{testimonial.name}</p>
        <p className="text-xs text-ink-soft">{testimonial.program}</p>
      </div>
    </div>
  );
}

export function TestimonialVideos({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <>
      <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <RevealItem key={`video-${t.name}`}>
            <VideoTile
              testimonial={t}
              onPlay={() => t.videoUrl && setActiveVideo(t.videoUrl)}
            />
          </RevealItem>
        ))}
      </RevealGroup>

      <VideoModal videoUrl={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
