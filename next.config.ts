import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static output — deployable to GitHub Pages, Netlify, Vercel,
  // Cloudflare Pages, or any static host.
  output: "export",

  // Required for next/image under static export (no image optimization server).
  images: {
    unoptimized: true,
  },

  // Emit folder/index.html for clean URLs on path-based static hosts.
  trailingSlash: true,

  // Lint runs via `npm run lint` and CI rather than blocking the production
  // build. TypeScript type-checking still runs during the build.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
