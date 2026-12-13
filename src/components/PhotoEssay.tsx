import Link from "next/link";
import Image from "next/image";
import { MountainCover } from "./MountainCover";
import type { ReactNode } from "react";
import { formatDate } from "@/lib/journal";
import { SanctuaryMap } from "./SanctuaryMap";
import type { Entry } from "@/data/entries";
import { Lightbox, ViewButton, type ViewerPhoto } from "./Lightbox";
import { EssayTools } from "./EssayTools";
import { PassageMap } from "./PassageMap";
import "@fontsource-variable/fraunces/full-italic.css";
import "./photo-essay.css";

function Postmark({ mountain }: { mountain: boolean }) {
  return <svg className="postmark" viewBox="0 0 146 146" aria-hidden="true" lang="en" fill="none" stroke="currentColor">
    <defs>
      <path id="stamp-top" d="M21 73a52 52 0 0 1 104 0" />
      <path id="stamp-bottom" d="M13 73a60 60 0 0 0 120 0" />
    </defs>
    <circle cx="73" cy="73" r="69" strokeWidth="1.5"/><circle cx="73" cy="73" r="65" strokeWidth=".65"/>
    <circle cx="73" cy="73" r="46"/>
    <g fill="currentColor" stroke="none" textAnchor="middle">
      <text><textPath href="#stamp-top" startOffset="50%">{mountain ? "ANNAPURNA" : "INDIAN OCEAN"}</textPath></text>
      <text><textPath href="#stamp-bottom" startOffset="50%">{mountain ? "NEPAL · 4,130 M" : "MALÉ · COLOMBO"}</textPath></text>
      <circle cx="17" cy="73" r="2"/><circle cx="129" cy="73" r="2"/>
    </g>
    {mountain ? <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <circle cx="53" cy="57" r="8"/>
      <path d="M40 88 56 66 62 72 78 43 94 72 99 68 108 86M52 88 62 72M69 60 75 63 78 57 84 64 86 58M83 87 94 72M44 93H102M55 99H90"/>
      <path d="M78 43 76 68 70 70 73 74 65 87H53Z" fill="currentColor"/>
      <path d="M94 73 93 79 90 81 91 87H83Z" fill="currentColor"/>
    </g> : <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
      <circle cx="88" cy="68" r="10"/>
      <path d="M43 88q19-11 38-2l18 .6m-53 6q9-2 16 0t16 0 18 0m-39 6q5-1 10 0t14 0 9-1M61 81q9-12 6-26 6 13-2 25M51 78l-5-13m3 3-3-3-1 4M100 83l6-12m-4 2 4-2 1 4"/>
      <path d="M67 55q-13-14-25 4 12-7 25-4-16-2-14 16 5-12 14-16-1-18-16-17 10 5 16 17 0-16 18-15-13 4-18 15 14-11 26 1-16-4-26-1 12-1 10 12-2-8-10-12Z" fill="currentColor" strokeWidth="1"/>
      <path d="M90 47q4-2 7 1 1-4 6-5m-3 15q3-2 5 0 0-3 4-4"/>
    </g>}
  </svg>;
}

type Props = { entry: Entry; viewer: ViewerPhoto[]; dv: boolean; other?: string };
type Layout = {
  say: (en: string, dv: string) => string;
  print: (n: number, sizes?: string) => ReactNode;
  heading: (n: number, title: string, text: string) => ReactNode;
  notes: string[];
};

const two = (n: number) => String(n).padStart(2, "0");

