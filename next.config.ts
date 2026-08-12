import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This project maintains its own CLAUDE.md; don't let `next dev`/`next build`
  // overwrite it with framework-generated agent notes.
  agentRules: false,
};

export default nextConfig;
