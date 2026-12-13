// Prices are stored in dollars in products.ts but added up in cents,
// so totals never pick up floating-point rounding errors.

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });

export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}

export function formatCents(cents: number): string {
  return aud.format(cents / 100);
}

export function formatDollars(dollars: number): string {
  return formatCents(toCents(dollars));
}

// "$100" instead of "$100.00" for round amounts, for fees and thresholds in sentences.
const audWhole = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

export function formatAmount(dollars: number): string {
  return Number.isInteger(dollars) ? audWhole.format(dollars) : formatDollars(dollars);
}
