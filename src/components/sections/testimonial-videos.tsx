"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { VideoTestimonial } from "@/content/testimonials";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { VideoModal } from "@/components/ui/video-modal";

function VideoTile({ video, onPlay }: { video: VideoTestimonial; onPlay: () => void }) {
  if (!video.thumbnail) {
    return (
      <div className="group relative aspect-[360/582] max-h-[440px] overflow-hidden rounded-md border border-line bg-void-soft">
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(135deg,var(--color-surface)_0,var(--color-surface)_10px,var(--color-void-soft)_10px,var(--color-void-soft)_20px)] p-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-electric text-electric">
            <Play size={20} className="ml-0.5 fill-current" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-steel">
            Video coming soon
          </span>
          <p className="font-display text-lg uppercase tracking-wide text-ink">{video.label}</p>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label="Play member video testimonial"
      className="focus-ring group relative aspect-[360/582] max-h-[440px] w-full overflow-hidden rounded-md border border-line bg-void-soft"
    >
      <Image
        src={video.thumbnail}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void/90 to-transparent p-4 text-left">
        <span className="font-mono text-[10px] uppercase tracking-widest text-electric-bright">
          Watch on Facebook
        </span>
        <p className="mt-0.5 text-sm font-medium text-bone">{video.label}</p>
      </div>
    </button>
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
