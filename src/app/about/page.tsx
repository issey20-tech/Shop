import type { Metadata } from "next";
import { site } from "@/site.config";
import { Img } from "@/components/Img";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 pt-32 sm:px-8 md:grid-cols-2 md:gap-20 md:pt-40">
      {site.aboutPhoto && (
        <div className="reveal">
          <Img photo={site.aboutPhoto} sizes="(min-width: 768px) 50vw, 100vw" priority />
        </div>
      )}
      <div>
        <p className="label text-muted">About</p>
        <h1 className="display mt-4 text-[clamp(3rem,7vw,5.5rem)]">{site.author}</h1>
        <div className="prose-serif mt-8 space-y-5">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {(site.email || site.instagram) && (
          <ul className="label mt-10 flex gap-6">
            {site.email && (
              <li><a href={`mailto:${site.email}`} className="underline decoration-line underline-offset-8 hover:text-accent">Email</a></li>
            )}
            {site.instagram && (
              <li><a href={`https://instagram.com/${site.instagram}`} className="underline decoration-line underline-offset-8 hover:text-accent">Instagram</a></li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
