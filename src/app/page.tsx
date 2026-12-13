import Link from "next/link";
import { site } from "@/site.config";
import { categories, featuredProducts, productsIn, type Product } from "@/lib/catalog";
import { formatAmount, formatDollars } from "@/lib/money";
import { ProductGrid } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { ProductArt } from "@/components/ProductArt";

export default function Home() {
  const featured = featuredProducts();
  const { freeOver } = site.delivery;

  const steps = [
    { title: "Add to cart", text: "Pick what you'd like. Your cart is saved on this device." },
    {
      title: "Send your order",
      text: `At checkout, send the order to us ${site.whatsapp ? "by WhatsApp or email" : "by email"} in one tap.`,
    },
    {
      title: "Pay and receive",
      text: "We confirm stock and pickup or delivery, then you pay by PayID or bank transfer.",
    },
  ];

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap grid items-center gap-8 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:py-16">
          <div>
            {site.delivery.enabled && freeOver !== null && (
              <p className="font-semibold text-accent">Free delivery on orders of {formatAmount(freeOver)} or more</p>
            )}
            <h1 className="display mt-3 text-[clamp(2.75rem,11vw,4.75rem)]">{site.name}</h1>
            <p className="mt-4 max-w-md text-lg text-muted">{site.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop/" className="btn btn-primary">
                Shop all products
              </Link>
              <Link href="/help/" className="btn btn-ghost">
                How ordering works
              </Link>
            </div>
          </div>
          <HeroCollage products={featured.slice(0, 3)} />
        </div>
      </section>

      <section className="wrap py-14">
        <h2 className="display text-3xl sm:text-4xl">Shop by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 md:grid-cols-4">
          {categories.map((c) => {
            const first = productsIn(c.slug)[0];
            return (
              <Link key={c.slug} href={`/shop/${c.slug}/`} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-soft">
                  {first ? <ProductImage product={first} /> : <ProductArt art={c.art} label={c.name} />}
                </div>
                <p className="mt-3 font-bold group-hover:text-accent">{c.name}</p>
                <p className="text-sm text-muted">{c.blurb}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap pb-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display text-3xl sm:text-4xl">Featured</h2>
          <Link href="/shop/" className="min-h-11 content-center font-semibold underline underline-offset-4 hover:text-accent">
            View all
          </Link>
        </div>
        <div className="mt-6">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap py-14">
          <h2 className="display text-3xl sm:text-4xl">How ordering works</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="border-t-4 border-ink pt-4">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function HeroCollage({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  const [first, ...rest] = products;
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      <CollageTile product={first} className={rest.length > 0 ? "row-span-2" : "col-span-2 aspect-square"} />
      {rest.slice(0, 2).map((p) => (
        <CollageTile key={p.slug} product={p} className="aspect-square" />
      ))}
    </div>
  );
}

function CollageTile({ product, className }: { product: Product; className: string }) {
  return (
    <Link href={`/product/${product.slug}/`} className={`group relative block overflow-hidden rounded-2xl ${className}`}>
      <div className="absolute inset-0">
        <ProductImage product={product} sizes="(min-width: 768px) 30vw, 50vw" />
      </div>
      <span className="absolute bottom-2 left-2 right-2 rounded-xl bg-bg/95 px-3 py-2 text-sm leading-tight sm:bottom-3 sm:left-3 sm:right-auto">
        <span className="block font-semibold group-hover:text-accent">{product.name}</span>
        <span className="block font-bold">{formatDollars(product.price)}</span>
      </span>
    </Link>
  );
}
