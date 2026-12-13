import Link from "next/link";
import Image from "next/image";
import type { Entry } from "@/data/entries";
import { Lightbox, ViewButton, type ViewerPhoto } from "./Lightbox";
import { EssayTools } from "./EssayTools";
import { PassageMap } from "./PassageMap";
import "@fontsource-variable/fraunces/full-italic.css";
import "./island-essay.css";

function Postmark() {
  return <svg className="postmark" viewBox="0 0 146 146" aria-hidden="true" lang="en" fill="none" stroke="currentColor">
    <defs>
      <path id="from-atoll" d="M21 73a52 52 0 0 1 104 0" />
      <path id="to-ceylon" d="M13 73a60 60 0 0 0 120 0" />
    </defs>
    <circle cx="73" cy="73" r="69" strokeWidth="1.5"/><circle cx="73" cy="73" r="65" strokeWidth=".65"/>
    <circle cx="73" cy="73" r="46"/>
    <g fill="currentColor" stroke="none" textAnchor="middle">
      <text><textPath href="#from-atoll" startOffset="50%">INDIAN OCEAN</textPath></text>
      <text><textPath href="#to-ceylon" startOffset="50%">MALÉ · COLOMBO</textPath></text>
      <circle cx="17" cy="73" r="2"/><circle cx="129" cy="73" r="2"/>
    </g>
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
      <circle cx="88" cy="68" r="10"/>
      <path d="M43 88q19-11 38-2l18 .6m-53 6q9-2 16 0t16 0 18 0m-39 6q5-1 10 0t14 0 9-1M61 81q9-12 6-26 6 13-2 25M51 78l-5-13m3 3-3-3-1 4M100 83l6-12m-4 2 4-2 1 4"/>
      <path d="M67 55q-13-14-25 4 12-7 25-4-16-2-14 16 5-12 14-16-1-18-16-17 10 5 16 17 0-16 18-15-13 4-18 15 14-11 26 1-16-4-26-1 12-1 10 12-2-8-10-12Z" fill="currentColor" strokeWidth="1"/>
      <path d="M90 47q4-2 7 1 1-4 6-5m-3 15q3-2 5 0 0-3 4-4"/>
    </g>
  </svg>;
}

type Props = { entry: Entry; viewer: ViewerPhoto[]; dv: boolean };
const two = (n: number) => String(n).padStart(2, "0");

export function IslandEssay({entry, viewer, dv}: Props) {
  const say = (english: string, thaana: string) => dv ? thaana : english;
  const lang = dv ? "dv" : "en";
  const cover = viewer.find(p => p.src === "/photos/zoo-macaws.jpg") ?? viewer[0];
  const notes = entry.blocks.flatMap(block => "text" in block ? [block.text] : []);
  const date = say("December 2025", "ޑިސެމްބަރު 2025");
  const photoCount = say(`${viewer.length} photographs`, `${viewer.length} ފޮޓޯ`);

  function print(n: number, sizes = "(max-width: 700px) 96vw, 46vw") {
    const p = viewer[n-1];
    if (!p) return null;
    return <figure id={`p-${n}`} data-stop className="island-print">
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

  return <Lightbox photos={viewer} dv={dv}>
    <article id="top" className="essay" lang={lang} dir={dv ? "rtl" : "ltr"}>
      <EssayTools dv={dv} slug={entry.slug}/>
      <section className="essay-cover">
        <Image alt={cover.alt} src={cover.src} preload fill sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" placeholder="blur" blurDataURL={cover.blur}/>
        <div className="essay-cover-text">
          <p className="edition-line"><span/>{date}<i/>{photoCount}</p>
          <h1 aria-label={entry.title}>{dv ? <>ރާއްޖެއިން <em>ސްރީލަންކާއަށް</em></> : <>Maldives <em><span>to</span> Sri Lanka</em></>}</h1>
        </div>
        <a className="essay-start" href="#route">
          <span><svg viewBox="0 0 20 28" width="18" height="23" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true"><path d="M10 2v23M2 17l8 8 8-8"/></svg></span>
          {say("Begin the story", "ވާހަކަ ފަށަން")}
        </a>
        <Postmark/>
      </section>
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
