import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/Hero";
import { StoriesClient } from "@/components/StoriesClient";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Stories from the ground. An image-led, ongoing editorial platform across farm life, artisans, cattle, food and craft.",
};

export default async function StoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow="Stories"
        headline="Stories from the ground."
        subtitle="An image-led, ongoing editorial platform across the whole ecosystem."
        images={[
          { src: "/images/stories/people.jpg", alt: "People of Beejom", aspectClass: "aspect-[1.1]" },
          { src: "/images/stories/craft.jpg", alt: "Craft at Beejom", aspectClass: "aspect-[1.1]" },
        ]}
      />

      <StoriesClient initialCategory={category || "All"} />
    </div>
  );
}
