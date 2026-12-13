import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allEntries, entryPhotos, getEntry, photoInfo } from "@/lib/journal";
import { PhotoEssay } from "@/components/PhotoEssay";
import { dhivehiTrip } from "@/data/dhivehi";
import { annapurnaDhivehi } from "@/data/annapurna-dv";

// The original addresses remain the default language of each story.
const mountain = "annapurna-base-camp";
const island = dhivehiTrip.slug;
const alternate = { [mountain]: mountain + "-dv", [island]: island + "-en" };
const url = (slug: string) => `/entry/${slug}/`;

function edition(slug: string) {
  const base = Object.keys(alternate).find(key => alternate[key] === slug) ?? slug;
  const original = getEntry(base);
  if (!original) notFound();
  const dv = slug === island || slug === alternate[mountain];
  const entry = dv ? (base === island ? dhivehiTrip : annapurnaDhivehi(original)) : original;
  const other = slug === base ? alternate[base] : base;
  return { entry, dv, other: other ? url(other) : undefined };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return allEntries().flatMap(({slug}) =>
    alternate[slug] ? [{slug}, {slug: alternate[slug]}] : [{slug}]
  );
}

export async function generateMetadata({ params }: PageProps<"/entry/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { entry, dv, other } = edition(slug);
  const cover = entry.slug === island ? "/photos/zoo-macaws.jpg" : entry.cover.src;
  const file = cover.replace(/^\/photos\//, "").replace(/\.[a-z0-9]+$/i, "");
  return {
    metadataBase: new URL("https://photo-journal-omega.vercel.app"),
    title: entry.title,
    description: entry.summary,
    alternates: {
      canonical: url(slug),
      languages: other ? { en: dv ? other : url(slug), dv: dv ? url(slug) : other } : undefined,
    },
    openGraph: { title: entry.title, description: entry.summary, images: [`/_photos/${file}-1600.jpg`] },
  };
}

export default async function EntryPage({ params }: PageProps<"/entry/[slug]">) {
  const { slug } = await params;
  const { entry, dv, other } = edition(slug);
  const viewer = entryPhotos(entry).map(p => ({ ...photoInfo(p.src), ...p }));
  return <PhotoEssay entry={entry} viewer={viewer} dv={dv} other={other} />;
}
