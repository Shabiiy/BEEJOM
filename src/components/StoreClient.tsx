"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { STORE_CATEGORIES, PRODUCTS, STORE_POLICIES } from "@/data/store";
import { ProductCard } from "./ProductCard";
import { TornSection } from "./TornSection";
import { SplitText, FadeUp } from "./SplitText";
import { ImageReveal } from "./ImageReveal";
import { MagneticButton } from "./MagneticButton";

interface StoreClientProps {
  initialCategory?: string;
}

export function StoreClient({ initialCategory = "all" }: StoreClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === selectedCategory);
  }, [selectedCategory]);

  const featuredProduct = PRODUCTS[0];

  return (
    <>
      {/* Choose a door */}
      <TornSection surface="ivory" tearVariant={2} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Shop by world</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mb-4 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
              >
                Choose a door.
              </SplitText>
            </div>
            {selectedCategory !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-4 text-[14px] font-medium text-[#2F4728] hover:bg-[#EDE4D0]"
              >
                Show all doors
              </button>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STORE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              if (cat.comingSoon) {
                return (
                  <div key={cat.slug} className="opacity-85">
                    <div className="flex aspect-[1.9] items-center justify-center rounded-[4px] border border-dashed border-[#B9AD94] text-[15px] text-[#40342D]">
                      Soon
                    </div>
                    <div className="mt-2.5 font-serif text-[26px] text-[#2F4728]">{cat.name}</div>
                    <p className="mt-1 text-[13px] text-[#40342D]/75">{cat.description}</p>
                  </div>
                );
              }
              return (
                <div key={cat.slug} className="group">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(active ? "all" : cat.slug)}
                    className={`block w-full text-left transition-transform duration-300 hover:-translate-y-1`}
                  >
                    <div
                      className={`relative aspect-[1.9] overflow-hidden rounded-[4px] ring-2 transition-all ${
                        active ? "ring-[#D7A62A]" : "ring-transparent"
                      }`}
                    >
                      {cat.image && (
                        <Image
                          src={cat.image}
                          alt={cat.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between font-serif text-[26px] text-[#2F4728]">
                      <span>{cat.name}</span>
                      <span aria-hidden="true" className="text-[16px] transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </button>
                  <Link
                    href={`/store/category/${cat.slug}`}
                    className="mt-0.5 inline-block text-[13px] text-[#5A2525] underline decoration-[#B9AD94] underline-offset-4"
                  >
                    Open {cat.name} page
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </TornSection>

      {/* Best sellers */}
      <TornSection surface="paper" tearVariant={5}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Best sellers</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Loved at the gate.
          </SplitText>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </TornSection>

      {/* Product page spotlight */}
      <TornSection surface="ivory" tearVariant={6}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
            <ImageReveal
              src="/images/store/pottery.jpg"
              alt="Origin, maker and making at Beejom"
              aspectClass="aspect-[1.6]"
              tornMask
              sizes="(max-width: 768px) 100vw, 48vw"
            />
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Product page</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
              >
                Origin, maker and making.
              </SplitText>
              <p className="mt-3.5 text-[17px] leading-[1.7] text-[#40342D]">
                Simple purchase flow with the origin, maker and process story next to the product.
              </p>
              <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.7] text-[#40342D]">
                <li>Strong product photography</li>
                <li>Related stories and project</li>
                <li>Related products</li>
              </ul>
              <div className="mt-6">
                <MagneticButton
                  href={`/store/${featuredProduct.slug}`}
                  variant="forest"
                  event="Shop"
                  trackLabel="Store See a Product Page"
                >
                  See a product page
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </TornSection>

      {/* Shipping / Returns / Scales */}
      <TornSection surface="forest" tearVariant={7}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STORE_POLICIES.map((pol) => (
              <div key={pol.title}>
                <div className="font-serif text-[32px] text-[#F6F0E4]">{pol.title}</div>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#F6F0E4]/90">
                  {pol.description}{" "}
                  {pol.placeholder && <span className="placeholder-tag">{pol.placeholder}</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Bottom CTA */}
      <TornSection surface="maroon" tearVariant={8}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-20 text-white md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[44px] font-medium leading-none md:text-[56px]">
              Take a little Beejom home.
            </SplitText>
            <p className="mt-2.5 text-[16px] text-white/90">Taking home a piece of the story.</p>
          </div>
          <MagneticButton
            href={`/store/${featuredProduct.slug}`}
            variant="mustard"
            event="Shop"
            trackLabel="Store Bottom Shop Now"
          >
            Shop now
          </MagneticButton>
        </div>
      </TornSection>
    </>
  );
}
