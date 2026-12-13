import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="wrap py-10">
      <h1 className="display text-[clamp(2.25rem,8vw,3.25rem)]">Your cart</h1>
      <div className="mt-8">
        <CartView />
      </div>
    </div>
  );
}
