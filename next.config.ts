import type { NextConfig } from "next";

// The shop builds as a static export: plain HTML, CSS and JavaScript in `out/`.
// That lets it run free on Netlify (or Cloudflare Pages, or GitHub Pages) with no server.
// Cache Components and Partial Prefetching are switched off because they
// don't support static export yet (see the Next.js docs, "Static Exports").
//
// Later, to add card payments with a server route (for example Stripe Checkout),
// remove `output`, `trailingSlash` and `images` below and see README.md.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
