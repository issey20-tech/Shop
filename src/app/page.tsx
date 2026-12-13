import { allEntries, entryPhotos, formatDate, photoInfo } from "@/lib/journal";
import { dhivehiTrip } from "@/data/dhivehi";
import { JournalHome } from "@/components/JournalHome";
import "@fontsource-variable/fraunces/full-italic.css";
import "./home.css";

// Match the two editions by the original photograph, even if their order changes.
export default function Home() {
  const localized = new Map(entryPhotos(dhivehiTrip).map((p) => [p.src, p]));
  const stories = allEntries().map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    date: formatDate(entry.date),
    dateDv: new Intl.DateTimeFormat("dv-MV", { year: "numeric" }).format(
      new Date(entry.date + (entry.date.length === 7 ? "-01" : "")),
    ),
    titleDv: entry.slug === dhivehiTrip.slug ? dhivehiTrip.title : undefined,
    photos: entryPhotos(entry).map((p) => ({
      ...photoInfo(p.src), ...p, dv: localized.get(p.src),
    })),
  }));
  return <JournalHome stories={stories} />;
}
