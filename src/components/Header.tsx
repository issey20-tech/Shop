import Link from "next/link";
import { site } from "@/site.config";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
        <Link href="/" className="serif text-[24px] sm:text-[28px]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="-mx-2 flex items-center text-[15px]">
          <Link href="/" className="navlink">Journal</Link>
          <Link href="/archive/" className="navlink">Archive</Link>
          <Link href="/about/" className="navlink">About</Link>
        </nav>
      </div>
    </header>
  );
}
