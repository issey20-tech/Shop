import Link from "next/link";
import { formatDate, type Entry } from "@/lib/journal";
import { PhotoImage } from "@/components/Photo";

// An entry on the home page: cover photo, date, title and place.
export function EntryCard({ entry, large = false }: { entry: Entry; large?: boolean }) {
  return (
    <article className="group">
      <Link href={`/entry/${entry.slug}/`} className="block">
        <div className={`overflow-hidden bg-soft ${large ? "aspect-[3/2] md:aspect-[2/1]" : "aspect-[3/2]"}`}>
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
            <PhotoImage
              photo={entry.cover}
              sizes={large ? "(min-width: 1200px) 1150px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              priority={large}
            />
          </div>
        </div>
        <p className="mt-4 text-sm uppercase tracking-[0.08em] text-muted">
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          {entry.place && <> · {entry.place}</>}
        </p>
        <h2 className={`serif mt-1 group-hover:text-accent ${large ? "text-[clamp(2rem,5vw,3.25rem)]" : "text-[1.75rem]"}`}>
          {entry.title}
        </h2>
        <p className={`mt-2 text-muted ${large ? "max-w-2xl text-lg" : ""}`}>{entry.summary}</p>
      </Link>
    </article>
  );
}
