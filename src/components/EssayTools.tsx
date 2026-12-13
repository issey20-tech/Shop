"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SeaSound } from "./SeaSound";
import { site } from "@/site.config";

export function EssayTools({ dv, other, mountain }: { dv: boolean; other?: string; mountain: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const language = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const header = bar.current!;
    const anchor = language.current;
    const stops = Array.from(document.querySelectorAll<HTMLElement>(".essay [data-stop]"));
    let frame = 0;
    function update() {
      frame = 0;
      const span = document.documentElement.scrollHeight - innerHeight;
      header.style.setProperty("--read", String(Math.max(0, Math.min(1, window.scrollY / Math.max(span, 1)))));
      header.classList.toggle("reading", window.scrollY > 48);
      if (!anchor || !other) return;
      const here = stops.filter(el => el.getBoundingClientRect().top < innerHeight * .45).pop();
      // Keep the reader by the same photograph when the language changes.
      const href = here ? other + "#" + here.id : other;
      if (anchor.getAttribute("href") !== href) anchor.setAttribute("href", href);
    }
    function request() { if (!frame) frame = requestAnimationFrame(update); }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [other]);

  return <header className="essay-tools" ref={bar} dir="ltr">
    <Link href="/" className="essay-wordmark" lang="en" aria-label="Field Notes · Both stories">
      <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M25 10H2m8-8-8 8 8 8"/>
      </svg>
      <span>{site.name}</span>
    </Link>
    <nav aria-label={dv ? "ވާހަކަ" : "Story tools"}>
      <SeaSound dv={dv} mountain={mountain}/>
      {other && <a ref={language} className="essay-lang" href={other}
        hrefLang={dv ? "en" : "dv"} lang={dv ? "en" : "dv"} dir={dv ? "ltr" : "rtl"}>{dv ? "English" : "ދިވެހި"}</a>}
      <a href="#contact" className="to-grid" aria-label={dv ? "ހުރިހާ ފޮޓޯތައް" : "All photographs"}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M1 1h6v6H1zM11 1h6v6h-6zM1 11h6v6H1zM11 11h6v6h-6z"/>
        </svg>
      </a>
    </nav>
  </header>;
}
