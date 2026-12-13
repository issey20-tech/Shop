import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/site.config";
import { getCategory, getProduct, products, productsIn } from "@/lib/catalog";
import { formatAmount, formatDollars } from "@/lib/money";
import { ProductImage } from "@/components/ProductImage";
import { ProductGrid } from "@/components/ProductCard";
import { AddToCart } from "@/components/AddToCart";

// Every product page is built ahead of time; unknown products show the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = productsIn(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="wrap py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/shop/" className="hover:text-accent">
          Shop
        </Link>
        {category && (
          <>
            {" / "}
            <Link href={`/shop/${category.slug}/`} className="hover:text-accent">
              {category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-soft">
          <ProductImage product={product} sizes="(min-width: 768px) 50vw, 100vw" />
          {product.soldOut && (
            <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-sm font-bold text-on-ink">Sold out</span>
          )}
        </div>

        <div>
          <h1 className="display text-[clamp(2rem,6.5vw,3rem)]">{product.name}</h1>
          <p className="mt-3 text-2xl font-bold">{formatDollars(product.price)}</p>
          <p className="mt-5 text-lg">{product.description}</p>
          {product.details && product.details.length > 0 && (
            <ul className="mt-5 space-y-2">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <AddToCart slug={product.slug} soldOut={product.soldOut} />
          </div>

          <dl className="mt-4 space-y-3 border-t border-line pt-6 text-[15px]">
            {site.pickup.enabled && (
              <div>
                <dt className="font-semibold">Pickup</dt>
                <dd className="text-muted">{site.pickup.note}</dd>
              </div>
            )}
            {site.delivery.enabled && (
              <div>
                <dt className="font-semibold">Delivery</dt>
                <dd className="text-muted">
                  {formatAmount(site.delivery.fee)}
                  {site.delivery.freeOver !== null && `, free on orders of ${formatAmount(site.delivery.freeOver)} or more`}
                  . {site.delivery.note}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {related.length > 0 && category && (
        <section className="mt-16">
          <h2 className="display text-3xl">More {category.name.toLowerCase()}</h2>
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
