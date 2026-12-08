import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { ImageReveal } from "@/components/ImageReveal";
import { SplitText, FadeUp } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { ABOUT_CONTENT, TEAM_MEMBERS } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Rooted in care, grown by nature. Why Beejom exists, who is behind it and where it is going.",
};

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

      {/* Origin */}
      <TornSection surface="ivory" tearVariant={2} ambient>
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20 lg:px-14">
          <ImageReveal
            src="/images/about-gathering.jpg"
            alt="Beejom community gathering indoors"
            aspectClass="aspect-[1.5]"
            tornMask
            sizes="(max-width: 768px) 100vw, 48vw"
          />
          <div>
            <FadeUp>
              <div className="eyebrow text-[#B56545]">{ABOUT_CONTENT.origin.eyebrow}</div>
            </FadeUp>
            <SplitText
              as="h2"
              className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
            >
              {ABOUT_CONTENT.origin.title}
            </SplitText>
            <p className="mt-3.5 text-[17px] leading-[1.7]">
              <span className="placeholder-tag">{ABOUT_CONTENT.origin.bodyPlaceholder}</span>
            </p>
            <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.8]">
              {ABOUT_CONTENT.origin.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </TornSection>

      {/* Land and animals */}
      <TornSection surface="paper" tearVariant={3}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20 lg:px-14">
          <div>
            <FadeUp>
              <div className="eyebrow text-[#B56545]">{ABOUT_CONTENT.landAndAnimals.eyebrow}</div>
            </FadeUp>
            <SplitText
              as="h2"
              className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
            >
              {ABOUT_CONTENT.landAndAnimals.title}
            </SplitText>
            <p className="mt-3.5 text-[17px] leading-[1.7]">{ABOUT_CONTENT.landAndAnimals.body}</p>
            <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.8]">
              {ABOUT_CONTENT.landAndAnimals.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <ImageReveal
            src="/images/about-cattle.jpg"
            alt="Indigenous cattle at Beejom"
            aspectClass="aspect-[1.5]"
            tornMask
            sizes="(max-width: 768px) 100vw, 48vw"
          />
        </div>
      </TornSection>

      {/* People and craft */}
      <TornSection surface="ivory" tearVariant={4}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20 lg:px-14">
          <ImageReveal
            src="/images/projects/strijan.jpg"
            alt="Makers and craft at Beejom"
            aspectClass="aspect-[1.85]"
            tornMask
            sizes="(max-width: 768px) 100vw, 48vw"
          />
          <div>
            <FadeUp>
              <div className="eyebrow text-[#B56545]">{ABOUT_CONTENT.peopleAndCraft.eyebrow}</div>
            </FadeUp>
            <SplitText
              as="h2"
              className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
            >
              {ABOUT_CONTENT.peopleAndCraft.title}
            </SplitText>
            <p className="mt-3.5 text-[17px] leading-[1.7]">{ABOUT_CONTENT.peopleAndCraft.body}</p>
            <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.8]">
              {ABOUT_CONTENT.peopleAndCraft.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </TornSection>

      {/* How it connects */}
      <TornSection surface="forest" tearVariant={5}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#EBC66A]">How it connects</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[40px] font-medium leading-[1.02] text-[#F6F0E4] md:text-[52px]"
          >
            Every initiative feeds the others.
          </SplitText>
          <div className="flex flex-wrap gap-2.5">
            {ABOUT_CONTENT.connectedInitiatives.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#EBC66A] px-5 text-[14px] text-[#F6F0E4] transition-colors hover:bg-[#EBC66A] hover:text-[#2A1D10]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* People behind Beejom */}
      <TornSection surface="ivory" tearVariant={6}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">People behind Beejom</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            The faces of the farm.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="flex h-[220px] items-center justify-center rounded-[4px] bg-[#FBF7EE] p-5 text-center"
              >
                <span className="placeholder-tag">{member.name}</span>
              </div>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Vision */}
      <TornSection surface="paper" tearVariant={7}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">{ABOUT_CONTENT.vision.eyebrow}</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-4 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            {ABOUT_CONTENT.vision.title}
          </SplitText>
          <p className="max-w-[640px] text-[17px] leading-[1.7]">
            <span className="placeholder-tag">{ABOUT_CONTENT.vision.bodyPlaceholder}</span>
          </p>
        </div>
      </TornSection>

      {/* Come and see CTA */}
      <TornSection surface="maroon" tearVariant={8}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-20 text-white md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[44px] font-medium leading-none md:text-[56px]">
              Come and see.
            </SplitText>
            <p className="mt-2.5 text-[16px] text-white/90">
              The best way to understand Beejom.
            </p>
          </div>
          <MagneticButton
            href="/visit"
            variant="mustard"
            event="Visit"
            trackLabel="About Bottom Visit Beejom"
          >
            Visit Beejom
          </MagneticButton>
        </div>
      </TornSection>
    </div>
  );
}
