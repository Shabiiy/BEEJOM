import React from "react";
import type { StayItem } from "@/data/types";
import { ParallaxPlate } from "./ParallaxPlate";
import { CounterParallaxItem } from "./CounterParallaxColumns";
import { SplitText, FadeUp } from "./SplitText";
import { MagneticButton } from "./MagneticButton";

interface StayBlockProps {
  stay: StayItem;
  imageFirst?: boolean;
}

export function StayBlock({ stay, imageFirst = true }: StayBlockProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={imageFirst ? "lg:col-span-8" : "lg:col-span-8 lg:order-2"}>
        <ParallaxPlate
          src={stay.image}
          alt={stay.alt}
          aspectClass="aspect-[16/9.5]"
          direction={imageFirst ? "zoom" : "horizontal"}
          strength={7}
          scrim="bottom"
          sizes="(max-width: 1024px) 100vw, 64vw"
          className="shadow-[0_26px_64px_rgba(42,29,16,0.18)]"
        >
          <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-[#1A130C]/68 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0C32A]">
            {stay.title}
          </span>
        </ParallaxPlate>
      </div>
      <CounterParallaxItem
        offset={imageFirst ? 22 : -22}
        className={imageFirst ? "lg:col-span-4" : "lg:col-span-4 lg:order-1"}
      >
        <FadeUp>
          <div className="eyebrow text-[#B56545]">{stay.eyebrow}</div>
        </FadeUp>
        <SplitText
          as="h2"
          className="mt-2.5 font-serif text-[42px] font-medium leading-[0.98] text-[#2F4728] md:text-[54px]"
        >
          {stay.headline}
        </SplitText>
        <FadeUp delay={0.1}>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#40342D]">{stay.description}</p>
          <ul className="mt-4 space-y-2 text-[15px] leading-[1.6] text-[#40342D]">
            {stay.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B56545]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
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
      </CounterParallaxItem>
    </div>
  );
}
