// Store settings. Change these to your own details.
// Everything here shows on the public site, so only put in what customers should see.

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  orderPrefix: string;
  email: string;
  whatsapp: string;
  pickup: { enabled: boolean; note: string };
  delivery: { enabled: boolean; fee: number; freeOver: number | null; note: string };
  payment: { instructions: string; payId: string; bankDetails: string };
  returnsPolicy: string;
  showSampleNotice: boolean;
};

export const site: SiteConfig = {
  name: "Shopfront",
  // One line under the store name on the home page.
  tagline: "Fragrance, skincare and home goods. Pick up locally or get it delivered.",
  // Used by search engines and link previews.
  description:
    "Fragrance, skincare, candles and gift sets. Order online, pick up locally or get it delivered.",

  // Order numbers look like SF-261213-4821.
  orderPrefix: "SF",

  // Where orders are sent. Leave whatsapp empty ("") to offer email only.
  // WhatsApp number in international format, digits only: 0412 345 678 -> "61412345678".
  email: "orders@example.com",
  whatsapp: "",

  pickup: {
    enabled: true,
    note: "Free. We'll message you a pickup time and address.",
  },
  delivery: {
    enabled: true,
    fee: 10, // dollars
    freeOver: 100, // free delivery when the order is this much or more; null to turn off
    note: "Australia-wide, usually 3–7 business days.",
  },

  payment: {
    // Shown after a customer sends their order.
    instructions:
      "Pay by PayID or bank transfer once we confirm your order. Use your order number as the reference.",
    payId: "", // e.g. the mobile number or email you registered for PayID
    bankDetails: "", // e.g. "BSB 000-000, Account 12345678, Name: Your Business"
  },

  returnsPolicy:
    "If something arrives damaged or isn't what you ordered, message us within 7 days with your order number and a photo and we'll make it right.",

  // A thin bar at the top saying the products are samples. Set to false when you go live.
  showSampleNotice: true,
};