export function PhotoEssay({entry, viewer, dv, other}: Props) {
  const say = (english: string, thaana: string) => dv ? thaana : english;
  const lang = dv ? "dv" : "en";
  const mountain = entry.slug === "annapurna-base-camp";
  const island = entry.slug === "maldives-and-sri-lanka";
  const coverSrc = island ? "/photos/zoo-macaws.jpg" : entry.cover.src;
  const cover = viewer.find(p => p.src === coverSrc) ?? viewer[0];
  const notes = entry.blocks.flatMap(block => "text" in block ? [block.text] : []);
  const date = say(formatDate(entry.date), mountain ? "ނޮވެމްބަރު 2026" : "ޑިސެމްބަރު 2025");
  const photoCount = say(`${viewer.length} photographs`, `${viewer.length} ފޮޓޯ`);

  function print(n: number, sizes = "(max-width: 700px) 96vw, 46vw") {
    const p = viewer[n-1];
    if (!p) return null;
    return <figure id={`p-${n}`} data-stop className="essay-print">
      <ViewButton index={n-1} label={p.alt} dv={dv}>
        <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={sizes}
          placeholder="blur" blurDataURL={p.blur}/>
      </ViewButton>
      <figcaption><span className={p.caption ? "with-caption" : undefined} lang="en">{two(n)}</span>{p.caption}</figcaption>
    </figure>;
  }

  function heading(n: number, location: string, text: string) {
    return <div className="chapter-text">
      <span className="chapter-no" lang="en">{two(n)}</span>
      <h2>{location}</h2><p>{text}</p>
    </div>;
  }

  const layout = { say, print, heading, notes };
  const title = mountain
    ? (dv ? <>ރަށުން <em>ފަރުބަދަތަކަށް</em></> : <>Island <span>to the</span> <em>Mountains</em></>)
    : island
      ? (dv ? <>ރާއްޖެއިން <em>ސްރީލަންކާއަށް</em></> : <>Maldives <em><span>to</span> Sri Lanka</em></>)
      : entry.title;
  return <Lightbox photos={viewer} dv={dv}>
    <article id="top" className={mountain ? "essay mountain" : "essay"} lang={lang} dir={dv ? "rtl" : "ltr"}>
      <EssayTools dv={dv} mountain={mountain} other={other}/>
      <section className="essay-cover">
        {mountain ? <MountainCover dv={dv} cover={cover} sunrise={viewer[5]}/> :
        <Image alt={cover.alt} src={cover.src} preload fill sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" placeholder="blur" blurDataURL={cover.blur}/>}
        <div className="essay-cover-text">
          <p className="edition-line"><span/>{date}<i/>{photoCount}</p>
          <h1 aria-label={entry.title}>{title}</h1>
        </div>
        <a className="essay-start" href="#route">
          <span><svg viewBox="0 0 20 28" width="18" height="23" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true"><path d="M10 2v23M2 17l8 8 8-8"/></svg></span>
          {say("Begin the story", "ވާހަކަ ފަށަން")}
        </a>
        {(island || mountain) && <Postmark mountain={mountain}/>}
      </section>
      {mountain ? <MountainChapters {...layout} dv={dv}/> :
        island ? <IslandChapters {...layout} dv={dv}/> :
        <StandardChapters entry={entry} print={print}/>}

      <section id="contact" className="contact-paper" data-stop>
        <div className="sheet-label"><h2>{say("All photographs","ހުރިހާ ފޮޓޯތައް")}</h2><span>{date}</span></div>
        <div className="proofs">
          {viewer.map((p,i)=><ViewButton index={i} key={p.src} dv={dv} label={p.alt}>
            <span className="contact-image"><Image src={p.src} fill alt={p.alt} sizes="(max-width:700px) 32vw, 17vw" style={{objectFit:"cover"}}/></span>
            <span className="print-number" lang="en">{two(i+1)}</span>
          </ViewButton>)}
        </div>
        <nav><Link href="/">{say("Back to the journal","ޖަރނަލަށް އެމބުރި ދިއުން")}</Link>
          <a href="#top">{say("Back to top", "މަތިއަށް")} ↑</a>
        </nav>
      </section>
    </article>
  </Lightbox>;
}

function IslandChapters({ say, print, heading, notes, dv }: Layout & { dv: boolean }) {
  return <>
      <section className="passage" id="route" data-stop>
        <div className="intro">
          <div className="kicker">{say("Shafy’s journey", "ޝާފީގެ ދަތުރު")}</div>
          <p>{say("From the paths of Central Park in Hulhumalé to the streets of Colombo, with a day among the trees at Dehiwala Zoo.", "ހުޅުމާލޭ ސެންޓްރަލް ޕާކުން ކޮޅުނބުގެ މަގުތަކަށް. އަދި ދެހިވަލަ ޒޫގެ ގަސްތަކުގެ ހިޔާތެރޭ ހޭދަކުރި ދުވަހެއް.")}</p>
        </div>
        <PassageMap dv={dv}/>
      </section>

      <section className="chapter departure" id="departure" data-stop>
        <div className="opening-spread">
          {heading(1,say("Hulhumalé", "ހުޅުމާލެ"), notes[0])}
          {print(1, "(max-width:700px) 90vw, 56vw")}
        </div>
        <div className="twin portraits">{print(2)}{print(3)}</div>
      </section>

      <section className="chapter city" id="city" data-stop>
        {heading(2,say("Colombo", "ކޮޅުނބު"),notes[1])}
        <div className="city-spread">
          <div>{print(4)}
          <p>{say("A menu to study, then a view of the city through the windscreen of a red tuk-tuk.", "މެނޫއަށް ބަލާލުމަށްފަހު، ރަތް ޓުކްޓުކެއްގެ ކުރީ ބިއްލޫރިން ކޮޅުނބަށް ނަޒަރެއް.")}</p></div>
          {print(5, "(max-width:700px) 93vw, 55vw")}
        </div>
        <div className="twin portraits">{print(6)}{print(7)}</div>
      </section>

      <section className="chapter garden" id="garden" data-stop>
        {heading(3,say("Dehiwala Zoo", "ދެހިވަލަ ޒޫ"),notes[2])}
        <div className="garden-pair">{print(8)}{print(9)}</div>
        <div className="cinema">{print(10,"100vw")}</div>
        <p className="between">{notes[3]}</p>
        <div className="twin birds">{print(11)}{print(12)}</div>
        <div className="twin garden-end">{print(13)}{print(14)}</div>
      </section>

      <section className="chapter hotel" id="evening" data-stop>
        {heading(4,say("Evening in Colombo", "ކޮޅުނބުގައި ހަވީރެއް"),notes[4])}
        <div className="twin portraits">{print(15)}{print(16)}</div>
        <div className="last-note">
          <svg viewBox="0 0 90 22" fill="none" stroke="currentColor" strokeWidth="1.4" width="75" aria-hidden="true">
            <path d="M1 8Q12 0 23 8T45 8T67 8T89 8M1 15Q12 7 23 15T45 15T67 15T89 15"/>
          </svg>
          <p>{say("I keep coming back to the two menus. In the first photograph, Shafy is looking down at the page. In the last one, he’s looking back at us.", "އަހަރެން އަލުން އަލުން ބަލާލަނީ މެނޫ އޮތް އެ ދެ ފޮޓޯއަށް. ފުރަތަމަ ފޮޓޯގައި ޝާފީ ބަލަނީ މެނޫއަށް. ފަހު ފޮޓޯގައި ބަލަނީ އަހަރެމެންނަށް.")}</p>
        </div>
      </section>
  </>;
}

function MountainChapters({ say, print, heading, notes, dv }: Layout & { dv: boolean }) {
  return <>
    <section className="passage" id="route" data-stop>
      <div className="intro">
        <div className="kicker">{say("Annapurna Sanctuary · Nepal", "އަންނަޕޫރުނާ ސެންކްޗުއަރީ · ނޭޕާލް")}</div>
        <p>{say("At Mirror Lake, the sign reads 3,980 metres. Another 150 metres up, the morning sun catches the peaks above Annapurna Base Camp.", "މިރަރ ލޭކްގެ ބޯޑުގައި ލިޔެފައި އޮތީ 3,980 މީޓަރު. އެތަނުން އިތުރަށް 150 މީޓަރު މަތީގައިވާ އަންނަޕޫރުނާ ބޭސް ކޭމްޕުން ފެނުނީ ފަރުބަދަތަކަށް ހެނދުނުގެ އަވި އެޅޭ މަންޒަރު.")}</p>
      </div>
      <SanctuaryMap dv={dv}/>
    </section>

    <section className="chapter" id="trail" data-stop>
      <div className="opening-spread">
        {heading(1, say("On the trail", "މަގުމަތީގައި"), notes[0])}
        {print(1, "(max-width:700px) 90vw, 56vw")}
      </div>
      <div className="twin">{print(2)}{print(3)}</div>
    </section>

    <section className="chapter" id="rest" data-stop>
      {heading(2, say("A patch of sun", "އަވި އެޅޭ ތަނެއް"), say(
        "In one frame, I’m stretched out on the dry grass. In the next, all seven of us squeeze in.",
        "އެއް ފޮޓޯގައި އަހަރެން އޮތީ ހިކި ވިނަގަނޑުގައި ދިގުކޮށްލާފައި. ދެން އޮތް ފޮޓޯގައި އަހަރެމެން ހަތް މީހުންވެސް އެކުގައި."
      ))}
      <div className="trail-pair">{print(4)}{print(5, "(max-width:700px) 94vw, 54vw")}</div>
    </section>

    <section className="chapter" id="sunrise" data-stop>
      {heading(3, say("First light", "ފުރަތަމަ އަލި"), notes[1])}
      <div className="sunrise-pair">{print(6)}{print(7)}</div>
      <div className="closing-spread">
        {print(8, "(max-width:700px) 90vw, 50vw")}
        <div className="last-note">
          <svg viewBox="0 0 110 38" fill="none" stroke="currentColor" strokeWidth="1.7" width="98" aria-hidden="true">
            <path d="m2 33 24-21 15 12L62 3l17 20 9-8 20 18M33 33l8-9m11-11 8 2 3-5 5 7 4-2M70 33l9-10"/>
            <circle cx="41" cy="10" r="5"/>
          </svg>
          <p>{say("In the first frame I can see all the way to the summit. In the last, just the rocks behind me.", "ފުރަތަމަ ފޮޓޯގައި އަހަރެންނަށް ފަރުބަދައިގެ އެންމެ މަތި ވެސް ފެނޭ. ފަހު ފޮޓޯގައި ފެންނަނީ އަހަރެންގެ ފަހަތުގައިވާ ހިލަތައް އެކަނި.")}</p>
        </div>
      </div>
    </section>
  </>;
}

// New journal entries retain the author's block order without a custom layout.
function StandardChapters({ entry, print }: { entry: Entry; print: Layout["print"] }) {
  let n = 0;
  return <section className="chapter standard" id="route" data-stop>
    {entry.blocks.map((block, index) => {
      if ("text" in block) return <p key={index} className="between">{block.text}</p>;
      if ("photo" in block) return <div key={index}>{print(++n, "90vw")}</div>;
      return <div key={index} className="twin">{print(++n)}{print(++n)}</div>;
    })}
  </section>;
}
