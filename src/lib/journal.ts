import { entries, type Block, type Entry, type Photo, type Shape } from "@/data/entries";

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

export function photoCount(entry: Entry): number {
  return entry.blocks.reduce((n, b) => n + ("photo" in b ? 1 : "photos" in b ? b.photos.length : 0), 0);
}

// Dates are written as "YYYY-MM-DD", or "YYYY-MM" for just a month, and read in UTC so they never shift a day.
export function formatDate(date: string, style: "long" | "short" = "long"): string {
  const monthOnly = date.length === 7;
  if (monthOnly) {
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

export const shapeSize: Record<Shape, { width: number; height: number }> = {
  landscape: { width: 1500, height: 1000 },
  portrait: { width: 1200, height: 1500 },
  square: { width: 1200, height: 1200 },
};

export type { Block, Entry, Photo, Shape };
