"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type ViewerPhoto = { src: string; alt: string; caption?: string; width: number; height: number; blur: string };

export const OpenContext = createContext<(i: number) => void>(() => {});

// Wraps an entry so any photo in it can open full screen.
export function Lightbox({ photos, children, dv = false }: { dv?: boolean; photos: ViewerPhoto[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  const open = useCallback((i: number) => {
    opener.current = document.activeElement as HTMLElement | null;
    setIndex(i);
  }, []);
  const close = useCallback(() => {
    setIndex(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)), [count]);

  useEffect(() => {
    if (index === null) return;
    closeButton.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, close, step]);

  const photo = index === null ? null : photos[index];

  return (
    <OpenContext.Provider value={open}>
      {children}
      {photo && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          lang={dv ? "dv" : undefined} aria-label={dv ? "ފޮޓޯތައް" : "Photo viewer"}
          className="fixed inset-0 z-50 flex flex-col bg-black text-white"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="label tabular-nums text-white/70" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            <button ref={closeButton} type="button" onClick={close} className="label -mr-2 min-h-11 px-2 text-white/80 hover:text-white">
              {dv ? "ލައްޕާ" : "Close"} ✕
            </button>
          </div>

          <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={photo.blur}
              className="object-contain px-2 sm:px-16"
            />
            {count > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label={dv ? "ކުރީ ފޮޓޯ" : "Previous photo"} className="lb-arrow left-0">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label={dv ? "ދެން އޮތް ފޮޓޯ" : "Next photo"} className="lb-arrow right-0">
                  →
                </button>
              </>
            )}
          </div>

          <p dir="auto" lang={dv ? "dv" : undefined} className="min-h-14 px-4 py-4 text-center text-sm text-white/70 sm:px-6">{photo.caption ?? ""}</p>

          {/* Load the next and previous photos so stepping through is instant. */}
          <div className="hidden" aria-hidden="true">
            {[1, -1].map((d) => {
              const p = photos[(index + d + count) % count];
              return <Image key={`pre-${d}-${p.src}`} src={p.src} alt="" width={p.width} height={p.height} sizes="100vw" loading="eager" />;
            })}
          </div>
        </div>
      )}
    </OpenContext.Provider>
  );
}

// Makes a photo open in the viewer when clicked.
export function ViewButton({ index, label, children, dv = false }: { dv?: boolean; index: number; label: string; children: ReactNode }) {
  const open = useContext(OpenContext);
  return (
    <button type="button" onClick={() => open(index)} aria-label={dv ? `މުޅި ފޮޓޯ ބަލާލާ ${label}` : `View full screen: ${label}`} className="block w-full cursor-zoom-in">
      {children}
    </button>
  );
}
