import Link from "next/link";
import { site } from "@/site.config";
import { CartLink } from "@/components/CartLink";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur">
      <div className="h-1.5 bg-accent" />
      <div className="wrap flex min-h-16 items-center justify-between gap-3">
        <Link href="/" className="display text-[22px] sm:text-[28px]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-[15px] sm:gap-3 sm:text-base">
          <Link href="/shop/" className="inline-flex min-h-11 items-center rounded-full px-2 font-semibold hover:text-accent sm:px-3">
            Shop
          </Link>
          <Link href="/help/" className="inline-flex min-h-11 items-center rounded-full px-2 font-semibold hover:text-accent sm:px-3">
            Help
          </Link>
          <CartLink />
        </nav>
      </div>
    </header>
  );
}
