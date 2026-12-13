import { site } from "@/site.config";

// Turn off in site.config.ts (showSampleNotice: false) when your real products are in.
export function SampleNotice() {
  if (!site.showSampleNotice) return null;
  return (
    <div className="bg-soft px-4 py-2 text-center text-sm text-muted">
      Demo store: the products and prices are samples.
    </div>
  );
}
