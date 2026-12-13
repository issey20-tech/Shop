import Link from "next/link";
import { getCategory, type Product } from "@/lib/catalog";
import { formatDollars } from "@/lib/money";
import { ProductImage } from "@/components/ProductImage";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  return (
    <Link href={`/product/${product.slug}/`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-soft">
        <ProductImage product={product} />
        {product.soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-on-ink">
            Sold out
          </span>
        )}
      </div>
      <h3 className="mt-3 font-semibold leading-snug group-hover:text-accent">{product.name}</h3>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="font-bold">{formatDollars(product.price)}</span>
        {category && <span className="text-sm text-muted">{category.name}</span>}
      </p>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
