import Link from "next/link";
import { site } from "@/site.config";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <Link href="/" className="display text-2xl">
            {site.name}
          </Link>
          <p className="mt-2 text-sm text-muted">
            Photographs © {YEAR} {site.author}. Please ask before reusing them.
          </p>
        </div>
        <ul className="label flex flex-wrap gap-x-6 gap-y-3 text-muted">
          <li><Link href="/archive/" className="hover:text-ink">Stories</Link></li>
          <li><Link href="/about/" className="hover:text-ink">About</Link></li>
          {site.instagram && (
            <li><a href={`https://instagram.com/${site.instagram}`} className="hover:text-ink">Instagram</a></li>
          )}
          {site.email && (
            <li><a href={`mailto:${site.email}`} className="hover:text-ink">Email</a></li>
          )}
        </ul>
      </div>
    </footer>
  );
}
