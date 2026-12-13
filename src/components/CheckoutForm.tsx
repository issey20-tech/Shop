"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { site } from "@/site.config";
import { cart, useCart } from "@/lib/cart";
import { formatAmount, formatCents, toCents } from "@/lib/money";
import {
  deliveryCents,
  emailLink,
  makeOrderRef,
  orderText,
  whatsappLink,
  type Customer,
  type Fulfilment,
} from "@/lib/order";

type Placed = { ref: string; text: string; totalCents: number };

const startFulfilment: Fulfilment = site.pickup.enabled || !site.delivery.enabled ? "pickup" : "delivery";

export function CheckoutForm() {
  const { items, subtotalCents } = useCart();
  const [customer, setCustomer] = useState<Customer>({
    name: "",
    phone: "",
    email: "",
    fulfilment: startFulfilment,
    address: "",
    notes: "",
  });
  const [placed, setPlaced] = useState<Placed | null>(null);

  if (placed) return <SendOrder placed={placed} />;

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-soft p-8 text-center">
        <p className="text-lg font-semibold">Your cart is empty.</p>
        <Link href="/shop/" className="btn btn-primary mt-5">
          Browse the shop
        </Link>
      </div>
    );
  }

  const shippingCents = deliveryCents(customer.fulfilment, subtotalCents);
  const totalCents = subtotalCents + shippingCents;
  const freeOverCents = site.delivery.freeOver === null ? null : toCents(site.delivery.freeOver);
  const isDelivery = customer.fulfilment === "delivery";

  const update = (key: keyof Customer) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setCustomer((c) => ({ ...c, [key]: e.target.value }));

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean: Customer = {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      email: customer.email.trim(),
      fulfilment: customer.fulfilment,
      address: isDelivery ? customer.address.trim() : "",
      notes: customer.notes.trim(),
    };
    const ref = makeOrderRef();
    setPlaced({ ref, text: orderText(ref, clean, items, subtotalCents), totalCents });
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
      <form onSubmit={submit} className="space-y-6 lg:order-1">
        <fieldset className="space-y-4">
          <legend className="text-xl font-bold">Your details</legend>
          <Field label="Name" htmlFor="name">
            <input id="name" className="field" required autoComplete="name" value={customer.name} onChange={update("name")} />
          </Field>
          <Field label="Mobile" htmlFor="phone">
            <input id="phone" className="field" required type="tel" autoComplete="tel" value={customer.phone} onChange={update("phone")} />
          </Field>
          <Field label="Email (optional)" htmlFor="email">
            <input id="email" className="field" type="email" autoComplete="email" value={customer.email} onChange={update("email")} />
          </Field>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-xl font-bold">Pickup or delivery</legend>
          {site.pickup.enabled && (
            <Choice
              checked={!isDelivery}
              onSelect={() => setCustomer((c) => ({ ...c, fulfilment: "pickup" }))}
              title="Pick up"
              note={site.pickup.note}
            />
          )}
          {site.delivery.enabled && (
            <Choice
              checked={isDelivery}
              onSelect={() => setCustomer((c) => ({ ...c, fulfilment: "delivery" }))}
              title={`Delivery: ${shippingCents === 0 && isDelivery ? "free" : formatAmount(site.delivery.fee)}`}
              note={site.delivery.note}
            />
          )}
          {isDelivery && (
            <Field label="Delivery address" htmlFor="address">
              <textarea id="address" className="field" rows={3} required autoComplete="street-address" value={customer.address} onChange={update("address")} />
            </Field>
          )}
        </fieldset>

        <Field label="Notes (optional)" htmlFor="notes">
          <textarea id="notes" className="field" rows={3} value={customer.notes} onChange={update("notes")} />
        </Field>

        <button type="submit" className="btn btn-primary w-full">
          Review and send order · {formatCents(totalCents)}
        </button>
        <p className="text-sm text-muted">
          Next you&apos;ll send the order to us{site.whatsapp ? " by WhatsApp or email" : " by email"}. Nothing is charged online.
        </p>
      </form>

      <aside className="h-fit rounded-2xl bg-soft p-6 lg:order-2">
        <p className="text-xl font-bold">Order summary</p>
        <ul className="mt-4 space-y-3">
          {items.map((i) => (
            <li key={i.product.slug} className="flex justify-between gap-4">
              <span className="min-w-0">
                {i.qty} × {i.product.name}
              </span>
              <span className="shrink-0 tabular-nums">{formatCents(i.lineCents)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-2 border-t border-line pt-4">
          <Row label="Subtotal" value={formatCents(subtotalCents)} />
          <Row label={isDelivery ? "Delivery" : "Pickup"} value={shippingCents === 0 ? "Free" : formatCents(shippingCents)} />
          <Row label="Total" value={formatCents(totalCents)} strong />
        </dl>
        {isDelivery && freeOverCents !== null && subtotalCents < freeOverCents && (
          <p className="mt-3 text-sm text-muted">
            Spend {formatCents(freeOverCents - subtotalCents)} more for free delivery.
          </p>
        )}
        <Link href="/cart/" className="mt-4 inline-block text-sm font-semibold underline underline-offset-2 hover:text-accent">
          Edit cart
        </Link>
      </aside>
    </div>
  );
}

function SendOrder({ placed }: { placed: Placed }) {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const wa = whatsappLink(placed.text);
  const mail = emailLink(placed.ref, placed.text);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(placed.text);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <div className="max-w-2xl">
      <p className="text-lg">
        Order <strong>{placed.ref}</strong> · Total <strong>{formatCents(placed.totalCents)}</strong>
      </p>
      <div className="mt-4 rounded-2xl border-[1.5px] border-accent p-5">
        <p className="font-bold">Your order isn&apos;t placed until you send it.</p>
        <p className="mt-1 text-muted">
          Tap a button to open {wa ? "WhatsApp or your email app" : "your email app"} with the order filled in, then press send.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Send by WhatsApp
            </a>
          )}
          {mail && (
            <a href={mail} className={wa ? "btn btn-ghost" : "btn btn-primary"}>
              Send by email
            </a>
          )}
          <button type="button" onClick={copyText} className="btn btn-ghost">
            {copy === "copied" ? "Copied" : "Copy order"}
          </button>
        </div>
        {site.email && <p className="mt-4 text-sm text-muted">Our email: {site.email}</p>}
        {copy === "failed" && <p className="mt-2 text-sm text-accent">Couldn&apos;t copy. Select the text below instead.</p>}
      </div>

      <pre className="mt-6 whitespace-pre-wrap rounded-2xl bg-soft p-5 font-sans text-[15px] leading-relaxed">{placed.text}</pre>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Payment</h2>
        <p className="mt-2">{site.payment.instructions}</p>
        {site.payment.payId && <p className="mt-2">PayID: {site.payment.payId}</p>}
        {site.payment.bankDetails && <p className="mt-1">{site.payment.bankDetails}</p>}
        <p className="mt-1">Reference: {placed.ref}</p>
      </section>

      <Link href="/" onClick={() => cart.clear()} className="btn btn-ghost mt-8">
        I&apos;ve sent it. Clear my cart
      </Link>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

function Choice({ checked, onSelect, title, note }: { checked: boolean; onSelect: () => void; title: string; note: string }) {
  return (
    <label
      className={`flex cursor-pointer gap-3 rounded-2xl border-[1.5px] p-4 ${checked ? "border-ink" : "border-line"}`}
    >
      <input type="radio" name="fulfilment" checked={checked} onChange={onSelect} className="mt-1 h-5 w-5 accent-[var(--accent)]" />
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-muted">{note}</span>
      </span>
    </label>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between ${strong ? "text-lg font-bold" : ""}`}>
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
