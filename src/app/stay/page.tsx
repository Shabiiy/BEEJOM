import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { StayBlock } from "@/components/StayBlock";
import { ProcessSteps } from "@/components/ProcessSteps";
import { PracticalInfoCard } from "@/components/PracticalInfoCard";
import { ExperienceTile } from "@/components/ExperienceTile";
import { ReviewCard } from "@/components/ReviewCard";
import { SplitText, FadeUp } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import {
  EXPERIENCE_TAGS,
  EXPERIENCES,
  GUEST_REVIEWS,
  PRACTICAL_INFO,
  STAY_FLOW_STEPS,
  STAYS,
} from "@/data/stay";

export const metadata: Metadata = {
  title: "Stay",
  description:
    "Two stays, one connected land. Stay at Beejom Gram Sanctuary or Shreevanam and explore farm walks, animals, food and craft.",
};

export default function StayPage() {
  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow="Stay"
        headline="Stay a little closer to nature."
        subtitle="Two stays, one connected land. Hospitality is one of the most direct ways to feel Beejom."
        ctaLabel="Enquire to stay"
        ctaHref="/visit?type=stay#enquire"
        images={[
          { src: "/images/stays/gram-sanctuary.jpg", alt: "Gram Sanctuary", aspectClass: "aspect-[0.95]" },
          { src: "/images/stays/shreevanam.jpg", alt: "Shreevanam", aspectClass: "aspect-[0.95]" },
        ]}
      />

      {/* Beejom Gram Sanctuary */}
      <TornSection id="gram-sanctuary" surface="ivory" tearVariant={8} ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <StayBlock stay={STAYS[0]} imageFirst />
        </div>
      </TornSection>

      {/* Shreevanam */}
      <TornSection id="shreevanam" surface="paper" tearVariant={9}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <StayBlock stay={STAYS[1]} imageFirst={false} />
        </div>
      </TornSection>

      {/* 4-step Stay Flow */}
      <TornSection surface="forest" tearVariant={3}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <ProcessSteps steps={STAY_FLOW_STEPS} columns={4} darkSurface />
        </div>
      </TornSection>

      {/* Practical Information */}
      <TornSection surface="ivory" tearVariant={0}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Practical information</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Before you come.
          </SplitText>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICAL_INFO.map((item) => (
              <PracticalInfoCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </TornSection>

      {/* Experiences */}
      <TornSection id="experiences" surface="paper" tearVariant={1}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Experiences</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Things you can imagine doing.
          </SplitText>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((exp) => (
              <ExperienceTile key={exp.id} experience={exp} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {EXPERIENCE_TAGS.map((tag) => (
              <Link
                key={tag}
                href={`/visit?type=experience&topic=${encodeURIComponent(tag)}#enquire`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] px-4 text-[14px] text-[#40342D] transition-colors hover:border-[#2F4728] hover:bg-[#FBF7EE]"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Cross-linked */}
      <TornSection surface="ivory" tearVariant={2}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Cross-linked</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            From stay to story to shop.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { title: "Our Work", desc: "A Bunkar experience leads to the Bunkar story.", href: "/our-work/bunkar" },
              { title: "Stories", desc: "Guest and farm stories from this land.", href: "/stories" },
              { title: "Store", desc: "Take a piece of Beejom home.", href: "/store" },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group block rounded-[4px] bg-[#FBF7EE] p-[22px] text-[15px] leading-[1.55] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between font-serif text-[28px] text-[#2F4728]">
                  <span>{card.title}</span>
                  <span aria-hidden="true" className="text-[18px] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
                <p className="mt-1 text-[#40342D]/90">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Guest reviews */}
      <TornSection surface="paper" tearVariant={4}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Guest reviews</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            What guests say.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {GUEST_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </TornSection>

      {/* Plan your stay CTA */}
      <TornSection surface="maroon" tearVariant={5}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-20 text-white md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[44px] font-medium leading-none md:text-[56px]">
              Plan your stay.
            </SplitText>
            <p className="mt-2.5 text-[16px] text-white/90">
              Stay, group and celebration enquiries.
            </p>
          </div>
          <MagneticButton
            href="/visit?type=stay#enquire"
            variant="mustard"
            event="Enquire"
            trackLabel="Stay Bottom Enquire"
          >
            Enquire
          </MagneticButton>
        </div>
      </TornSection>
    </div>
  );
}
