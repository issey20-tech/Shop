# Shopfront: a Next.js shop starter

A small online shop built with Next.js and React. Customers browse products, add them to a cart and send the order to you by WhatsApp or email. They pay by PayID or bank transfer after you confirm. There are no monthly fees and no payment processor to set up.

Pages: home, shop, one page per category, one page per product, cart, checkout and help.

## Make it yours

You can do all of this in GitHub from a phone browser: open a file, tap the pencil icon, edit, then tap **Commit changes**. Each commit rebuilds the live site in about a minute.

1. **Store details**: `src/site.config.ts` has your shop name, tagline, order email, WhatsApp number, pickup and delivery options, delivery fee, PayID and returns policy.
2. **Products**: `src/data/products.ts` holds the categories and products. Copy an existing product block to add one. Prices are in dollars, like `49.95`.
3. **Photos**: upload square photos to `public/products/`, then add `image: "/products/your-photo.jpg"` to the product. Products without a photo get a simple drawing in their `colour`.
4. **Go live**: set `showSampleNotice: false` in `src/site.config.ts` to remove the "Demo store" bar.

## How orders work

- The cart is saved in the customer's browser, so there's no database.
- At checkout the customer enters their details and picks pickup or delivery. The site writes out the order with an order number, such as `SF-261213-4821`, and opens WhatsApp or their email app with the order filled in.
- You reply to confirm, and they pay by PayID or bank transfer using the order number as the reference.

## Hosting

The site builds as a static export (`output: "export"` in `next.config.ts`): plain HTML, CSS and JavaScript in the `out/` folder.

- **Netlify (free)**: the free plan allows commercial sites. `netlify.toml` is already set up: it builds with `npm run build` and publishes `out`. Connect the GitHub repository in Netlify and deploy.
- **Vercel**: the free Hobby plan is for non-commercial use only, so a shop needs the Pro plan.
- Cloudflare Pages or GitHub Pages can also host the `out/` folder.

## Run it on a computer

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm run lint
```

## Later: card payments

The static site has no server code. To take cards online (for example with Stripe Checkout), the site needs a small server route that creates the payment session:

1. Remove `output`, `trailingSlash` and `images` from `next.config.ts`.
2. Add a route handler such as `src/app/api/checkout/route.ts` that creates the session with your secret key. Keep the key in a hosting environment variable, never in the code.
3. Change `netlify.toml` to publish `.next` and remove `NETLIFY_NEXT_PLUGIN_SKIP`, or host on Vercel Pro.

Built with Next.js 16, React 19, Tailwind CSS 4 and the Archivo font (via Fontsource).
