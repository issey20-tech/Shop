import Image from "next/image";
import Link from "next/link";
import { Postmark } from "@/components/Postmark";
import { editionUrl, island, mountain } from "@/lib/editions";
import { allEntries, entryPhotos, formatDate, photoInfo, type Entry } from "@/lib/journal";
import { site } from "@/site.config";
import "@fontsource-variable/fraunces/full-italic.css";
import "./covers.css";

function JournalMark() {
  return (
    <svg className="journal-mark" viewBox="0 0 66 48" fill="none" aria-hidden="true">
      <circle cx="44" cy="13" r="8" fill="#cb5936"/>
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 30 23 7l18 21 10-9 12 12M16 15l5 4 4-6 5 5M32 31l5-6"/>
        <path d="M3 35q8-5 15 0t15 0 15 0 15 0M11 42q4-3 9 0t13 0 13 0 9 0"/>
      </g>
    </svg>
  );
}

function StoryCover({entry, number}: {entry: Entry; number: number}) {
  const nepal = entry.slug === mountain;
  const islands = entry.slug === island;
  const cover = islands
    ? entryPhotos(entry).find(photo => photo.src === "/photos/zoo-macaws.jpg") ?? entry.cover
    : entry.cover;
  const title = nepal ? <>Island <i>to the</i> <em>Mountains</em></>
    : islands ? <>Maldives <em><i>to</i> Sri Lanka</em></> : entry.title;

  return (
    <article className={`story-cover ${nepal ? "himalaya" : "islands"}`} aria-labelledby={entry.slug}>
      <Image src={cover.src} alt={cover.alt} fill preload decoding="sync"
        sizes="(orientation: portrait) max(100vw, 72vh), max(50vw, 140vh)"
        placeholder="blur" blurDataURL={photoInfo(cover.src).blur} />
      <p className="folio">
        <span>{String(number).padStart(2,"0")}</span>
        {nepal ? "Nepal" : islands ? "Indian Ocean" : entry.place}
      </p>
      <p className="cover-meta">{formatDate(entry.date, "short")}<i aria-hidden="true"/>{entryPhotos(entry).length} photographs</p>
      <h2 id={entry.slug}>{title}</h2>
      <div className="editions">
        {(["en", "dv"] as const).map(lang => {
          const href = editionUrl(entry.slug, lang);
          if (!href) return null;
          const dv = lang === "dv";
          // Tapping the image itself opens the story in its original language.
          const primary = href === `/entry/${entry.slug}/`;
          return <Link key={lang} href={href} hrefLang={lang} lang={lang} dir={dv ? "rtl" : "ltr"}
            className={primary ? "primary-edition" : "alternate-edition"}
            aria-labelledby={`${entry.slug} ${entry.slug}-${lang}`}>
            <span id={`${entry.slug}-${lang}`}>{dv ? "ދިވެހި" : "English"}</span>
            <svg width="19" height="14" viewBox="0 0 22 16" fill="none" aria-hidden="true">
              <path d="M1 8H20M13 1l7 7-7 7" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </Link>;
        })}
      </div>
      {(nepal || islands) && <Postmark mountain={nepal}/>}
    </article>
  );
}

export default function Home() {
  return (
    <div className="journal">
      <header className="masthead">
        <h1><JournalMark/>{site.name}</h1>
        <p>Photographs by <em>{site.author}</em></p>
      </header>
      <section className="cover-pair" aria-label="Photo stories">
        {allEntries().map((entry, i) => <StoryCover key={entry.slug} entry={entry} number={i+1}/>)}
      </section>
    </div>
  );
}
