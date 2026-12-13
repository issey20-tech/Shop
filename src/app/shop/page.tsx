import type { Metadata } from "next";
import { products } from "@/lib/catalog";
import { CategoryNav } from "@/components/CategoryNav";
import { ProductGrid } from "@/components/ProductCard";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <div className="wrap py-10">
      <h1 className="display text-[clamp(2.25rem,8vw,3.25rem)]">Shop</h1>
      <p className="mt-2 text-muted">{products.length} products</p>
      <div className="mt-6">
        <CategoryNav />
      </div>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
