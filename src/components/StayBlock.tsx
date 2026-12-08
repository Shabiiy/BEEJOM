import React from "react";
import type { StayItem } from "@/data/types";
import { ImageReveal } from "./ImageReveal";
import { SplitText, FadeUp } from "./SplitText";
import { MagneticButton } from "./MagneticButton";

interface StayBlockProps {
  stay: StayItem;
  imageFirst?: boolean;
}

export function StayBlock({ stay, imageFirst = true }: StayBlockProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={imageFirst ? "" : "md:order-2"}>
        <ImageReveal
          src={stay.image}
          alt={stay.alt}
          aspectClass="aspect-[1.5]"
          tornMask
          sizes="(max-width: 768px) 100vw, 48vw"
        />
      </div>
      <div className={imageFirst ? "" : "md:order-1"}>
        <FadeUp>
          <div className="eyebrow text-[#B56545]">{stay.eyebrow}</div>
        </FadeUp>
        <SplitText
          as="h2"
          className="mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
        >
          {stay.headline}
        </SplitText>
        <FadeUp delay={0.12}>
          <p className="mt-3.5 text-[17px] leading-[1.7] text-[#40342D]">{stay.description}</p>
          <ul className="mt-3.5 list-disc space-y-1.5 pl-5 text-[16px] leading-[1.7] text-[#40342D]">
            {stay.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="mt-6">
            <MagneticButton
              href={stay.ctaHref}
              variant="forest"
              event="Book"
              trackLabel={`Stay Block ${stay.title}`}
            >
              {stay.ctaLabel}
            </MagneticButton>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
