import fs from "node:fs";
import path from "node:path";
import { entries, type Block, type Entry, type Photo } from "@/data/entries";

// Newest first.
const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

export function allEntries(): Entry[] {
  return sorted;
}

export function getEntry(slug: string): Entry | undefined {
  return sorted.find((e) => e.slug === slug);
}

// The entries either side of this one: `newer` and `older`.
export function neighbours(slug: string): { newer?: Entry; older?: Entry } {
  const i = sorted.findIndex((e) => e.slug === slug);
  return { newer: i > 0 ? sorted[i - 1] : undefined, older: i >= 0 ? sorted[i + 1] : undefined };
}

export function entriesByYear(): { year: string; entries: Entry[] }[] {
  const years = new Map<string, Entry[]>();
  for (const e of sorted) {
    const y = e.date.slice(0, 4);
    years.set(y, [...(years.get(y) ?? []), e]);
  }
  return [...years].map(([year, list]) => ({ year, entries: list }));
}

// Every photo in an entry, in the order they appear.
export function entryPhotos(entry: Entry): Photo[] {
  return entry.blocks.flatMap((b) => ("photo" in b ? [b.photo] : "photos" in b ? b.photos : []));
}

// Dates are written as "YYYY-MM-DD", or "YYYY-MM" for just a month, and read in UTC so they never shift a day.
export function formatDate(date: string, style: "long" | "short" = "long"): string {
  if (date.length === 7) {
    return new Intl.DateTimeFormat("en-AU", {
      month: style === "long" ? "long" : "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${date}-01T00:00:00Z`));
  }
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: style === "long" ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

// Size and blurred preview of each photo, written by scripts/photos.mjs before every build.
export type PhotoInfo = { width: number; height: number; blur: string };
let infoCache: Record<string, PhotoInfo> | undefined;

export function photoInfo(src: string): PhotoInfo {
  infoCache ??= JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/photo-info.json"), "utf8"));
  const info = infoCache![src];
  if (!info) {
    throw new Error(`Photo not found: ${src}. Put the file in the photos/ folder and check the name matches exactly.`);
  }
  return info;
}

export type { Block, Entry, Photo };
