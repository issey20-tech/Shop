"use client";

import Link from "next/link";
import { useState } from "react";
import { cart } from "@/lib/cart";
import { QtyStepper } from "@/components/QtyStepper";

export function AddToCart({ slug, soldOut }: { slug: string; soldOut?: boolean }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(0);

  if (soldOut) {
    return (
      <button type="button" className="btn btn-primary w-full sm:w-auto" disabled>
        Sold out
      </button>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <QtyStepper
          value={qty}
          label="Quantity"
          onChange={(n) => {
            setQty(n);
            setAdded(0);
          }}
        />
        <button
          type="button"
          className="btn btn-primary flex-1 sm:flex-none"
          onClick={() => {
            cart.add(slug, qty);
            setAdded(qty);
          }}
        >
          Add to cart
        </button>
      </div>
      <p className="mt-3 min-h-6 text-sm" role="status">
        {added > 0 && (
          <>
            Added {added} to your cart.{" "}
            <Link href="/cart/" className="font-semibold text-accent underline underline-offset-2">
              View cart
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
