import { site } from "@/site.config";

// Turn off in site.config.ts (showSampleNotice: false).
export function SampleNotice() {
  if (!site.showSampleNotice) return null;
  return (
    <div className="relative z-40 bg-soft px-4 py-2 text-center text-sm text-muted">Sample journal: the entries are placeholders.</div>
  );
}
