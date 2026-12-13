import { site } from "@/site.config";

// Turn off in site.config.ts (showSampleNotice: false) when your own photos are in.
export function SampleNotice() {
  if (!site.showSampleNotice) return null;
  return (
    <div className="bg-soft px-4 py-2 text-center text-sm text-muted">
      Sample journal: the entries and pictures are placeholders.
    </div>
  );
}
