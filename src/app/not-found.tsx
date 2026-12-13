import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20">
      <h1 className="serif text-[clamp(2.25rem,8vw,3.25rem)]">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist or has moved.</p>
      <Link href="/" className="mt-6 inline-block underline underline-offset-4 hover:text-accent">
        Back to the journal
      </Link>
    </div>
  );
}
