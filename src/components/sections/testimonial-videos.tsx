"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoTestimonial } from "@/content/testimonials";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { VideoModal } from "@/components/ui/video-modal";

function VideoTile({ video, onPlay }: { video: VideoTestimonial; onPlay: () => void }) {
  return (
    <div className="group relative aspect-[9/16] max-h-[440px] overflow-hidden rounded-md border border-line bg-void-soft">
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(135deg,var(--color-surface)_0,var(--color-surface)_10px,var(--color-void-soft)_10px,var(--color-void-soft)_20px)] p-6 text-center">
        <button
          type="button"
          onClick={onPlay}
          aria-label="Play member video testimonial"
          className="focus-ring flex h-14 w-14 items-center justify-center rounded-full border-2 border-electric text-electric transition-transform hover:scale-105 hover:bg-electric hover:text-[#06090b]"
        >
          <Play size={20} className="ml-0.5 fill-current" />
        </button>
        <span className="font-mono text-[10px] uppercase tracking-widest text-steel">
          Watch on Facebook
        </span>
        <p className="font-display text-lg uppercase tracking-wide text-ink">{video.label}</p>
      </div>
    </div>
  );
}

export function TestimonialVideos({ videos }: { videos: VideoTestimonial[] }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <>
      <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <RevealItem key={video.videoUrl}>
            <VideoTile video={video} onPlay={() => setActiveVideo(video.videoUrl)} />
          </RevealItem>
        ))}
      </RevealGroup>

      <VideoModal videoUrl={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
