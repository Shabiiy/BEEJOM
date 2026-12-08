import type { Metadata } from "next";
import React from "react";
import { PageHero } from "@/components/Hero";
import { TornSection } from "@/components/TornSection";
import { ProjectRow } from "@/components/ProjectRow";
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
        headline="Six worlds, one place."
        subtitle="Each project is its own world with its own people, process and story."
        images={[
          { src: "/images/projects/bunkar.jpg", alt: "Bunkar weaving", aspectClass: "aspect-[1.2]" },
          { src: "/images/projects/potternama.jpg", alt: "Potternama clay pottery", aspectClass: "aspect-[1.2]" },
        ]}
      />

      {PROJECTS.map((project, idx) => (
        <TornSection
          key={project.slug}
          id={project.slug}
          surface={idx % 2 === 0 ? "ivory" : "paper"}
          tearVariant={(idx + 3) % 10}
          ambient={idx % 2 === 0}
        >
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
            <ProjectRow project={project} imageFirst={idx % 2 === 0} />
          </div>
        </TornSection>
      ))}

      {/* Dung Ho!! 5-stage journey */}
      <TornSection surface="forest" tearVariant={2}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#EBC66A]">Dung Ho!! journey</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mt-2.5 font-serif text-[40px] font-medium leading-[1.02] text-[#F6F0E4] md:text-[52px]"
          >
            Animal, waste, process, soil, plant.
          </SplitText>
          <p className="mb-8 mt-3 text-[16px] text-[#F6F0E4]/90">
            Follow each stage from indigenous cattle back to living soil and earth-safe goods.
          </p>
          <ProcessSteps steps={DUNG_HO_JOURNEY} columns={5} showSketches darkSurface />
        </div>
      </TornSection>

      {/* See them in person CTA */}
      <TornSection surface="maroon" tearVariant={6}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-20 text-white md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[44px] font-medium leading-none md:text-[56px]">
              See them in person.
            </SplitText>
            <p className="mt-2.5 text-[16px] text-white/90">
              Visit a project or join a workshop.
            </p>
          </div>
          <MagneticButton
            href="/visit?type=experience#enquire"
            variant="mustard"
            event="Visit"
            trackLabel="Our Work Bottom Plan a Visit"
          >
            Plan a visit
          </MagneticButton>
        </div>
      </TornSection>
    </div>
  );
}
