"use client";

// Points each photo at the right web-sized copy made by scripts/photos.mjs.
// Widths must match WIDTHS there and deviceSizes in next.config.ts.
const WIDTHS = [640, 1080, 1600, 2400];

export default function photoLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/photos/")) return src;
  const base = src.slice("/photos/".length).replace(/\.[a-z0-9]+$/i, "");
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/_photos/${base}-${w}.jpg`;
}
