"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Lightbox, ViewButton, type ViewerPhoto } from "./Lightbox";
import { site } from "@/site.config";
import type { Photo } from "@/data/entries";

type Frame = ViewerPhoto & { dv?: Photo };
type Story = {
  slug: string;
  title: string;
  titleDv?: string;
  date: string;
  dateDv: string;
  photos: Frame[];
};

// These are individual frames from the stories, with crops chosen for each cover.
const features = [
  { id: "abc-sunrise", title: ["First light on", "Annapurna"], place: "Nepal",
    dv: ["އަންނަޕޫރުނާގައި", "އިރުއަރަނީ"], placeDv: "ނޭޕާލް", focus: "50% 54%" },
  { id: "zoo-macaws", title: ["The birds of", "Dehiwala"], place: "Sri Lanka",
    dv: ["ދެހިވަލާގެ", "ދޫނިތައް"], placeDv: "ސްރީލަންކާ", focus: "66% 34%" },
  { id: "abc-machapuchare", title: ["Into the", "Sanctuary"], place: "Nepal",
    dv: ["އަންނަޕޫރުނާ", "ބޭސް ކޭމްޕަށް"], placeDv: "ނޭޕާލް", focus: "40% 47%" },
  { id: "lk-tuk-tuk", title: ["Through", "Colombo"], place: "Sri Lanka",
    dv: ["ޓުކްޓުކުން", "ކޮޅުނބުގައި"], placeDv: "ސްރީލަންކާ", focus: "50% 50%" },
];

const number = (n: number) => String(n).padStart(2, "0");
const href = (s: Story, dv: boolean) => `/entry/${s.slug}${s.titleDv && !dv ? "-en" : ""}/`;

function Arrow({ long = false }: { long?: boolean }) {
  return <svg viewBox={long ? "0 0 42 20" : "18 0 24 20"} width={long ? 42 : 24} height="20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d={long ? "M1 10H39" : "M20 10H39"} /><path d="m32 3 7 7-7 7" />
  </svg>;
}

function Brand() {
  return <a className="journal-brand" href="#home" lang="en" dir="ltr">
    <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <circle cx="44" cy="10" r="5" fill="currentColor" stroke="none" />
      <path d="m2 33 16-19 4 4L32 5l12 17 5-5 13 16M9 33l9-11 2 2 12-15m-9 20 9-14 13 18M16 33l6-8m12-4 3 5m2 1 4-4m2 5 4-6 8 11M5 36h54" />
    </svg>
    {site.name}
  </a>;
}

