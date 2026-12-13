import Link from "next/link";
import { site } from "@/site.config";

// Sits over the top of each page. Pages with a cover photo run it full screen behind this.
export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 bg-linear-to-b from-black/55 to-transparent text-white">
      <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/" className="display text-[22px] sm:text-[26px]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="-mr-3 flex items-center">
          <Link href="/archive/" className="navlink">Stories</Link>
          <Link href="/about/" className="navlink">About</Link>
        </nav>
      </div>
    </header>
  );
}
