import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { StayBlock } from "@/components/StayBlock";
import { ProcessSteps } from "@/components/ProcessSteps";
import { PracticalInfoCard } from "@/components/PracticalInfoCard";
import { HorizontalGallery, type GallerySlide } from "@/components/HorizontalGallery";
import { KineticRibbon } from "@/components/KineticRibbon";
import { LivingSeedPath } from "@/components/LivingSeedPath";
import { CounterParallaxItem } from "@/components/CounterParallaxColumns";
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

const STAY_EXP_SLIDES: GallerySlide[] = EXPERIENCES.map((exp, idx) => ({
  id: exp.id,
  eyebrow: "Experience",
  title: exp.title,
  caption: `${exp.description} · ${exp.durationPlaceholder}`,
  href: `/visit?type=experience&topic=${encodeURIComponent(exp.title)}#enquire`,
  image: exp.image,
  alt: exp.alt,
  aspect: idx % 2 === 0 ? "wide" : "tall",
}));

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
      <TornSection id="gram-sanctuary" surface="ivory" edge="curve" ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <StayBlock stay={STAYS[0]} imageFirst />
        </div>
      </TornSection>

      {/* Shreevanam */}
      <TornSection id="shreevanam" surface="paper" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <StayBlock stay={STAYS[1]} imageFirst={false} />
        </div>
      </TornSection>

      <KineticRibbon
        words={["Rest", "Walk", "Eat", "Weave", "Meet", "Slow Down"]}
        tone="paper"
        direction="left"
      />

      {/* 4-step Stay Flow */}
      <TornSection surface="forest" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <LivingSeedPath orientation="horizontal" dark className="mb-8" />
          <ProcessSteps steps={STAY_FLOW_STEPS} columns={4} darkSurface />
        </div>
      </TornSection>

      {/* Practical Information */}
      <TornSection surface="ivory" edge="curve">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Practical information</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.0] text-[#2F4728] md:text-[58px]"
          >
            Before you come.
          </SplitText>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICAL_INFO.map((item, idx) => (
              <CounterParallaxItem key={item.id} offset={idx % 2 === 0 ? 12 : -12}>
                <PracticalInfoCard item={item} />
              </CounterParallaxItem>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Experiences — Horizontal Scrolling Showcase */}
      <TornSection id="experiences" surface="paper" edge="curve">
        <HorizontalGallery
          slides={STAY_EXP_SLIDES}
          eyebrow="Experiences"
          heading="Things you can imagine doing."
          ctaLabel="Enquire for experiences"
          ctaHref="/visit?type=experience#enquire"
        />
        <div className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 lg:px-14">
          <div className="flex flex-wrap gap-2.5">
            {EXPERIENCE_TAGS.map((tag) => (
              <Link
                key={tag}
                href={`/visit?type=experience&topic=${encodeURIComponent(tag)}#enquire`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#B9AD94] bg-[#FBF7EE] px-4 text-[14px] text-[#40342D] transition-colors hover:border-[#2F4728] hover:bg-[#2F4728] hover:text-white"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Cross-linked */}
      <TornSection surface="ivory" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Cross-linked</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.0] text-[#2F4728] md:text-[58px]"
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
                className="group block rounded-[8px] bg-[#FBF7EE] p-7 text-[15px] leading-[1.55] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between font-serif text-[32px] text-[#2F4728]">
                  <span>{card.title}</span>
                  <span aria-hidden="true" className="text-[20px] text-[#B56545] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
                <p className="mt-2 text-[#40342D]/90">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Guest reviews */}
      <TornSection surface="paper" edge="diagonal">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Guest reviews</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.0] text-[#2F4728] md:text-[58px]"
          >
            What guests say.
          </SplitText>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review, idx) => (
              <CounterParallaxItem key={review.id} offset={idx === 1 ? -18 : 18}>
                <ReviewCard review={review} />
              </CounterParallaxItem>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Plan your stay CTA — seamless logo-yellow flowing into Footer */}
      <TornSection surface="yellow" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 pb-4 pt-6 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-5 md:pt-7 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[30px] font-medium leading-[1.06] text-[#2A1D10] md:text-[38px]">
              Plan your stay.
            </SplitText>
            <p className="mt-1 text-[14.5px] text-[#2A1D10]/85">
              Stay, group and celebration enquiries.
            </p>
          </div>
          <MagneticButton
            href="/visit?type=stay#enquire"
            variant="forest"
            event="Enquire"
            trackLabel="Stay Bottom Enquire"
            className="px-5 py-2.5 text-[14px]"
          >
            Enquire
          </MagneticButton>
        </div>
      </TornSection>
    </div>
  );
}
