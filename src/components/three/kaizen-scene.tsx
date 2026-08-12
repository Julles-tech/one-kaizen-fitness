"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { KaizenObject } from "./kaizen-object";
import { useMediaQuery } from "@/lib/use-media-query";

export function KaizenScene() {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="!touch-none"
    >
      <Suspense fallback={null}>
        <KaizenObject reduced={reduced} />
      </Suspense>
    </Canvas>
  );
}
