import Link from "next/link";
import { site } from "@/site.config";
import { allEntries, entryPhotos, formatDate } from "@/lib/journal";
import { Cover } from "@/components/Cover";
import { CoverImg, Img } from "@/components/Img";

export default function Home() {
  const entries = allEntries();
  const [latest, ...rest] = entries;

  if (!latest) {
    return <p className="mx-auto max-w-xl px-5 pt-40 text-center text-muted">No stories yet. Add your first one in src/data/entries.ts.</p>;
  }

  // Recent frames from every story, newest first, each linking to its place in the story.
  const frames = entries
    .flatMap((e) => entryPhotos(e).map((p, i) => ({ photo: p, entry: e, n: i + 1 })))
    .slice(0, 18);

  return (
    <>
      <Cover entry={latest} as="h2" link kicker="Latest story" />

      <section className="mx-auto max-w-[44rem] px-5 pt-28 text-center md:pt-36">
        <h1 className="label text-muted">{site.name} · Photographs by {site.author}</h1>
        <p className="display mt-6 text-[clamp(1.8rem,1.3rem+2vw,3rem)] leading-[1.15]">{site.tagline}</p>
      </section>

      <section aria-labelledby="frames" className="mx-auto mt-24 max-w-[1800px] px-3 sm:px-8 md:mt-32">
        <h2 id="frames" className="label mb-8 px-2 text-muted sm:px-0">Recent frames</h2>
        <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
          {frames.map(({ photo, entry, n }) => (
            <Link
              key={`${entry.slug}-${n}`}
              href={`/entry/${entry.slug}/#p-${n}`}
              className="reveal group relative mb-3 block break-inside-avoid overflow-hidden"
            >
              <Img photo={photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 flex items-end bg-linear-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="label text-white">{entry.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {rest.length > 0 && (
        <section aria-labelledby="more" className="mx-auto mt-32 max-w-[1800px] px-3 sm:px-8">
          <h2 id="more" className="label mb-8 px-2 text-muted sm:px-0">More stories</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {rest.map((e) => (
              <Link key={e.slug} href={`/entry/${e.slug}/`} className="group relative block aspect-[4/3] overflow-hidden bg-soft">
                <CoverImg photo={e.cover} sizes="(min-width: 768px) 50vw, 100vw" />
                <span className="absolute inset-0 bg-linear-to-t from-black/75 via-black/5 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="label block text-white/70">{formatDate(e.date)}</span>
                  <span className="display mt-2 block text-[clamp(1.8rem,3vw,2.8rem)]">{e.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
