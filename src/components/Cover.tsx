import Link from "next/link";
import { formatDate, type Entry } from "@/lib/journal";
import { CoverImg } from "@/components/Img";

// A full-screen cover photo with the story's title over it.
export function Cover({ entry, as = "h1", link = false, kicker }: { entry: Entry; as?: "h1" | "h2"; link?: boolean; kicker?: string }) {
  const Title = as;
  const inner = (
    <>
      <CoverImg photo={entry.cover} sizes="100vw" priority />
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/15 to-black/30" />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1800px] px-5 pb-12 sm:px-8 md:pb-16">
        {kicker && <p className="label mb-5 text-white/70">{kicker}</p>}
        <p className="label text-white/75">
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          {entry.place && <> · {entry.place}</>}
        </p>
        <Title className="display mt-3 max-w-[14ch] text-[clamp(3rem,10vw,9rem)] text-white">{entry.title}</Title>
        {link && (
          <span className="label mt-6 inline-flex items-center gap-3 text-white">
            View the story <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        )}
      </div>
      {!link && (
        <div className="label absolute bottom-6 right-5 hidden items-center gap-3 text-white/60 sm:right-8 md:flex" aria-hidden="true">
          Scroll <span className="h-px w-10 bg-white/50" />
        </div>
      )}
    </>
  );
  const box = "group relative block h-[100svh] min-h-[540px] w-full overflow-hidden bg-black";
  return link ? (
    <Link href={`/entry/${entry.slug}/`} className={box}>
      {inner}
    </Link>
  ) : (
    <section className={box}>{inner}</section>
  );
}
