"use client";

import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import { OpenContext } from "@/components/Lightbox";

export type StagePhoto = {
  src: string;
  alt: string;
  focus?: string;
  width: number;
  height: number;
  blur: string;
  /** Position in the full-screen viewer, if the photo is in the story. */
  viewer?: number;
};

export type Step =
  | { photo: number; kind: "title" }
  | { photo: number; kind: "text"; text: string }
  | { photo: number; kind: "photo"; caption?: string };

type Props = {
  photos: StagePhoto[];
  steps: Step[];
  title: string;
  label: string;
  summary: string;
  total: number;
  dhivehi?: boolean;
};

// A scrolling story: the photo stays pinned to the screen while text scrolls
// up over it, and each photo fades into the next as the reader moves on.
export function StoryStage({ photos, steps, title, label, summary, total, dhivehi }: Props) {
  const open = useContext(OpenContext);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0, 1]);
  const [progress, setProgress] = useState(0);
  const section = useRef<HTMLElement>(null);
  const stepEls = useRef<(HTMLDivElement | null)[]>([]);

  // The step crossing the middle of the screen decides which photo shows.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = Number((e.target as HTMLElement).dataset.step);
          const p = steps[i].photo;
          setActive(p);
          setSeen((s) => {
            const want = [p - 1, p, p + 1, p + 2].filter((k) => k >= 0 && k < photos.length && !s.includes(k));
            return want.length ? [...s, ...want] : s;
          });
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    stepEls.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [steps, photos.length]);

  // A thin bar at the top shows how far through the story the reader is.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      setProgress(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={section} className="relative" aria-label={title}>
      <div
        className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left bg-accent transition-opacity duration-300"
        style={{ transform: `scaleX(${progress})`, opacity: progress > 0 && progress < 1 ? 1 : 0 }}
        aria-hidden="true"
      />

      {/* The pinned photos. */}
      <div className="sticky top-0 h-svh overflow-hidden bg-black">
        {photos.map((p, k) => {
          const wide = p.width >= p.height;
          const on = k === active;
          return (
            <div
              key={p.src}
              className="absolute inset-0 transition-opacity duration-[1400ms] ease-out motion-reduce:duration-0"
              style={{ opacity: on ? 1 : 0 }}
              aria-hidden={!on}
            >
              {/* When the photo's shape doesn't match the screen, it is shown
                  whole over a soft, dark copy of itself instead of cropped. */}
              <div
                className="absolute inset-0 scale-125 bg-cover bg-center blur-2xl brightness-[.45]"
                style={{ backgroundImage: `url("${p.blur}")` }}
              />
              {seen.includes(k) && (
                <div
                  className="absolute inset-0 transition-transform ease-out motion-reduce:transition-none"
                  style={{ transform: on ? "scale(1.05)" : "scale(1)", transitionDuration: on ? "16s" : "1.4s" }}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="100vw"
                    preload={k === 0}
                    className={wide ? "object-cover" : "portrait:object-cover landscape:object-contain"}
                    style={{ objectPosition: p.focus ?? "50% 50%" }}
                  />
                </div>
              )}
            </div>
          );
        })}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black/60 to-transparent" />
      </div>

      {/* What scrolls over them. */}
      <div className="relative z-10 -mt-[100svh]">
        {steps.map((s, i) => {
          const p = photos[s.photo];
          const ref = (el: HTMLDivElement | null) => {
            stepEls.current[i] = el;
          };

          if (s.kind === "title") {
            return (
              <div
                key={i}
                ref={ref}
                data-step={i}
                className="flex h-svh min-h-[540px] flex-col justify-end bg-linear-to-t from-black/80 via-black/20 to-black/30 px-5 pb-14 sm:px-10 md:pb-20"
              >
                <div className="mx-auto w-full max-w-[1800px] text-white">
                  <p className="label text-white/80">{label}</p>
                  <h1 className="display mt-4 max-w-[14ch] text-[clamp(3rem,1.6rem+7vw,9rem)] leading-[0.92] [text-shadow:0_2px_30px_rgba(0,0,0,.35)]">
                    {title}
                  </h1>
                  <p className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-white/85 md:text-lg">{summary}</p>
                  <p className="label mt-10 flex items-center gap-3 text-white/70">
                    <span className="inline-block h-8 w-px animate-pulse bg-white/60" aria-hidden="true" />
                    {dhivehi ? `ފަށަން ތިރިއަށް ސްކްރޯލްކުރޭ · ${total} ފޮޓޯ` : `Scroll to begin · ${total} photographs`}
                  </p>
                </div>
              </div>
            );
          }

          if (s.kind === "text") {
            return (
              <div key={i} ref={ref} data-step={i} className="flex min-h-svh items-center px-5 py-[30svh] sm:px-10">
                <div className="w-full max-w-[1800px] md:mx-auto">
                  <p className="prose-serif max-w-[30rem] bg-[#f3efe8] p-7 text-[#1b1a18] shadow-[0_20px_60px_rgba(0,0,0,.45)] md:ml-[4vw] md:p-9">
                    {s.text}
                  </p>
                </div>
              </div>
            );
          }

          // A moment for the photo itself, with its number and caption.
          const last = i === steps.length - 1;
          return (
            <div
              key={i}
              ref={ref}
              data-step={i}
              className={`flex items-end px-5 pb-8 sm:px-10 md:pb-12 ${last ? "min-h-[150svh]" : "min-h-svh"}`}
            >
              <div className="mx-auto flex w-full max-w-[1800px]">
                <div className="flex max-w-md items-start gap-4 bg-black/55 px-4 py-3 text-sm leading-snug text-white/90 backdrop-blur-md">
                  <span className="tabular-nums text-white/55">
                    {String((p.viewer ?? 0) + 1).padStart(2, "0")}
                  </span>
                  {s.caption && <span>{s.caption}</span>}
                  {p.viewer !== undefined && (
                    <button
                      type="button"
                      onClick={() => open(p.viewer!)}
                      className="label ml-auto shrink-0 whitespace-nowrap pl-2 text-white/70 hover:text-white"
                      aria-label={dhivehi ? `މުޅި ފޮޓޯ ބަލާލާ ${p.alt}` : `View the whole photo: ${p.alt}`}
                    >
                      {dhivehi ? "މުޅި ފޮޓޯ" : "Full photo"} ⤢
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
