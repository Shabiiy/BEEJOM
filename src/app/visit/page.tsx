import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/Hero";
import { VisitClient } from "@/components/VisitClient";
import type { EnquiryTypeId } from "@/data/visit";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "The gate is open. Come, explore, stay and learn. Enquire for stays, farm walks, workshops or private gatherings.",
};

const VALID_TYPES: EnquiryTypeId[] = ["stay", "experience", "celebration", "general"];

export default async function VisitPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; topic?: string }>;
}) {
  const { type, topic } = await searchParams;
  const safeType: EnquiryTypeId =
    type && VALID_TYPES.includes(type as EnquiryTypeId) ? (type as EnquiryTypeId) : "stay";

  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow="Visit"
        headline="The gate is open."
        subtitle="Come, explore, stay and learn. Tell us what you have in mind."
        images={[
          { src: "/images/stays/gram-sanctuary.jpg", alt: "Stay at Beejom", aspectClass: "aspect-[1.1]" },
          { src: "/images/experiences/farm-walks.jpg", alt: "Farm walk at Beejom", aspectClass: "aspect-[1.1]" },
        ]}
      />

      <VisitClient initialType={safeType} initialTopic={topic || ""} />
    </div>
  );
}
