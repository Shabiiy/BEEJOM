import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { WorldShowcase } from "@/components/WorldShowcase";
import { KineticRibbon } from "@/components/KineticRibbon";
import { LivingSeedPath } from "@/components/LivingSeedPath";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SplitText, FadeUp } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { DUNG_HO_JOURNEY, PROJECTS } from "@/data/ourWork";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Six worlds, one place: Shreevanam, Dung Ho!!, Bunkar, Potternama, Strijan and the Cattle Preservation Centre.",
};

export default function OurWorkPage() {
  return (
    <div className="bg-[#F6F0E4]">
      <PageHero
        eyebrow="Our Work"
        headline="Six worlds, no two alike."
        subtitle="Each initiative unfolds with its own rhythm, craft language, palette and living scroll choreography."
        images={[
          { src: "/images/projects/bunkar.jpg", alt: "Bunkar weaving", aspectClass: "aspect-[1.02]" },
          { src: "/images/projects/potternama.jpg", alt: "Potternama clay pottery", aspectClass: "aspect-[1.02]" },
        ]}
      />

      <KineticRibbon
        words={["Canopy", "Soil Cycle", "Handloom", "Kiln Wheel", "Collective", "Sanctuary"]}
        tone="ivory"
        direction="left"
      />

      {/* Six completely distinct animated worlds */}
      {PROJECTS.map((project, idx) => (
        <WorldShowcase key={project.slug} project={project} index={idx} mode="index" />
      ))}

      {/* Dung Ho!! 5-stage journey */}
      <TornSection surface="forest" edge="curve">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#F0C32A]">Dung Ho!! journey</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mt-2.5 font-serif text-[42px] font-medium leading-[1.0] text-[#F6F0E4] md:text-[58px]"
          >
            Animal, waste, process, soil, plant.
          </SplitText>
          <p className="mb-8 mt-3 max-w-[540px] text-[17px] text-[#F6F0E4]/90">
            Follow each stage from indigenous cattle back to living soil and earth-safe goods.
          </p>
          <LivingSeedPath orientation="horizontal" dark className="mb-8" />
          <ProcessSteps steps={DUNG_HO_JOURNEY} columns={5} showSketches darkSurface />
        </div>
      </TornSection>

      {/* See them in person CTA — seamless logo-yellow flowing into Footer */}
      <TornSection surface="yellow" edge="arch">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 pb-4 pt-6 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-5 md:pt-7 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[30px] font-medium leading-[1.06] text-[#2A1D10] md:text-[38px]">
              See them in person.
            </SplitText>
            <p className="mt-1 text-[14.5px] text-[#2A1D10]/85">
              Visit a project or join a hands-on workshop.
            </p>
          </div>
          <MagneticButton
            href="/visit?type=experience#enquire"
            variant="forest"
            event="Visit"
            trackLabel="Our Work Bottom Plan a Visit"
            className="px-5 py-2.5 text-[14px]"
          >
            Plan a visit
          </MagneticButton>
        </div>
      </TornSection>
    </div>
  );
}
