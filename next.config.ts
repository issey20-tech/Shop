import type { NextConfig } from "next";

// The journal builds as a static export: plain HTML, CSS and JavaScript in `out/`.
// That lets it run free on Netlify (or Cloudflare Pages, or GitHub Pages) with no server.
// Cache Components and Partial Prefetching are switched off because they
// don't support static export yet (see the Next.js docs, "Static Exports").
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Photos are resized ahead of time by scripts/photos.mjs; the loader picks the right size.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1080, 1600, 2400],
    imageSizes: [320],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
