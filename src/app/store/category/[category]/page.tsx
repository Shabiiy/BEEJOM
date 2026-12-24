import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { ProductCard } from "@/components/ProductCard";
import { MagneticButton } from "@/components/MagneticButton";
import { SplitText } from "@/components/SplitText";
import { PRODUCTS, STORE_CATEGORIES, STORE_POLICIES } from "@/data/store";

export function generateStaticParams() {
  return STORE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = STORE_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return { title: "Category not found" };
  return {
    title: `${cat.name} — Store`,
    description: cat.description,
  };
}

export default async function StoreCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = STORE_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = PRODUCTS.filter((p) => p.categorySlug === slug);

  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow="Store category"
        headline={category.name}
        subtitle={category.description}
        ctaLabel="All store doors"
        ctaHref="/store"
        images={[
          {
            src: category.image || "/images/store/banner.jpg",
            alt: category.alt,
            aspectClass: "aspect-[1.3]",
          },
        ]}
      />

      <TornSection surface="paper" edge="curve">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="mb-8 flex flex-wrap gap-2">
            <Link
              href="/store"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-4 text-[14px] hover:bg-[#FBF7EE]"
            >
              All doors
            </Link>
            {STORE_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={c.comingSoon ? "/store" : `/store/category/${c.slug}`}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-[14px] ${
                  c.slug === slug
                    ? "border-[#2F4728] bg-[#2F4728] text-white"
                    : "border-[#B9AD94] hover:bg-[#FBF7EE]"
                }`}
              >
                {c.name}
                {c.comingSoon ? " (Soon)" : ""}
              </Link>
            ))}
          </div>

          {items.length === 0 ? (
            <div className="rounded-[4px] bg-[#FBF7EE] p-10 text-center">
              <SplitText as="h2" className="font-serif text-[36px] text-[#2F4728]">
                Coming soon to Beejom Store.
              </SplitText>
              <p className="mt-2 text-[15px] text-[#40342D]/85">
                New collections are added cleanly through the data catalogue as they launch.
              </p>
              <div className="mt-6">
                <MagneticButton href="/store" variant="forest">
                  Back to Store
                </MagneticButton>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((prod) => (
                <ProductCard key={prod.slug} product={prod} />
              ))}
            </div>
          )}
        </div>
      </TornSection>

      <TornSection surface="forest" edge="diagonal">
        <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-16 md:px-10 md:pb-32 lg:px-14">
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
    </div>
  );
}
