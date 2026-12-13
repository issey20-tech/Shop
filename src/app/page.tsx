import { site } from "@/site.config";
import { allEntries } from "@/lib/journal";
import { EntryCard } from "@/components/EntryCard";

export default function Home() {
  const [latest, ...rest] = allEntries();

  return (
    <div className="wrap pt-10 md:pt-14">
      <p className="max-w-xl text-lg text-muted">{site.tagline}</p>

      {latest ? (
        <div className="mt-8">
          <EntryCard entry={latest} large />
        </div>
      ) : (
        <p className="mt-10">No entries yet. Add your first one in src/data/entries.ts.</p>
      )}

      {rest.length > 0 && (
        <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-line pt-12 md:grid-cols-2">
          {rest.map((e) => (
            <EntryCard key={e.slug} entry={e} />
          ))}
        </div>
      )}
    </div>
  );
}
