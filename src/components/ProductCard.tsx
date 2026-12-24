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
    <article className="group flex flex-col justify-between overflow-hidden rounded-[8px] bg-[#FBF7EE] p-3.5 shadow-[0_8px_24px_rgba(42,29,16,0.06)] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(42,29,16,0.12)]">
      <Link href={`/store/${product.slug}`} className="block">
        <div className="relative aspect-[4/4.2] overflow-hidden rounded-[6px] bg-[#EDE4D0]">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1C140E]/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
        <div className="mt-3.5 space-y-1.5 px-1">
          <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#65724A]">
            {product.categoryName}
          </div>
          <div>
            {product.isNamePlaceholder ? (
              <span className="placeholder-tag text-[15px]">{product.name}</span>
            ) : (
              <h3 className="font-serif text-[24px] text-[#2F4728]">{product.name}</h3>
            )}
          </div>
          <div>
            {product.isPricePlaceholder ? (
              <span className="placeholder-tag text-[14px]">{product.priceDisplay}</span>
            ) : (
              <span className="text-[15px] font-semibold text-[#2A1D10]">{product.priceDisplay}</span>
            )}
          </div>
        </div>
      </Link>

      <div className="mt-3.5 flex items-center justify-between border-t border-[#B9AD94]/35 px-1 pt-2.5">
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-[#2F4728] transition-colors hover:text-[#B56545]"
        >
          <span>Add to cart</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
        <Link
          href={`/store/${product.slug}`}
          className="editorial-link inline-flex min-h-[44px] items-center text-[13px] font-medium text-[#5A2525]"
        >
          Story
        </Link>
      </div>
    </article>
  );
}
