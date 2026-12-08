"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { ProductItem } from "@/data/types";
import { useCart } from "./CartContext";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col justify-between rounded-[4px] bg-[#FBF7EE] p-3 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(42,29,16,0.08)]">
      <Link href={`/store/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-[3px]">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 31vw, 23vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
          />
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="text-[11px] uppercase tracking-[0.14em] text-[#65724A]">
            {product.categoryName}
          </div>
          <div>
            {product.isNamePlaceholder ? (
              <span className="placeholder-tag text-[15px]">{product.name}</span>
            ) : (
              <h3 className="font-serif text-[22px] text-[#2F4728]">{product.name}</h3>
            )}
          </div>
          <div>
            {product.isPricePlaceholder ? (
              <span className="placeholder-tag text-[14px]">{product.priceDisplay}</span>
            ) : (
              <span className="text-[14px] font-medium">{product.priceDisplay}</span>
            )}
          </div>
        </div>
      </Link>

      <div className="mt-3 flex items-center justify-between border-t border-[#B9AD94]/35 pt-2.5">
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#5A2525] transition-colors hover:text-[#2F4728]"
        >
          <span>Add to cart</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
        <Link
          href={`/store/${product.slug}`}
          className="inline-flex min-h-[44px] items-center text-[13px] text-[#40342D]/75 underline decoration-[#B9AD94] underline-offset-4 hover:text-[#2F4728]"
        >
          Story
        </Link>
      </div>
    </article>
  );
}
