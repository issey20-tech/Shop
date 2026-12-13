"use client";

import Link from "next/link";
import { cart, useCart } from "@/lib/cart";
import { formatCents, formatDollars } from "@/lib/money";
import { ProductImage } from "@/components/ProductImage";
import { QtyStepper } from "@/components/QtyStepper";

export function CartView() {
  const { items, count, subtotalCents } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-soft p-8 text-center">
        <p className="text-lg font-semibold">Your cart is empty.</p>
        <Link href="/shop/" className="btn btn-primary mt-5">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <ul className="divide-y divide-line border-y border-line">
        {items.map(({ product, qty, lineCents }) => (
          <li key={product.slug} className="flex gap-4 py-5">
            <Link href={`/product/${product.slug}/`} className="block w-24 shrink-0 overflow-hidden rounded-xl sm:w-28">
              <div className="aspect-square">
                <ProductImage product={product} sizes="112px" />
              </div>
            </Link>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/product/${product.slug}/`} className="font-semibold leading-snug hover:text-accent">
                    {product.name}
                  </Link>
                  <p className="text-sm text-muted">{formatDollars(product.price)} each</p>
                </div>
                <p className="shrink-0 font-bold tabular-nums">{formatCents(lineCents)}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QtyStepper value={qty} label={`Quantity of ${product.name}`} onChange={(n) => cart.setQty(product.slug, n)} />
                <button
                  type="button"
                  className="min-h-11 px-2 text-sm font-semibold text-muted underline underline-offset-2 hover:text-accent"
                  onClick={() => cart.remove(product.slug)}
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-2xl bg-soft p-6">
        <p className="flex justify-between text-lg">
          <span>
            Subtotal ({count} item{count === 1 ? "" : "s"})
          </span>
          <span className="font-bold tabular-nums">{formatCents(subtotalCents)}</span>
        </p>
        <p className="mt-2 text-sm text-muted">Pickup or delivery is chosen at checkout.</p>
        <Link href="/checkout/" className="btn btn-primary mt-5 w-full">
          Checkout
        </Link>
        <Link href="/shop/" className="mt-3 block text-center text-sm font-semibold underline underline-offset-2 hover:text-accent">
          Keep shopping
        </Link>
      </aside>
    </div>
  );
}
