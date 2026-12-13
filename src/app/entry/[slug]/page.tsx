import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allEntries, entryPhotos, getEntry, neighbours, photoInfo, type Block, type Photo } from "@/lib/journal";
import { Cover } from "@/components/Cover";
import { Img, ratio } from "@/components/Img";
import { Lightbox, ViewButton, type ViewerPhoto } from "@/components/Lightbox";

// Every entry page is built ahead of time; unknown entries show the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return allEntries().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/entry/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getEntry(slug);
  if (!e) return {};
  const file = e.cover.src.replace(/^\/photos\//, "").replace(/\.[a-z0-9]+$/i, "");
  return {
    title: e.title,
    description: e.summary,
    openGraph: { title: e.title, description: e.summary, images: [`/_photos/${file}-1600.jpg`] },
  };
}

function Figure({ photo, n, sizes }: { photo: Photo; n: number; sizes: string }) {
  return (
    <figure id={`p-${n + 1}`} className="reveal scroll-mt-6">
      <ViewButton index={n} label={photo.alt}>
        <Img photo={photo} sizes={sizes} />
      </ViewButton>
      <figcaption className="mt-3 flex gap-4 px-5 text-[13px] leading-snug text-muted sm:px-0">
        <span className="tabular-nums text-ink/50">{String(n + 1).padStart(2, "0")}</span>
        {photo.caption && <span>{photo.caption}</span>}
      </figcaption>
    </figure>
  );
}

function BlockView({ block, start }: { block: Block; start: number }) {
  if ("text" in block) {
    return <p className="prose-serif mx-auto max-w-[34rem] px-5">{block.text}</p>;
  }
  // Every photo fits within the height of the screen, so it can be seen whole.
  // Wide photos run nearly edge to edge; tall ones stay narrower.
  const fit = (r: number) => ({ maxWidth: `min(1700px, calc(88svh * ${r.toFixed(4)} + 4rem))` });
  if ("photo" in block) {
    return (
      <div className="mx-auto sm:px-8" style={fit(ratio(block.photo))}>
        <Figure photo={block.photo} n={start} sizes="(min-width: 1700px) 1640px, 100vw" />
      </div>
    );
  }
  // Two photos side by side, sized so their heights match.
  const both = ratio(block.photos[0]) + ratio(block.photos[1]);
  return (
    <div className="mx-auto grid gap-10 sm:px-8 md:flex md:gap-3" style={fit(both)}>
      {block.photos.map((p, i) => (
        <div key={p.src} style={{ flex: `${ratio(p).toFixed(4)} 1 0%` }} className="min-w-0">
          <Figure photo={p} n={start + i} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      ))}
    </div>
  );
}

export default async function EntryPage({ params }: PageProps<"/entry/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();
  const { newer, older } = neighbours(slug);
  const next = older ?? newer;

  const photos = entryPhotos(entry);
  const viewer: ViewerPhoto[] = photos.map((p) => ({ ...photoInfo(p.src), src: p.src, alt: p.alt, caption: p.caption }));

  // Number the photos in order so each one opens at the right place in the viewer.
  const counts: number[] = entry.blocks.map((b) => ("photo" in b ? 1 : "photos" in b ? 2 : 0));
  const starts = counts.map((_, i) => counts.slice(0, i).reduce((a, c) => a + c, 0));

  return (
    <Lightbox photos={viewer}>
      <article>
        <Cover entry={entry} />

        <p className="display mx-auto max-w-[40rem] px-5 pt-24 text-center text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] leading-[1.25] md:pt-32">
          {entry.summary}
        </p>
        <p className="label mt-8 text-center text-muted">{photos.length} photographs</p>

        <div className="mt-24 space-y-20 md:mt-32 md:space-y-32">
          {entry.blocks.map((b, i) => (
            <BlockView key={i} block={b} start={starts[i]} />
          ))}
        </div>
      </article>

      <nav aria-label="More stories" className="mt-32 md:mt-44">
        {next ? (
          <Cover entry={next} as="h2" link kicker={next === older ? "Previous story" : "Next story"} />
        ) : (
          <div className="mx-auto max-w-[1800px] border-t border-line px-5 pt-16 text-center sm:px-8">
            <p className="label text-muted">The end</p>
            <Link href="/" className="display mt-4 inline-block text-4xl hover:text-accent">
              Back to the journal
            </Link>
          </div>
        )}
      </nav>
    </Lightbox>
  );
}
