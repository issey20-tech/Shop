import type { Metadata } from "next";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="wrap max-w-[42rem] pt-10 md:pt-14">
      <h1 className="serif text-[clamp(2.4rem,7vw,3.5rem)]">About</h1>
      <div className="mt-6 space-y-5 text-[1.125rem] leading-[1.75]">
        {site.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {(site.email || site.instagram) && (
        <p className="mt-8 text-muted">
          Say hello
          {site.email && (
            <>
              {" "}by <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4 hover:text-accent">email</a>
            </>
          )}
          {site.email && site.instagram && " or"}
          {site.instagram && (
            <>
              {" "}on <a href={`https://instagram.com/${site.instagram}`} className="text-ink underline underline-offset-4 hover:text-accent">Instagram</a>
            </>
          )}
          .
        </p>
      )}
    </div>
  );
}
