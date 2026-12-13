import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allEntries, entryPhotos, formatDate, getEntry, neighbours, photoInfo } from "@/lib/journal";
import { Cover } from "@/components/Cover";
import { Img } from "@/components/Img";
import { Lightbox, ViewButton, type ViewerPhoto } from "@/components/Lightbox";
import { StoryStage, type StagePhoto, type Step } from "@/components/StoryStage";

import { dhivehiTrip } from "@/data/dhivehi";
import "@fontsource/noto-sans-thaana/400.css";

const trip = dhivehiTrip.slug;
const english = trip + "-en";
function story(slug: string) {
  return slug === trip ? dhivehiTrip : getEntry(slug === english ? trip : slug);
}

// Every entry page is built ahead of time; unknown entries show the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return [...allEntries().map((e) => ({ slug: e.slug })), { slug: english }];
}

export async function generateMetadata({ params }: PageProps<"/entry/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = story(slug);
  if (!e) return {};
  const file = e.cover.src.replace(/^\/photos\//, "").replace(/\.[a-z0-9]+$/i, "");
  return {
    title: e.title,
    description: e.summary,
    openGraph: { title: e.title, description: e.summary, images: [`/_photos/${file}-1600.jpg`] },
  };
}

export default async function EntryPage({ params }: PageProps<"/entry/[slug]">) {
  const { slug } = await params;
  const entry = story(slug);
  if (!entry) notFound();
  const { newer, older } = neighbours(entry.slug);
  const next = older ?? newer;

  const photos = entryPhotos(entry);
  const viewer: ViewerPhoto[] = photos.map((p) => ({ ...photoInfo(p.src), src: p.src, alt: p.alt, caption: p.caption }));

  // The pinned photos: the cover first, then each photo of the story once.
  const stage: StagePhoto[] = [];
  const stageIndex = (p: (typeof photos)[number]): number => {
    const found = stage.findIndex((s) => s.src === p.src);
    if (found >= 0) return found;
    const v = photos.findIndex((x) => x.src === p.src);
    stage.push({ ...photoInfo(p.src), src: p.src, alt: p.alt, focus: p.focus, viewer: v >= 0 ? v : undefined });
    return stage.length - 1;
  };

  // Text scrolls over the photo that follows it; each photo then gets a
  // moment of its own with its caption.
  const steps: Step[] = [{ kind: "title", photo: stageIndex(entry.cover) }];
  let pending: string[] = [];
  for (const block of entry.blocks) {
    if ("text" in block) {
      pending.push(block.text);
      continue;
    }
    const group = "photo" in block ? [block.photo] : block.photos;
    group.forEach((p, i) => {
      const k = stageIndex(p);
      if (i === 0) for (const text of pending) steps.push({ kind: "text", text, photo: k });
      if (i === 0) pending = [];
      steps.push({ kind: "photo", caption: p.caption, photo: k });
    });
  }
  const lastPhoto = steps[steps.length - 1].photo;
  for (const text of pending) steps.push({ kind: "text", text, photo: lastPhoto });

  const dv = slug === trip;
  const label = [dv ? "ޑިސެމްބަރު 2025" : formatDate(entry.date), entry.place].filter(Boolean).join(" · ");

  return (
    <Lightbox dv={dv} photos={viewer}>
      {(dv || slug === english) && (
        <a href={`/entry/${dv ? english : trip}/`} lang={dv ? "en" : "dv"} dir={dv ? "ltr" : "rtl"}
          className="absolute right-5 top-24 z-20 rounded-full border border-white/50 bg-black/60 px-4 py-2 text-white sm:right-10">
          {dv ? "English" : "ދިވެހި"}
        </a>
      )}
      <article className={entry.slug === trip ? "bilingual-story" : undefined} lang={dv ? "dv" : undefined} dir={dv ? "rtl" : undefined}>
        <StoryStage dhivehi={dv} photos={stage} steps={steps} title={entry.title} label={label} summary={entry.summary} total={photos.length} />

        {/* Every photo whole and uncropped, to look through afterwards. */}
        <section aria-labelledby="all-photos" className="mx-auto max-w-[1800px] px-5 pt-28 sm:px-8 md:pt-40">
          <div className="flex items-baseline justify-between border-t border-line pt-6">
            <h2 id="all-photos" className="label text-ink">
              {dv ? "ހުރިހާ ފޮޓޯތައް" : "All photographs"}
            </h2>
            <p className="label text-muted">{photos.length}</p>
          </div>
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {photos.map((p, i) => (
              <figure key={p.src} className="mb-4 break-inside-avoid">
                <ViewButton dv={dv} index={i} label={p.alt}>
                  <Img photo={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-opacity hover:opacity-85" />
                </ViewButton>
                <figcaption className="mt-2 flex gap-3 text-[13px] leading-snug text-muted">
                  <span className="tabular-nums text-ink/50">{String(i + 1).padStart(2, "0")}</span>
                  {p.caption && <span>{p.caption}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </article>

      <nav aria-label="More stories" className="mt-32 md:mt-44">
        {next ? (
          <Cover entry={next} as="h2" link kicker={next === older ? "Previous story" : "Next story"} />
        ) : (
          <div className="mx-auto max-w-[1800px] border-t border-line px-5 pt-16 text-center sm:px-8">
            <p className="label text-muted">The end</p>
            <Link href="/" className="display mt-4 inline-block text-4xl hover:text-accent">
              Back to the journal
            </Link>
          </div>
        )}
      </nav>
    </Lightbox>
  );
}
