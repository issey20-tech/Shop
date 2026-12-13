"use client";

import { MAX_QTY } from "@/lib/cart";

type Props = {
  value: number;
  onChange: (qty: number) => void;
  label: string;
  min?: number;
};

export function QtyStepper({ value, onChange, label, min = 1 }: Props) {
  const btn =
    "inline-flex h-11 w-11 items-center justify-center text-xl font-bold disabled:opacity-35 hover:text-accent";
  return (
    <div className="inline-flex items-center rounded-full border-[1.5px] border-line" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        −
      </button>
      <span className="min-w-8 text-center font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}
