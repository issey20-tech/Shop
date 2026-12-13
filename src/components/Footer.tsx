import Link from "next/link";
import { site } from "@/site.config";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {YEAR} {site.author}. Photos may not be reused without permission.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {site.instagram && (
            <li>
              <a href={`https://instagram.com/${site.instagram}`} className="hover:text-ink">Instagram</a>
            </li>
          )}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink">Email</a>
            </li>
          )}
          <li>
            <Link href="/archive/" className="hover:text-ink">All entries</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
