"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "@/lib/use-media-query";

const KaizenScene = dynamic(() => import("./kaizen-scene").then((m) => m.KaizenScene), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="relative h-56 w-56">
        <div className="absolute inset-0 rounded-full border border-electric/30" />
        <div className="absolute inset-6 rounded-full border border-electric/20" />
        <div className="absolute inset-12 animate-pulse rounded-full bg-electric/10" />
      </div>
    </div>
  );
}

function StaticKaizenMark() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rotate-6 rounded-full border-2 border-electric/40" />
        <div className="absolute inset-8 -rotate-3 rounded-full border border-ember/40" />
        <div className="absolute inset-16 flex items-center justify-center rounded-full bg-gradient-to-br from-electric/20 to-transparent">
          <div className="h-24 w-24 rotate-45 rounded-md border-2 border-electric-bright/60" />
        </div>
      </div>
    </div>
  );
}

export function HeroScene() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (reduced) return <StaticKaizenMark />;
  return <KaizenScene />;
}
