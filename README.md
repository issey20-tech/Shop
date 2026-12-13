# Field Notes: a photo journal

A photo journal built with Next.js. Each story opens on a full-screen cover photo, then runs its photos uncropped at their own shape, with short notes between them. Tap any photo to view it full screen and swipe or use the arrow keys to move through the set. The homepage opens each story directly in English or Dhivehi. The former archive and about links now go to the homepage.

## Add a story

You can do all of this in GitHub from a phone browser. Each commit rebuilds the live site in about a minute.

1. **Photos**: upload them to the `photos/` folder, straight from your phone. No need to resize: before each build, `scripts/photos.mjs` makes web-sized copies, turns them the right way up and removes hidden data such as GPS location. Only those copies are published; the originals in `photos/` never are.
2. **Story**: in `src/data/entries.ts`, copy the existing entry and change it. `blocks` lists what appears from top to bottom: a paragraph of text, one photo, or two photos side by side. Point each photo at its file, e.g. `src: "/photos/my-photo.jpg"`, and write a short `alt` description for people using screen readers.
3. **Cover**: `cover` is the full-screen photo at the top. The two bilingual essays have custom covers and chapters in `src/components/PhotoEssay.tsx`. New entries use the standard sequence of text and photographs. If a screen crops off the important part of a photo, set its `focus`, e.g. `"60% 50%"` (across, down).

## Your details

`src/site.config.ts` has the journal’s name, byline and description. Previous profile settings are retained in the source and no longer appear on a separate page.

## Hosting

The site builds as a static export (`output: "export"` in `next.config.ts`): plain HTML, CSS and JavaScript in the `out/` folder, so it can be hosted free.

- **Netlify**: `netlify.toml` is already set up. Connect the GitHub repository in Netlify and deploy.
- **Vercel** (free Hobby plan is fine for a personal journal), Cloudflare Pages or GitHub Pages also work.

## Run it on a computer

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run photos  # prepare photos only (dev and build do this for you)
npm run build   # static site in out/
npm run lint
```

Built with Next.js 16, React 19, Tailwind CSS 4, sharp for the photos, and the Fraunces and Archivo fonts (via Fontsource).
