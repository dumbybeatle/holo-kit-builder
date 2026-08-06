// Shopify checkout URLs — replace with real product/checkout URLs from Shopify admin
// (Products → your product → Preview/Buy button URL, or a permalink like
// https://your-store.myshopify.com/cart/{variant_id}:1?channel=buy_button)

export type Plan = "basic" | "pro" | "premium";

export const CHECKOUT_URLS: Record<Plan, string> = {
  basic: "https://your-store.myshopify.com/cart/BASIC_VARIANT_ID:1",
  pro: "https://your-store.myshopify.com/cart/PRO_VARIANT_ID:1",
  premium: "https://your-store.myshopify.com/cart/PREMIUM_VARIANT_ID:1",
};

/** Returns a real checkout URL, or null while the Shopify links are placeholders. */
export function getCheckoutUrl(plan: Plan): string | null {
  const url = CHECKOUT_URLS[plan];
  if (!url || url.includes("your-store.myshopify.com") || url.includes("VARIANT_ID")) return null;
  return url;
}

export const COMPANY = {
  name: "[COMPLETEAZĂ] SRL",
  cui: "[COMPLETEAZĂ CUI]",
  regCom: "[COMPLETEAZĂ Nr. Reg. Com.]",
  address: "[COMPLETEAZĂ adresa sediu social]",
  email: "contact@[completeaza].ro",
  phone: "+40 [COMPLETEAZĂ]",
  brand: "Restaurant Marketing Kit România",
};
