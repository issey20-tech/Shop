import Link from "next/link";
import { site } from "@/site.config";
import { categories } from "@/lib/catalog";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-on-ink">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-3">
        <div>
          <p className="display text-2xl">{site.name}</p>
          <p className="mt-3 max-w-xs opacity-75">{site.tagline}</p>
        </div>
        <nav aria-label="Shop categories">
          <p className="font-bold">Shop</p>
          <ul className="mt-3 space-y-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}/`} className="opacity-75 hover:opacity-100">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-bold">Contact</p>
          <ul className="mt-3 space-y-2 opacity-75">
            {site.email && <li className="break-words">{site.email}</li>}
            {site.whatsapp && <li>WhatsApp +{site.whatsapp.replace(/\D/g, "")}</li>}
            <li>
              <Link href="/help/" className="hover:opacity-100">
                Ordering, delivery and returns
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap border-t border-white/15 py-5 text-sm opacity-60 dark:border-black/15">
        © {YEAR} {site.name}
      </div>
    </footer>
  );
}
