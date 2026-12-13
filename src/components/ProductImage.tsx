import Image from "next/image";
import { artFor, type Product } from "@/lib/catalog";
import { ProductArt } from "@/components/ProductArt";

// Shows the product photo if there is one, otherwise the illustration.
export function ProductImage({ product, sizes = "(min-width: 768px) 25vw, 50vw" }: { product: Product; sizes?: string }) {
  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={product.name}
        width={800}
        height={800}
        sizes={sizes}
        className="block h-full w-full object-cover"
      />
    );
  }
  return <ProductArt art={artFor(product)} colour={product.colour} label={product.name} />;
}
