import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { VisualTimeline, type TimelineChapter } from "@/components/VisualTimeline";
import { KineticRibbon } from "@/components/KineticRibbon";
import { AmbientWatermark } from "@/components/AmbientWatermark";
import { CounterParallaxItem } from "@/components/CounterParallaxColumns";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { SplitText, FadeUp } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { ABOUT_CONTENT, TEAM_MEMBERS } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Rooted in care, grown by nature. Why Beejom exists, who is behind it and where it is going.",
};

const ABOUT_CHAPTERS: TimelineChapter[] = [
  {
    id: "origin",
    number: "01",
    eyebrow: ABOUT_CONTENT.origin.eyebrow,
    title: ABOUT_CONTENT.origin.title,
    body: ABOUT_CONTENT.origin.bodyPlaceholder,
    isPlaceholder: true,
    bullets: ABOUT_CONTENT.origin.bullets,
    image: "/images/about-gathering.jpg",
    alt: "Beejom community gathering indoors",
    sketch: "farmhouse",
  },
  {
    id: "land",
    number: "02",
    eyebrow: ABOUT_CONTENT.landAndAnimals.eyebrow,
    title: ABOUT_CONTENT.landAndAnimals.title,
    body: ABOUT_CONTENT.landAndAnimals.body,
    bullets: ABOUT_CONTENT.landAndAnimals.bullets,
    image: "/images/about-cattle.jpg",
    alt: "Indigenous cattle at Beejom",
    sketch: "cow",
  },
  {
    id: "people",
    number: "03",
    eyebrow: ABOUT_CONTENT.peopleAndCraft.eyebrow,
    title: ABOUT_CONTENT.peopleAndCraft.title,
    body: ABOUT_CONTENT.peopleAndCraft.body,
    bullets: ABOUT_CONTENT.peopleAndCraft.bullets,
    image: "/images/projects/strijan.jpg",
    alt: "Makers and craft at Beejom",
    sketch: "loom",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow={ABOUT_CONTENT.eyebrow}
        headline={ABOUT_CONTENT.headline}
        subtitle={ABOUT_CONTENT.subtitle}
        images={[
          { src: "/images/stays/gram-sanctuary-birds.jpg", alt: "Beejom homestead and birds at dawn", aspectClass: "aspect-[1.1]" },
          { src: "/images/stories/cattle-sunset.jpg", alt: "Indigenous cow at golden hour", aspectClass: "aspect-[1.1]" },
        ]}
      />

      <KineticRibbon
        words={["Origin", "Soil", "Cattle", "Makers", "Community"]}
        tone="ivory"
        direction="left"
      />

      {/* Scroll-Drawn Visual Journey Timeline */}
      <TornSection surface="ivory" edge="flat" ambient>
        <div className="mx-auto max-w-[1440px] px-5 pt-16 text-center md:px-10 md:pt-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Our journey</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[58px]"
          >
            From one gate to a living ecosystem.
          </SplitText>
        </div>
        <VisualTimeline chapters={ABOUT_CHAPTERS} />
      </TornSection>

      {/* How it connects */}
      <TornSection surface="forest" edge="arch">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#F0C32A]">How it connects</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[40px] font-medium leading-[1.02] text-[#F6F0E4] md:text-[54px]"
          >
            Every initiative feeds the others.
          </SplitText>
          <div className="flex flex-wrap gap-3">
            {ABOUT_CONTENT.connectedInitiatives.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F0C32A]/75 px-5 text-[15px] text-[#F6F0E4] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0C32A] hover:text-[#2A1D10]"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="opacity-70">→</span>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* People behind Beejom */}
      <TornSection surface="ivory" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">People behind Beejom</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            The faces of the farm.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <CounterParallaxItem key={member.id} offset={idx % 2 === 0 ? 14 : -14}>
                <div className="flex h-[240px] flex-col items-center justify-center rounded-[12px] border border-[#B9AD94]/40 bg-[#FBF7EE] p-6 text-center transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-md">
                  <span className="placeholder-tag">{member.name}</span>
                </div>
              </CounterParallaxItem>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Vision with drifting AmbientWatermark + word-by-word illumination */}
      <TornSection surface="paper" edge="diagonal">
        <div className="relative overflow-hidden">
          <AmbientWatermark text="VISION" direction="right" className="absolute inset-x-0 top-6 z-0" />
          <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28 lg:px-14">
            <FadeUp>
              <div className="eyebrow text-[#B56545]">{ABOUT_CONTENT.vision.eyebrow}</div>
            </FadeUp>
            <ScrollRevealText
              as="h2"
              text={ABOUT_CONTENT.vision.title}
              className="mb-6 mt-2.5 font-serif text-[46px] font-medium leading-[1.02] text-[#2F4728] md:text-[66px]"
            />
            <p className="max-w-[700px] text-[18px] leading-[1.75]">
              <span className="placeholder-tag">{ABOUT_CONTENT.vision.bodyPlaceholder}</span>
            </p>
          </div>
        </div>
      </TornSection>

      {/* Come and see CTA — seamless logo-yellow flowing into Footer */}
      <TornSection surface="yellow" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 pb-4 pt-6 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-5 md:pt-7 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[30px] font-medium leading-[1.06] text-[#2A1D10] md:text-[38px]">
              Come and see.
            </SplitText>
            <p className="mt-1 text-[14.5px] text-[#2A1D10]/85">
              The best way to understand Beejom.
            </p>
          </div>
          <MagneticButton
            href="/visit"
            variant="forest"
            event="Visit"
            trackLabel="About Bottom Visit Beejom"
            className="px-5 py-2.5 text-[14px]"
          >
            Visit Beejom
          </MagneticButton>
        </div>
      </TornSection>
    </div>
  );
}
