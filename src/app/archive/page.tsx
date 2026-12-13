import type { Metadata } from "next";
import Link from "next/link";
import { entriesByYear, entryPhotos, formatDate } from "@/lib/journal";
import { CoverImg } from "@/components/Img";

export const metadata: Metadata = { title: "Stories" };

export default function StoriesPage() {
  const years = entriesByYear();
  return (
    <div className="mx-auto max-w-[1800px] px-3 pt-36 sm:px-8 md:pt-44">
      <h1 className="display px-2 text-[clamp(3rem,9vw,7rem)] sm:px-0">Stories</h1>
      {years.map(({ year, entries }) => (
        <section key={year} className="mt-16 md:mt-24">
          <h2 className="label mb-6 border-t border-line px-2 pt-6 text-muted sm:px-0">{year}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {entries.map((e) => (
              <Link key={e.slug} href={`/entry/${e.slug}/`} className="reveal group relative block aspect-[4/3] overflow-hidden bg-soft">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
                  <CoverImg photo={e.cover} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/5 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                  <span className="label block text-white/70">
                    {formatDate(e.date)}
                    {e.place && <> · {e.place}</>}
                  </span>
                  <span className="display mt-2 block text-[clamp(2rem,3.5vw,3.2rem)]">{e.title}</span>
                  <span className="label mt-3 block text-white/60">{entryPhotos(e).length} photographs</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
