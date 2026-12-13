import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory, productsIn } from "@/lib/catalog";
import { CategoryNav } from "@/components/CategoryNav";
import { ProductGrid } from "@/components/ProductCard";

// Every category page is built ahead of time; unknown categories show the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  return c ? { title: c.name, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const items = productsIn(c.slug);

  return (
    <div className="wrap py-10">
      <h1 className="display text-[clamp(2.25rem,8vw,3.25rem)]">{c.name}</h1>
      <p className="mt-2 text-muted">
        {c.blurb} · {items.length} product{items.length === 1 ? "" : "s"}
      </p>
      <div className="mt-6">
        <CategoryNav active={c.slug} />
      </div>
      <div className="mt-8">
        {items.length > 0 ? <ProductGrid products={items} /> : <p className="text-muted">Nothing here yet.</p>}
      </div>
    </div>
  );
}
