import { site } from "@/site.config";
import type { CartItem } from "@/lib/cart";
import { formatCents, toCents } from "@/lib/money";

export type Fulfilment = "pickup" | "delivery";

export type Customer = {
  name: string;
  phone: string;
  email: string;
  fulfilment: Fulfilment;
  address: string;
  notes: string;
};

export function deliveryCents(fulfilment: Fulfilment, subtotalCents: number): number {
  if (fulfilment !== "delivery") return 0;
  const { fee, freeOver } = site.delivery;
  if (freeOver !== null && subtotalCents >= toCents(freeOver)) return 0;
  return toCents(fee);
}

// Call from an event handler, not while rendering (it uses the clock and Math.random).
export function makeOrderRef(now = new Date()): string {
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${site.orderPrefix}-${yy}${mm}${dd}-${rand}`;
}

export function orderText(ref: string, customer: Customer, items: CartItem[], subtotalCents: number): string {
  const shipping = deliveryCents(customer.fulfilment, subtotalCents);
  const rows = [
    `Order ${ref} for ${site.name}`,
    "",
    ...items.map((i) => `${i.qty} × ${i.product.name}: ${formatCents(i.lineCents)}`),
    "",
    `Subtotal: ${formatCents(subtotalCents)}`,
    customer.fulfilment === "delivery"
      ? `Delivery: ${shipping === 0 ? "free" : formatCents(shipping)}`
      : "Pickup: free",
    `Total: ${formatCents(subtotalCents + shipping)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
  ];
  if (customer.email) rows.push(`Email: ${customer.email}`);
  rows.push(customer.fulfilment === "delivery" ? `Deliver to: ${customer.address}` : "I'll pick up");
  if (customer.notes) rows.push(`Notes: ${customer.notes}`);
  return rows.join("\n");
}

export function whatsappLink(text: string): string | null {
  const number = site.whatsapp.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : null;
}

export function emailLink(ref: string, text: string): string | null {
  if (!site.email) return null;
  const subject = encodeURIComponent(`Order ${ref}`);
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
}
