// The cart lives in the visitor's browser (localStorage), so the shop needs no server or database.
// Only import this from client components.

import { useMemo, useSyncExternalStore } from "react";
import { getProduct, type Product } from "@/lib/catalog";
import { toCents } from "@/lib/money";

export type CartLine = { slug: string; qty: number };
export type CartItem = { product: Product; qty: number; lineCents: number };

const KEY = "shopfront-cart-v1";
export const MAX_QTY = 99;
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
let storageBound = false;
const listeners = new Set<() => void>();

function clamp(qty: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.floor(qty)));
}

// Keep only lines for products that still exist and can be bought.
function clean(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return EMPTY;
  const out: CartLine[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const { slug, qty } = item as { slug?: unknown; qty?: unknown };
    if (typeof slug !== "string" || typeof qty !== "number" || !Number.isFinite(qty)) continue;
    const product = getProduct(slug);
    if (!product || product.soldOut || out.some((l) => l.slug === slug)) continue;
    out.push({ slug, qty: clamp(qty) });
  }
  return out;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    lines = raw ? clean(JSON.parse(raw)) : EMPTY;
  } catch {
    lines = EMPTY;
  }
}

function save(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (private mode, blocked): the cart still works for this visit.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  if (!storageBound) {
    storageBound = true;
    // Keep carts in sync across tabs.
    window.addEventListener("storage", (event) => {
      if (event.key !== KEY) return;
      loaded = false;
      load();
      listeners.forEach((l) => l());
    });
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function getSnapshot() {
  load();
  return lines;
}

function getServerSnapshot() {
  return EMPTY;
}

export const cart = {
  add(slug: string, qty = 1) {
    load();
    const existing = lines.find((l) => l.slug === slug);
    save(
      existing
        ? lines.map((l) => (l.slug === slug ? { ...l, qty: clamp(l.qty + qty) } : l))
        : [...lines, { slug, qty: clamp(qty) }],
    );
  },
  setQty(slug: string, qty: number) {
    load();
    if (qty < 1) return cart.remove(slug);
    save(lines.map((l) => (l.slug === slug ? { ...l, qty: clamp(qty) } : l)));
  },
  remove(slug: string) {
    load();
    save(lines.filter((l) => l.slug !== slug));
  },
  clear() {
    save(EMPTY);
  },
};

export function useCartLines(): CartLine[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useCart() {
  const current = useCartLines();
  return useMemo(() => {
    const items: CartItem[] = [];
    for (const line of current) {
      const product = getProduct(line.slug);
      if (!product) continue;
      items.push({ product, qty: line.qty, lineCents: toCents(product.price) * line.qty });
    }
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotalCents = items.reduce((n, i) => n + i.lineCents, 0);
    return { items, count, subtotalCents };
  }, [current]);
}
