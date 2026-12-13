import { categories, products, type Category, type Product } from "@/data/products";

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function productsIn(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export function featuredProducts(): Product[] {
  const picked = products.filter((p) => p.featured);
  return picked.length > 0 ? picked : products.slice(0, 4);
}

export function artFor(product: Product): Category["art"] {
  return getCategory(product.category)?.art ?? "box";
}

export { categories, products };
export type { Category, Product };
