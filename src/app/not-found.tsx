import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20">
      <h1 className="display text-[clamp(2.25rem,8vw,3.25rem)]">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist or has moved.</p>
      <Link href="/shop/" className="btn btn-primary mt-6">
        Go to the shop
      </Link>
    </div>
  );
}
