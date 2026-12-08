"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash2 } from "lucide-react";
import { useCart } from "./CartContext";
import { commerceAdapter } from "@/lib/commerce";
import { trackCtaClick } from "@/lib/analytics";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, clearCart } = useCart();
  const [status, setStatus] = useState<{ type: "idle" | "submitting" | "done" | "error"; msg?: string }>({
    type: "idle",
  });

  const handleCheckout = async () => {
    setStatus({ type: "submitting" });
    trackCtaClick({ event: "Shop", label: "Cart Checkout Enquiry", meta: { count: items.length } });
    try {
      const res = await commerceAdapter.createCheckoutSession(items);
      setStatus({
        type: "done",
        msg: `${res.message} Reference: ${res.referenceId}`,
      });
      clearCart();
    } catch {
      setStatus({ type: "error", msg: "Could not complete basket request. Please try again." });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#2A1D10]/45 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping basket"
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col bg-[#F6F0E4] text-[#40342D] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#B9AD94]/50 px-6 py-5">
              <h2 className="font-serif text-[30px] font-medium text-[#2F4728]">Your basket</h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close basket"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#B9AD94] text-[#2F4728]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {status.type === "done" && (
                <div className="mb-4 rounded-[4px] border border-[#2F4728]/30 bg-[#FBF7EE] p-4 text-[14px] text-[#2F4728]">
                  {status.msg}
                </div>
              )}
              {status.type === "error" && (
                <div className="mb-4 rounded-[4px] border border-[#5A2525]/30 bg-[#FBF7EE] p-4 text-[14px] text-[#5A2525]">
                  {status.msg}
                </div>
              )}

              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-serif text-[26px] text-[#2F4728]">Nothing in your basket yet.</p>
                  <p className="mt-2 text-[14px] text-[#40342D]/75">
                    Explore farm food, handwoven cloth and earthen pottery.
                  </p>
                  <Link
                    href="/store"
                    onClick={closeCart}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#2F4728] px-6 text-[15px] font-semibold text-white"
                  >
                    Browse the store →
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.slug}
                      className="flex gap-4 rounded-[4px] bg-[#FBF7EE] p-3"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[4px]">
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="text-[12px] uppercase tracking-[0.14em] text-[#B56545]">
                            {product.categoryName}
                          </div>
                          <div className="mt-0.5 font-medium">
                            {product.isNamePlaceholder ? (
                              <span className="placeholder-tag">{product.name}</span>
                            ) : (
                              product.name
                            )}
                          </div>
                          <div className="mt-1 text-[13px]">
                            {product.isPricePlaceholder ? (
                              <span className="placeholder-tag">{product.priceDisplay}</span>
                            ) : (
                              product.priceDisplay
                            )}
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#B9AD94]">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQty(product.slug, quantity - 1)}
                              className="min-h-[36px] min-w-[36px] px-2 text-center"
                            >
                              −
                            </button>
                            <span className="px-2 text-[13px] font-medium">{quantity}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQty(product.slug, quantity + 1)}
                              className="min-h-[36px] min-w-[36px] px-2 text-center"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.slug)}
                            aria-label={`Remove ${product.name}`}
                            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center text-[#5A2525]/75 hover:text-[#5A2525]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#B9AD94]/50 bg-[#EDE4D0] p-6">
                <p className="mb-3 text-[13px] text-[#40342D]/80">
                  Shipping &amp; returns: <span className="placeholder-tag">[POLICY]</span>. Headless Shopify adapter ready.
                </p>
                <button
                  type="button"
                  disabled={status.type === "submitting"}
                  onClick={handleCheckout}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#D7A62A] px-6 text-[15px] font-semibold text-[#2A1D10] transition-colors hover:bg-[#C6951D] disabled:opacity-60"
                >
                  {status.type === "submitting" ? "Sending..." : "Proceed to checkout →"}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
