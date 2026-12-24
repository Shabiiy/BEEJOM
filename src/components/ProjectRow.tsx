import React from "react";
import type { ProjectItem } from "@/data/types";
import { ParallaxImage } from "./ParallaxImage";
import { SplitText, FadeUp } from "./SplitText";
import { MagneticButton } from "./MagneticButton";

interface ProjectRowProps {
  project: ProjectItem;
  index?: number;
  imageFirst?: boolean;
}

const MOTIF_LABEL: Record<string, string> = {
  shreevanam: "Parting canopy intro",
  "dung-ho": "Growing vine intro",
  bunkar: "Unrolling khadi intro",
  potternama: "Rotating wheel intro",
  strijan: "Woven motifs intro",
  "cattle-preservation-centre": "Sketch-to-life intro",
};

export function ProjectRow({ project, index = 0, imageFirst = true }: ProjectRowProps) {
  const imageCol = (
    <div className={imageFirst ? "lg:col-span-7" : "lg:col-span-7 lg:order-2"}>
      <ParallaxImage
        src={project.image}
        alt={project.alt}
        aspectClass="aspect-[16/10]"
        reveal={index % 2 === 0 ? "shutter" : "iris"}
        parallaxStrength={5}
        roundedClass="rounded-[10px]"
        imgClassName={project.slug === "strijan" ? "object-[50%_20%]" : ""}
        sizes="(max-width: 1024px) 100vw, 56vw"
        className="shadow-[0_20px_50px_rgba(42,29,16,0.12)]"
      />
    </div>
  );

  const textCol = (
    <div className={imageFirst ? "lg:col-span-5 lg:pl-6" : "lg:col-span-5 lg:order-1 lg:pr-6"}>
      <FadeUp>
        <div className="flex items-center gap-3">
          <span className="font-serif text-[44px] font-medium leading-none text-[#9E7108]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-[1px] w-8 bg-[#B9AD94]" />
          <span className="eyebrow text-[#B56545]">{project.eyebrow}</span>
        </div>
      </FadeUp>
      <SplitText
        as="h2"
        className="mt-3 font-serif text-[42px] font-medium leading-[1.0] text-[#2F4728] md:text-[56px]"
      >
        {project.headline}
      </SplitText>
      <FadeUp delay={0.12}>
        <p className="mt-3.5 text-[17px] leading-[1.7] text-[#40342D]">{project.summary}</p>
        <div className="mt-3 inline-flex items-center rounded-full border border-[#B9AD94]/70 bg-[#FBF7EE] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5A2525]">
          {MOTIF_LABEL[project.slug] || "Interactive world"}
        </div>
        <ul className="mt-4 space-y-1.5 text-[16px] leading-[1.65] text-[#40342D]">
          {project.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B56545]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <MagneticButton
            href={`/our-work/${project.slug}`}
            variant="forest"
            event="Visit"
            trackLabel={`Enter world ${project.title}`}
          >
            Enter {project.title}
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
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {imageCol}
      {textCol}
    </div>
  );
}
