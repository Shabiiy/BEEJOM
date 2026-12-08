import React from "react";
import type { ProjectItem } from "@/data/types";
import { ImageReveal } from "./ImageReveal";
import { SplitText, FadeUp } from "./SplitText";
import { MagneticButton } from "./MagneticButton";

interface ProjectRowProps {
  project: ProjectItem;
  imageFirst?: boolean;
}

export function ProjectRow({ project, imageFirst = true }: ProjectRowProps) {
  const imageCol = (
    <div className={imageFirst ? "" : "md:order-2"}>
      <ImageReveal
        src={project.image}
        alt={project.alt}
        aspectClass="aspect-[1.85]"
        tornMask
        imgClassName={project.slug === "strijan" ? "object-[50%_20%]" : ""}
        sizes="(max-width: 768px) 100vw, 48vw"
      />
    </div>
  );

  const textCol = (
    <div className={imageFirst ? "" : "md:order-1"}>
      <FadeUp>
        <div className="eyebrow text-[#B56545]">{project.eyebrow}</div>
      </FadeUp>
      <SplitText
        as="h2"
        className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
      >
        {project.headline}
      </SplitText>
      <FadeUp delay={0.12}>
        <p className="mt-3.5 text-[17px] leading-[1.7] text-[#40342D]">{project.summary}</p>
        <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.7] text-[#40342D]">
          {project.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <MagneticButton
            href={`/our-work/${project.slug}`}
            variant="forest"
            event="Visit"
            trackLabel={`Enter world ${project.title}`}
          >
            Enter the world
          </MagneticButton>
          <MagneticButton
            href={`/stories?category=${encodeURIComponent(project.relatedStoryCategory)}`}
            variant="maroon"
            showArrow={false}
          >
            Related stories
          </MagneticButton>
        </div>
      </FadeUp>
    </div>
  );

  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
      {imageCol}
      {textCol}
    </div>
  );
}
