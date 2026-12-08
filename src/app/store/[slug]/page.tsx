import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TornSection } from "@/components/TornSection";
import { ImageReveal } from "@/components/ImageReveal";
import { ProductPurchaseBox } from "@/components/ProductPurchaseBox";
import { ProductCard } from "@/components/ProductCard";
import { SplitText } from "@/components/SplitText";
import { PRODUCTS } from "@/data/store";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.categoryName} Product — Store`,
    description: "Origin, maker and making story from the Beejom Store.",
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="bg-[#F6F0E4] pt-24 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-4 md:px-10 lg:px-14">
        <div className="mb-6 text-[14px] text-[#40342D]/80">
          <Link href="/store" className="underline decoration-[#B9AD94] underline-offset-4">
            Store
          </Link>{" "}
          /{" "}
          <Link
            href={`/store/category/${product.categorySlug}`}
            className="underline decoration-[#B9AD94] underline-offset-4"
          >
            {product.categoryName}
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
          <ImageReveal
            src={product.image}
            alt={product.alt}
            aspectClass="aspect-[1.1]"
            tornMask
            priority
            parallax={false}
            sizes="(max-width: 768px) 100vw, 48vw"
          />

          <div>
            <div className="eyebrow text-[#B56545]">{product.categoryName}</div>
            <h1 className="mt-2 font-serif text-[46px] font-medium leading-[1.05] text-[#2F4728] md:text-[58px]">
              {product.isNamePlaceholder ? (
                <span className="placeholder-tag">{product.name}</span>
              ) : (
                product.name
              )}
            </h1>
            <div className="mt-3 text-[20px]">
              {product.isPricePlaceholder ? (
                <span className="placeholder-tag">{product.priceDisplay}</span>
              ) : (
                product.priceDisplay
              )}
            </div>

            <ProductPurchaseBox product={product} />

            <div className="mt-8 space-y-4 border-t border-[#B9AD94]/50 pt-6">
              <div>
                <h2 className="font-serif text-[24px] font-medium text-[#2F4728]">Origin</h2>
                <p className="mt-1 text-[15px]">
                  <span className="placeholder-tag">{product.originNote}</span>
                </p>
              </div>
              <div>
                <h2 className="font-serif text-[24px] font-medium text-[#2F4728]">Maker</h2>
                <p className="mt-1 text-[15px]">
                  <span className="placeholder-tag">{product.makerNote}</span>
                </p>
              </div>
              <div>
                <h2 className="font-serif text-[24px] font-medium text-[#2F4728]">Making</h2>
                <p className="mt-1 text-[15px]">
                  <span className="placeholder-tag">{product.makingNote}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 rounded-[4px] bg-[#EDE4D0] p-4 text-[14px] sm:grid-cols-2">
              <div>
                <strong className="block text-[#2F4728]">Shipping</strong>
                <span className="placeholder-tag mt-1">{product.shippingNote}</span>
              </div>
              <div>
                <strong className="block text-[#2F4728]">Returns</strong>
                <span className="placeholder-tag mt-1">{product.returnsNote}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-[14px]">
              <Link
                href={`/our-work/${product.relatedProjectSlug}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-4 font-medium text-[#2F4728] hover:bg-[#EDE4D0]"
              >
                Explore the project →
              </Link>
              <Link
                href={`/stories/${product.relatedStorySlug}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-4 font-medium text-[#5A2525] hover:bg-[#EDE4D0]"
              >
                Read related story →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <TornSection surface="paper" tearVariant={3}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="eyebrow text-[#B56545]">Related products</div>
          <SplitText as="h2" className="mb-6 mt-2 font-serif text-[40px] font-medium text-[#2F4728] md:text-[48px]">
            More from the Beejom gate.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </TornSection>
    </div>
  );
}
