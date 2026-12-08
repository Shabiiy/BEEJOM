"use client";

import React, { useState } from "react";
import type { ProductItem } from "@/data/types";
import { useCart } from "./CartContext";
import { MagneticButton } from "./MagneticButton";

export function ProductPurchaseBox({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center rounded-full border border-[#B9AD94] bg-[#FBF7EE]">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="min-h-[44px] min-w-[44px] text-[18px]"
          >
            −
          </button>
          <span className="px-3 text-[15px] font-medium">{qty}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="min-h-[44px] min-w-[44px] text-[18px]"
          >
            +
          </button>
        </div>

        <MagneticButton
          onClick={() => addItem(product, qty)}
          variant="mustard"
          event="Shop"
          trackLabel={`Product Detail Add ${product.slug}`}
        >
          Add to cart
        </MagneticButton>
      </div>
    </div>
  );
}
