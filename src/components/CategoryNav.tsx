import Link from "next/link";
import { categories } from "@/lib/catalog";

// Category filter chips. `active` is a category slug, or undefined for "All".
export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav aria-label="Categories" className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      <ul className="flex gap-2">
        <li>
          <Link href="/shop/" className="chip" aria-current={active ? undefined : "page"}>
            All
          </Link>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/shop/${c.slug}/`} className="chip" aria-current={active === c.slug ? "page" : undefined}>
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
