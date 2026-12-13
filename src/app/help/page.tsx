import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/site.config";
import { formatAmount } from "@/lib/money";

export const metadata: Metadata = { title: "Help" };

export default function HelpPage() {
  const sendBy = site.whatsapp ? "WhatsApp or email" : "email";
  const { delivery, pickup, payment } = site;

  const sections = [
    {
      title: "How to order",
      body: [
        "Add products to your cart, then go to checkout and fill in your details.",
        `Checkout opens ${sendBy} with your order written out. Press send, and we'll reply to confirm stock and timing.`,
      ],
    },
    pickup.enabled && { title: "Pickup", body: [pickup.note] },
    delivery.enabled && {
      title: "Delivery",
      body: [
        `${formatAmount(delivery.fee)} per order${delivery.freeOver !== null ? `, free on orders of ${formatAmount(delivery.freeOver)} or more` : ""}.`,
        delivery.note,
      ],
    },
    {
      title: "Payment",
      body: [
        payment.instructions,
        payment.payId && `PayID: ${payment.payId}`,
        payment.bankDetails,
      ].filter(Boolean) as string[],
    },
    { title: "Returns", body: [site.returnsPolicy] },
  ].filter(Boolean) as { title: string; body: string[] }[];

  return (
    <div className="wrap py-10">
      <h1 className="display text-[clamp(2.25rem,8vw,3.25rem)]">Help</h1>
      <div className="mt-8 max-w-2xl divide-y divide-line border-y border-line">
        {sections.map((s) => (
          <section key={s.title} className="py-6">
            <h2 className="text-xl font-bold">{s.title}</h2>
            {s.body.map((line) => (
              <p key={line} className="mt-2 text-muted">
                {line}
              </p>
            ))}
          </section>
        ))}
        <section className="py-6">
          <h2 className="text-xl font-bold">Contact</h2>
          {site.email && <p className="mt-2 text-muted break-words">Email: {site.email}</p>}
          {site.whatsapp && <p className="mt-2 text-muted">WhatsApp: +{site.whatsapp.replace(/\D/g, "")}</p>}
        </section>
      </div>
      <Link href="/shop/" className="btn btn-primary mt-8">
        Go to the shop
      </Link>
    </div>
  );
}
