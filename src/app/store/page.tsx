import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/Hero";
import { StoreClient } from "@/components/StoreClient";

export const metadata: Metadata = {
  title: "Store",
  description:
    "A piece of Beejom, made to take home. Explore Bunkar textiles, Potternama pottery, Strijan craft, and Farm & Food.",
};

export default async function StorePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow="Store"
        headline="A piece of Beejom, made to take home."
        subtitle="Food, craft and, later, furniture and lifestyle. Every product has a story."
        images={[
          { src: "/images/store/pottery.jpg", alt: "Farm products and pottery", aspectClass: "aspect-[1.1]" },
          { src: "/images/store/textiles.jpg", alt: "Handwoven textiles", aspectClass: "aspect-[1.1]" },
        ]}
      />

      <StoreClient initialCategory={category || "all"} />
    </div>
  );
}
