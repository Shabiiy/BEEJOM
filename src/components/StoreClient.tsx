"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { STORE_CATEGORIES, PRODUCTS, STORE_POLICIES } from "@/data/store";
import { ProductCard } from "./ProductCard";
import { TornSection } from "./TornSection";
import { SplitText, FadeUp } from "./SplitText";
import { ParallaxPlate } from "./ParallaxPlate";
import { KineticRibbon } from "./KineticRibbon";
import { CounterParallaxItem } from "./CounterParallaxColumns";
import { MagneticButton } from "./MagneticButton";

interface StoreClientProps {
  initialCategory?: string;
}

export function StoreClient({ initialCategory = "all" }: StoreClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [expandedDoor, setExpandedDoor] = useState<string>(STORE_CATEGORIES[0].slug);

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === selectedCategory);
  }, [selectedCategory]);

  const featuredProduct = PRODUCTS[0];

  return (
    <>
      {/* Choose a door — interactive expanding accordion doors on desktop */}
      <TornSection surface="ivory" edge="curve" ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Shop by world</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-2.5 font-serif text-[44px] font-medium leading-[1.0] text-[#2F4728] md:text-[60px]"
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

          {/* Desktop interactive accordion strip */}
          <div className="hidden h-[430px] gap-3 lg:flex">
            {STORE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              const isOpen = expandedDoor === cat.slug;
              if (cat.comingSoon) {
                return (
                  <div
                    key={cat.slug}
                    onMouseEnter={() => setExpandedDoor(cat.slug)}
                    className={`flex flex-col justify-between rounded-[12px] border border-dashed border-[#B9AD94] bg-[#FBF7EE] p-6 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                      isOpen ? "flex-[1.8]" : "flex-1"
                    }`}
                  >
                    <span className="eyebrow text-[#B56545]">Coming soon</span>
                    <div>
                      <div className="font-serif text-[30px] leading-tight text-[#2F4728]">
                        {cat.name}
                      </div>
                      {isOpen && (
                        <p className="mt-2 text-[14px] leading-[1.55] text-[#40342D]/80">
                          {cat.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              }
              return (
                <div
                  key={cat.slug}
                  onMouseEnter={() => setExpandedDoor(cat.slug)}
                  onFocus={() => setExpandedDoor(cat.slug)}
                  className={`group relative overflow-hidden rounded-[12px] shadow-[0_18px_46px_rgba(42,29,16,0.14)] ring-2 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                    isOpen ? "flex-[2.4]" : "flex-1"
                  } ${active ? "ring-[#F0C32A]" : "ring-transparent"}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(active ? "all" : cat.slug)}
                    className="relative block h-full w-full text-left"
                  >
                    {cat.image && (
                      <Image
                        src={cat.image}
                        alt={cat.alt}
                        fill
                        sizes="36vw"
                        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#18120B]/92 via-[#18120B]/30 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div
                            className={`font-serif leading-tight transition-all duration-500 ${
                              isOpen ? "text-[34px]" : "text-[22px]"
                            }`}
                          >
                            {cat.name}
                          </div>
                          {isOpen && (
                            <p className="mt-1.5 text-[14px] text-white/85">
                              {cat.description}
                            </p>
                          )}
                        </div>
                        <span
                          aria-hidden="true"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0C32A] text-[#2A1D10] transition-all duration-300 group-hover:translate-x-1 ${
                            isOpen ? "scale-100 opacity-100" : "pointer-events-none hidden scale-75 opacity-0"
                          }`}
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </button>
                  {isOpen && (
                    <Link
                      href={`/store/category/${cat.slug}`}
                      className="absolute right-4 top-4 rounded-full bg-[#FBF7EE]/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4728]"
                    >
                      Open page →
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet clean card grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {STORE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              if (cat.comingSoon) {
                return (
                  <div key={cat.slug} className="opacity-85">
                    <div className="flex aspect-[4/3] items-center justify-center rounded-[10px] border border-dashed border-[#B9AD94] text-[15px] text-[#40342D]">
                      Soon
                    </div>
                    <div className="mt-2.5 font-serif text-[26px] text-[#2F4728]">{cat.name}</div>
                  </div>
                );
              }
              return (
                <div key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(active ? "all" : cat.slug)}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] text-left shadow-sm ring-2 ring-transparent"
                  >
                    {cat.image && (
                      <Image
                        src={cat.image}
                        alt={cat.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 48vw"
                        className="object-cover"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#18120B]/88 via-[#18120B]/20 to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-serif text-[26px] text-white">
                      <span>{cat.name}</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </button>
                  <Link
                    href={`/store/category/${cat.slug}`}
                    className="mt-1 inline-block text-[13px] text-[#5A2525] underline decoration-[#B9AD94] underline-offset-4"
                  >
                    Open {cat.name} page
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </TornSection>

      <KineticRibbon
        words={["Clay", "Khadi", "Harvest", "Handmade", "Maker Story"]}
        tone="paper"
        direction="right"
      />

      {/* Best sellers with counter-parallax column drift */}
      <TornSection surface="paper" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Best sellers</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-10 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[58px]"
          >
            Loved at the gate.
          </SplitText>

          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product, idx) => (
              <CounterParallaxItem key={product.slug} offset={idx % 2 === 0 ? 16 : -16}>
                <ProductCard product={product} />
              </CounterParallaxItem>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Product page spotlight with spinning kiln wheel accent */}
      <TornSection surface="ivory" edge="arch">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden px-5 py-20 md:px-10 md:py-28 lg:px-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 360"
            className="wheel-spin-slow pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] opacity-[0.14]"
          >
            {[160, 128, 96, 64].map((r, i) => (
              <circle
                key={r}
                cx="180"
                cy="180"
                r={r}
                fill="none"
                stroke="#B56545"
                strokeWidth="1.5"
                strokeDasharray={i % 2 === 1 ? "8 12" : undefined}
              />
            ))}
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ParallaxPlate
                src="/images/store/pottery.jpg"
                alt="Origin, maker and making at Beejom"
                aspectClass="aspect-[16/10]"
                direction="zoom"
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="shadow-[0_24px_58px_rgba(42,29,16,0.16)]"
              />
            </div>
            <CounterParallaxItem offset={-16} className="lg:col-span-5">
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
            </CounterParallaxItem>
          </div>
        </div>
      </TornSection>

      {/* Shipping / Returns / Scales */}
      <TornSection surface="forest" edge="diagonal">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {STORE_POLICIES.map((pol, idx) => (
              <CounterParallaxItem key={pol.title} offset={idx === 1 ? -14 : 14}>
                <div className="border-t border-[#F0C32A]/45 pt-5">
                  <div className="font-serif text-[34px] text-[#F6F0E4]">{pol.title}</div>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#F6F0E4]/90">
                    {pol.description}{" "}
                    {pol.placeholder && <span className="placeholder-tag">{pol.placeholder}</span>}
                  </p>
                </div>
              </CounterParallaxItem>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Bottom CTA — seamless logo-yellow flowing into Footer */}
      <TornSection surface="yellow" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 pb-4 pt-6 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-5 md:pt-7 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[30px] font-medium leading-[1.06] text-[#2A1D10] md:text-[38px]">
              Take a little Beejom home.
            </SplitText>
            <p className="mt-1 text-[14.5px] text-[#2A1D10]/85">Taking home a piece of the story.</p>
          </div>
          <MagneticButton
            href={`/store/${featuredProduct.slug}`}
            variant="forest"
            event="Shop"
            trackLabel="Store Bottom Shop Now"
            className="px-5 py-2.5 text-[14px]"
          >
            Shop now
          </MagneticButton>
        </div>
      </TornSection>
    </>
  );
}
