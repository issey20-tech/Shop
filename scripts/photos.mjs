// Prepares the photos in photos/ for the website. Runs on its own before every build.
//
// For each photo it writes web-sized copies to public/_photos/ (the only copies
// the site serves), turned the right way up and with all hidden metadata removed,
// such as GPS location and camera details. It also records each photo's size and a
// tiny blurred preview in src/data/photo-info.json.
//
// The originals in photos/ are never published.

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "photos";
const OUT = "public/_photos";
const INFO = "src/data/photo-info.json";
// Keep in step with deviceSizes in next.config.ts and src/lib/image-loader.ts.
const WIDTHS = [640, 1080, 1600, 2400];
const PHOTO = /\.(jpe?g|png|webp|heic|heif|avif|tiff?)$/i;

async function newer(src, out) {
  try {
    const [a, b] = await Promise.all([fs.stat(src), fs.stat(out)]);
    return b.mtimeMs >= a.mtimeMs;
  } catch {
    return false;
  }
}

await fs.mkdir(OUT, { recursive: true });
const files = (await fs.readdir(SRC)).filter((f) => PHOTO.test(f)).sort();
const info = {};

for (const file of files) {
  const src = path.join(SRC, file);
  const base = file.replace(PHOTO, "");
  const meta = await sharp(src).metadata();
  const turned = (meta.orientation ?? 1) >= 5;
  const width = turned ? meta.height : meta.width;
  const height = turned ? meta.width : meta.height;

  for (const w of WIDTHS) {
    const out = path.join(OUT, `${base}-${w}.jpg`);
    if (await newer(src, out)) continue;
    await sharp(src)
      .rotate()
      .resize({ width: Math.min(w, width), withoutEnlargement: true })
      .jpeg({ quality: w <= 1080 ? 80 : 84, progressive: true, mozjpeg: true })
      .toFile(out); // sharp writes no metadata unless asked, so GPS and camera data are dropped
  }

  const tiny = await sharp(src).rotate().resize(20).jpeg({ quality: 60 }).toBuffer();
  info[`/photos/${file}`] = {
    file: base,
    width,
    height,
    blur: `data:image/jpeg;base64,${tiny.toString("base64")}`,
  };
}

await fs.writeFile(INFO, JSON.stringify(info, null, 2) + "\n");
console.log(`Photos ready: ${files.length}`);
