import type { ProductItem } from "@/data/types";

export interface CartLineItem {
  product: ProductItem;
  quantity: number;
}

export interface CommerceAdapter {
  provider: "stub" | "shopify";
  createCheckoutSession: (items: CartLineItem[]) => Promise<{
    ok: boolean;
    checkoutUrl?: string;
    referenceId: string;
    message: string;
  }>;
}

/**
 * Headless commerce adapter — currently uses the local stub API,
 * ready to swap for Shopify Storefront API or Medusa without touching UI.
 */
export const commerceAdapter: CommerceAdapter = {
  provider: "stub",
  async createCheckoutSession(items) {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({
          slug: i.product.slug,
          name: i.product.name,
          category: i.product.categorySlug,
          quantity: i.quantity,
        })),
      }),
    });
    if (!res.ok) {
      throw new Error("Unable to start checkout enquiry");
    }
    return res.json();
  },
};
