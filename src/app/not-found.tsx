import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1800px] px-5 pt-44 sm:px-8">
      <p className="label text-muted">404</p>
      <h1 className="display mt-4 text-[clamp(3rem,9vw,6rem)]">Nothing here</h1>
      <p className="mt-4 text-muted">That page doesn&apos;t exist or has moved.</p>
      <Link href="/" className="label mt-10 inline-block underline decoration-line underline-offset-8 hover:text-accent">
        Back to the journal
      </Link>
    </div>
  );
}
