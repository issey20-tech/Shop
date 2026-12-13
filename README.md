# Island to the Mountains: a photo journal

A simple photo journal built with Next.js. Each entry has a date, a place, a few photos and some short notes. Pages: home (newest entry first), one page per entry, an archive by year, and an about page. It has light and dark modes and works on phones.

## Make it yours

You can do all of this in GitHub from a phone browser: open a file, tap the pencil icon, edit, then tap **Commit changes**. Each commit rebuilds the live site in about a minute.

1. **Your details**: `src/site.config.ts` has the journal's name, your name, the tagline, the About page text, and optional email and Instagram links.
2. **Photos**: upload them to `public/photos/`. Phone photos are fine, but shrink them to about 2000 pixels on the long side first so pages load quickly.
3. **Entries**: `src/data/entries.ts` holds the entries. Copy an existing entry to add one. Inside an entry, `blocks` lists what appears from top to bottom: a paragraph of text, one photo, or two photos side by side. Point each photo at its file, e.g. `src: "/photos/first-frost-1.jpg"`, and write a short `alt` description for people using screen readers.
4. **Go live**: delete the sample entries and set `showSampleNotice: false` in `src/site.config.ts`.

Photos without a `src` show a drawn sample picture in the style named by `scene`, so the site looks complete before your photos are in.

## Hosting

The site builds as a static export (`output: "export"` in `next.config.ts`): plain HTML, CSS and JavaScript in the `out/` folder, so it can be hosted free.

- **Netlify**: `netlify.toml` is already set up. Connect the GitHub repository in Netlify and deploy.
- **Vercel** (free Hobby plan is fine for a personal journal), Cloudflare Pages or GitHub Pages also work.

## Run it on a computer

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm run lint
```

Built with Next.js 16, React 19, Tailwind CSS 4, and the Fraunces and Archivo fonts (via Fontsource).
