// Your categories and products. Edit, add or remove entries, then commit.
//
// slug:        a unique short name with lowercase letters, numbers and dashes.
//              It becomes the web address, e.g. /product/amber-dusk-50ml/
// price:       in dollars, e.g. 49.95
// image:       optional photo path, e.g. "/products/amber-dusk.jpg" (upload the photo to public/products/).
//              Without a photo, the shop draws a simple illustration in `colour`.
// featured:    true shows the product on the home page.
// soldOut:     true keeps the product visible but stops it being added to the cart.

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  // Which illustration to draw for products in this category that have no photo.
  art: "bottle" | "jar" | "candle" | "box";
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  description: string;
  details?: string[];
  image?: string;
  colour?: string;
  featured?: boolean;
  soldOut?: boolean;
};

export const categories: Category[] = [
  { slug: "fragrance", name: "Fragrance", blurb: "Eau de parfum and body mists", art: "bottle" },
  { slug: "skincare", name: "Skincare", blurb: "Cleansers, serums and creams", art: "jar" },
  { slug: "home", name: "Home", blurb: "Candles and diffusers", art: "candle" },
  { slug: "gifts", name: "Gift sets", blurb: "Bundles ready to give", art: "box" },
];

export const products: Product[] = [
  {
    slug: "amber-dusk-50ml",
    name: "Amber Dusk Eau de Parfum 50 ml",
    category: "fragrance",
    price: 89,
    description: "Warm amber and vanilla with a dry cedar base. Long-lasting and easy to wear in the evening.",
    details: ["50 ml spray bottle", "Notes: amber, vanilla, cedarwood", "Lasts 6–8 hours"],
    colour: "#b8612e",
    featured: true,
  },
  {
    slug: "citrus-grove-50ml",
    name: "Citrus Grove Eau de Parfum 50 ml",
    category: "fragrance",
    price: 79,
    description: "Bright bergamot and mandarin over a soft musk. A fresh everyday scent.",
    details: ["50 ml spray bottle", "Notes: bergamot, mandarin, white musk"],
    colour: "#d49a1c",
  },
  {
    slug: "rose-oud-100ml",
    name: "Rose & Oud Eau de Parfum 100 ml",
    category: "fragrance",
    price: 129,
    description: "Deep rose with smoky oud and saffron. Rich, bold and made for cooler nights.",
    details: ["100 ml spray bottle", "Notes: rose, oud, saffron"],
    colour: "#7d2236",
    featured: true,
  },
  {
    slug: "white-musk-mist-150ml",
    name: "White Musk Body Mist 150 ml",
    category: "fragrance",
    price: 29.95,
    description: "A light, clean musk to spray after showering or through the day.",
    details: ["150 ml spray", "Light, everyday strength"],
    colour: "#8a939c",
  },
  {
    slug: "gel-cleanser-200ml",
    name: "Gentle Gel Cleanser 200 ml",
    category: "skincare",
    price: 24,
    description: "A low-foam gel that cleans without leaving skin tight. Fragrance free.",
    details: ["200 ml pump bottle", "Fragrance free", "Morning and night"],
    colour: "#5e9a92",
  },
  {
    slug: "hydrating-serum-30ml",
    name: "Hydrating Serum 30 ml",
    category: "skincare",
    price: 45,
    description: "A lightweight serum with hyaluronic acid to help skin hold moisture.",
    details: ["30 ml dropper bottle", "Apply before moisturiser"],
    colour: "#33607e",
    featured: true,
  },
  {
    slug: "night-cream-50ml",
    name: "Night Cream 50 ml",
    category: "skincare",
    price: 38,
    description: "A rich cream for overnight moisture. Absorbs without feeling greasy.",
    details: ["50 ml jar", "Use at night"],
    colour: "#45436f",
  },
  {
    slug: "sandalwood-candle-300g",
    name: "Sandalwood Soy Candle 300 g",
    category: "home",
    price: 39,
    description: "Hand-poured soy wax with sandalwood and a hint of smoke. Cotton wick.",
    details: ["300 g, about 50 hours burn time", "Soy wax, cotton wick"],
    colour: "#6f5238",
    featured: true,
  },
  {
    slug: "fig-leaf-diffuser-200ml",
    name: "Fig Leaf Reed Diffuser 200 ml",
    category: "home",
    price: 42,
    description: "Green fig leaf and coconut water. Scents a room for about three months.",
    details: ["200 ml with 8 reeds", "Lasts about 3 months"],
    colour: "#4e6b3d",
  },
  {
    slug: "discovery-set",
    name: "Fragrance Discovery Set, 5 × 2 ml",
    category: "gifts",
    price: 35,
    description: "Try five of our perfumes before choosing a full bottle.",
    details: ["Five 2 ml sprays", "Comes in a gift box"],
    colour: "#262626",
    featured: true,
  },
  {
    slug: "pamper-box",
    name: "Pamper Gift Box",
    category: "gifts",
    price: 99,
    description: "Cleanser, serum, a candle and a body mist, packed in a keepsake box.",
    details: ["Four full-size products", "Gift card included"],
    colour: "#a8323e",
    soldOut: true,
  },
];
