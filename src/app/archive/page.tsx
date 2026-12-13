import type { Metadata } from "next";
import Link from "next/link";
import { entriesByYear, formatDate, photoCount } from "@/lib/journal";
import { PhotoImage } from "@/components/Photo";

export const metadata: Metadata = { title: "Archive" };

export default function ArchivePage() {
  const years = entriesByYear();
  return (
    <div className="wrap max-w-[900px] pt-10 md:pt-14">
      <h1 className="serif text-[clamp(2.4rem,7vw,3.5rem)]">Archive</h1>
      {years.map(({ year, entries }) => (
        <section key={year} className="mt-12">
          <h2 className="border-b border-line pb-2 text-sm font-semibold uppercase tracking-[0.08em] text-muted">{year}</h2>
          <ul>
            {entries.map((e) => (
              <li key={e.slug} className="border-b border-line">
                <Link href={`/entry/${e.slug}/`} className="group flex items-center gap-4 py-4">
                  <div className="aspect-square w-16 shrink-0 overflow-hidden bg-soft sm:w-20">
                    <PhotoImage photo={e.cover} sizes="80px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="serif text-xl group-hover:text-accent sm:text-2xl">{e.title}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {e.place ? `${e.place} · ` : ""}
                      {photoCount(e)} {photoCount(e) === 1 ? "photo" : "photos"}
                    </p>
                  </div>
                  <time dateTime={e.date} className="shrink-0 text-sm text-muted">
                    {formatDate(e.date, "short")}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
