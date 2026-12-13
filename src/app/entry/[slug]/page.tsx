import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allEntries, formatDate, getEntry, neighbours, type Block } from "@/lib/journal";
import { Photo } from "@/components/Photo";

// Every entry page is built ahead of time; unknown entries show the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return allEntries().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/entry/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getEntry(slug);
  if (!e) return {};
  return {
    title: e.title,
    description: e.summary,
    openGraph: e.cover.src ? { images: [e.cover.src] } : undefined,
  };
}

function BlockView({ block, first }: { block: Block; first: boolean }) {
  if ("text" in block) {
    return <p className="mx-auto max-w-[38rem] text-[1.125rem] leading-[1.75]">{block.text}</p>;
  }
  if ("photo" in block) {
    const narrow = block.photo.shape === "portrait" || block.photo.shape === "square";
    return (
      <div className={narrow ? "mx-auto max-w-[42rem]" : ""}>
        <Photo photo={block.photo} priority={first} sizes={narrow ? "(min-width: 720px) 672px, 100vw" : undefined} />
      </div>
    );
  }
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      {block.photos.map((p, i) => (
        <Photo key={i} photo={p} sizes="(min-width: 640px) 50vw, 100vw" />
      ))}
    </div>
  );
}

export default async function EntryPage({ params }: PageProps<"/entry/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();
  const { newer, older } = neighbours(slug);
  const firstPhoto = entry.blocks.findIndex((b) => !("text" in b));

  return (
    <article className="wrap pt-10 md:pt-16">
      <header className="mx-auto max-w-[38rem] text-center">
        <p className="text-sm uppercase tracking-[0.08em] text-muted">
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          {entry.place && <> · {entry.place}</>}
        </p>
        <h1 className="serif mt-3 text-[clamp(2.4rem,7vw,4rem)]">{entry.title}</h1>
        <p className="mt-4 text-lg text-muted">{entry.summary}</p>
      </header>

      <div className="mx-auto mt-12 max-w-[1050px] space-y-10">
        {entry.blocks.map((b, i) => (
          <BlockView key={i} block={b} first={i === firstPhoto} />
        ))}
      </div>

      {(older || newer) && (
      <nav aria-label="More entries" className="mx-auto mt-20 grid max-w-[1050px] gap-6 border-t border-line pt-8 sm:grid-cols-2">
        <div>
          {older && (
            <Link href={`/entry/${older.slug}/`} className="group block">
              <span className="text-sm text-muted">← Previous</span>
              <span className="serif mt-1 block text-2xl group-hover:text-accent">{older.title}</span>
            </Link>
          )}
        </div>
        <div className="sm:text-right">
          {newer && (
            <Link href={`/entry/${newer.slug}/`} className="group block">
              <span className="text-sm text-muted">Next →</span>
              <span className="serif mt-1 block text-2xl group-hover:text-accent">{newer.title}</span>
            </Link>
          )}
        </div>
      </nav>
      )}
    </article>
  );
}