export function JournalHome({ stories }: { stories: Story[] }) {
  const [index, setIndex] = useState(0);
  const [dv, setDv] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("");
  const [showAll, setShowAll] = useState(false);
  const touch = useRef<{x: number; y: number} | null>(null);
  const hero = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const slides = features.flatMap((item) => {
    const src = `/photos/${item.id}.jpg`;
    const story = stories.find((s) => s.photos.some((p) => p.src === src));
    const frame = story?.photos.find((p) => p.src === src);
    return story && frame ? [{...item, story, frame}] : [];
  });
  const count = slides.length;
  const current = slides[index];
  const title = dv ? current?.dv : current?.title;
  const direction = dv ? "rtl" : "ltr";
  const navigation = [
    ["#stories", dv ? "ދަތުރުތައް" : "Stories"],
    ["#photographs", dv ? "ފޮޓޯތައް" : "Photographs"],
    ["/about/", dv ? "އަހަރެން" : "About"],
  ];
  function advance(n: number) {
    setIndex((v) => (v + n + count) % count);
  }

  useEffect(() => {
    function press(event: KeyboardEvent) {
      if (event.key === "Escape" && menu) {
        setMenu(false);
        menuButton.current?.focus();
      }
      if (menu || event.metaKey || event.altKey || event.ctrlKey || !hero.current ||
          hero.current.getBoundingClientRect().bottom < innerHeight / 2 ||
          document.querySelector('[role="dialog"]')) return;
      const d = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (d) setIndex((v) => (v + d + count) % count);
    }
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [count, menu]);

  // In the unfiltered gallery alternate trips so both appear on the first screen.
  const gallery = stories.filter((s) => !filter || s.slug === filter)
    .flatMap((s) => s.photos.map((photo, i) => ({photo, i})))
    .sort((a, b) => a.i - b.i)
    .map(({photo}) => dv && photo.dv ? {...photo, ...photo.dv} : photo);
  const photos = dv ? "ފޮޓޯތައް" : "Photographs";
  if (!current) return <Link href="/archive/">View stories</Link>;

  return (
    <div className="field-home" id="home" lang={dv ? "dv" : "en"}>
      <section className="feature" ref={hero} aria-label={dv ? "ހޮވިފައިވާ ފޮޓޯތައް" : "Featured photographs"}
        onTouchStart={e => {touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };}}
        onTouchEnd={e => {
          if (!touch.current || menu) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > Math.max(48, Math.abs(dy)*1.5)) advance(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
        {slides.map(({id, frame, focus}, i) => (
          <div key={id} className={index === i ? "scene visible-frame" : "scene"} aria-hidden={i !== index}>
            <Image src={frame.src} alt={(dv && frame.dv?.alt) || frame.alt} fill preload={i === 0}
              sizes="100vw" placeholder="blur" blurDataURL={frame.blur}
              style={{objectFit:"cover", objectPosition:focus}} />
          </div>
        ))}
        <div className="veil" />
        <header className={menu ? "journal-mast open" : "journal-mast"}>
          <Brand />
          <nav id="home-nav" aria-label="Main" dir={direction}>
            {navigation.map(([url, label]) => <Link key={url} href={url} onClick={() => setMenu(false)}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <div className="languages">
              <button lang="en" aria-label="English" aria-pressed={!dv} onClick={() => setDv(false)}>EN</button>
              <span aria-hidden="true" />
              <button lang="dv" aria-label="ދިވެހި" aria-pressed={dv} onClick={() => setDv(true)}>ދިވެހި</button>
            </div>
            <button className="menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} ref={menuButton}
              aria-controls="home-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /></button>
          </div>
        </header>
        <div className="feature-body" aria-live="polite" aria-atomic="true">
          <div key={current.id} className="feature-title" dir={direction}>
            <div className="locator">
              <i />{dv ? current.placeDv : current.place}<b />{dv ? current.story.dateDv : current.story.date}
            </div>
            <h1>{title[0]} <em>{title[1]}</em></h1>
            <Link className="read-link" href={href(current.story, dv)}>
              {dv ? "ދަތުރުގެ ވާހަކަ" : "View story"} <Arrow long />
            </Link>
          </div>
        </div>
        <div className="feature-controls">
          <div className="stepper" lang="en">
            <button onClick={() => advance(-1)} aria-label="Previous photograph"><Arrow /></button>
            <button onClick={() => advance(1)} aria-label="Next photograph"><Arrow /></button>
            <div className="position">{number(index+1)}
              <span><i style={{width:`${100/count}%`,transform:`translateX(${index*100}%)`}} /></span>
              <small>{number(count)}</small>
            </div>
          </div>
          <a className="scroll-cue" href="#stories" aria-label="Scroll to stories"><Arrow /></a>
          <div className="thumbnails">
            {slides.map((s, i) => <button key={s.id} onClick={() => setIndex(i)}
              aria-pressed={i===index} aria-label={(dv ? s.dv : s.title).join(" ")}>
              <Image src={s.frame.src} sizes="110px" alt="" fill style={{objectFit:"cover",objectPosition:s.focus}} />
            </button>)}
          </div>
        </div>
      </section>

      <section id="stories" className="story-index" dir={direction}>
        <div className="index-heading">
          <h2>{dv ? "ދަތުރުތައް" : "Stories"}</h2>
          <Link href="/archive/">{dv ? "އާކައިވް" : "Story archive"} <Arrow /></Link>
        </div>
        <div className="story-pair">
          {stories.map((story) => {
            const image = story.photos.find(p=>p.src.endsWith(story.titleDv ? "zoo-elephant.jpg" : "abc-stone-walls.jpg")) || story.photos[0];
            if (!image) return null;
            return <Link key={story.slug} href={href(story, dv)}>
              <div className="story-print">
                <Image src={image.src} alt={(dv && image.dv?.alt) || image.alt} fill sizes="(max-width: 700px) 96vw, 45vw" style={{objectFit:"cover"}} />
              </div>
              <div className="story-info">{dv ? story.dateDv : story.date}<b/>{story.photos.length} {dv ? "ފޮޓޯ" : "photographs"}</div>
              <div className="story-name"><h3 lang={dv && story.titleDv ? "dv" : "en"}>{dv && story.titleDv || story.title}</h3><Arrow long /></div>
            </Link>;
          })}
        </div>
      </section>

      <section id="photographs" className="contact-sheet">
        <div className="index-heading" dir={direction}>
          <h2>{photos}</h2>
          <div className="filter-list">
            {[{slug:"",title:"All",titleDv:"ހުރިހާ"},...stories].map(s =>
              <button key={s.slug} aria-pressed={filter===s.slug} onClick={() => {setFilter(s.slug);setShowAll(false);}}
                lang={dv && s.titleDv ? "dv" : "en"}>{dv && s.titleDv || s.title}</button>)}
          </div>
        </div>
        <Lightbox dv={dv} photos={gallery}>
          <div className="contact-grid">
            {gallery.slice(0, showAll ? gallery.length : 9).map((photo,i) =>
              <ViewButton key={photo.src} label={photo.alt} dv={dv} index={i}>
                <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="(max-width: 700px) 48vw, 32vw" placeholder="blur" blurDataURL={photo.blur} />
              </ViewButton>)}
          </div>
        </Lightbox>
        {!showAll && gallery.length>9 && <button className="all-photos" onClick={()=>setShowAll(true)}>
          {dv ? "ހުރިހާ ފޮޓޯތައް" : "Show all photographs"} ({gallery.length}) <Arrow />
        </button>}
      </section>
      <footer className="home-foot">
        <Brand />
        <span>© {site.author} · {new Date().getFullYear()}</span>
        <a href="#home">{dv ? "މަތިއަށް" : "Back to top"}<Arrow /></a>
      </footer>
    </div>
  );
}
