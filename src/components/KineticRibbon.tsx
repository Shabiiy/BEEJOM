"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface KineticRibbonProps {
  words: string[];
  tone?: "ivory" | "paper" | "light" | "forest" | "yellow" | "earth";
  direction?: "left" | "right";
  className?: string;
}

/**
 * Quiet, print-editorial index strip linking sections together.
 * Airy hairline rules, modest calm typography, thin dash dividers, and a slow scrubbed horizontal drift.
 */
export function KineticRibbon({
  words,
  tone = "ivory",
  direction = "left",
  className = "",
}: KineticRibbonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { xPercent: direction === "left" ? 0 : -10 },
        {
          xPercent: direction === "left" ? -10 : 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion, direction]);

  const isDark = tone === "forest" || tone === "earth";
  const toneClass =
    tone === "paper"
      ? "bg-[#EDE4D0] text-[#40342D]/75 border-y border-[#B9AD94]/38"
      : isDark
        ? "bg-[#1F2F1C] text-[#F6F0E4]/72 border-y border-white/10"
        : "bg-[#F6F0E4] text-[#40342D]/72 border-y border-[#B9AD94]/35";

  const ruleClass = isDark ? "bg-[#F6F0E4]/25" : "bg-[#B9AD94]/60";
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`overflow-x-hidden py-4 md:py-5 ${toneClass} ${className}`}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-7 px-6 md:gap-10"
      >
        {repeated.map((w, i) => (
          <React.Fragment key={`${w}-${i}`}>
            <span className="whitespace-nowrap font-serif text-[19px] font-normal italic tracking-[0.02em] md:text-[22px]">
              {w}
            </span>
            <span className={`inline-block h-[1px] w-7 shrink-0 md:w-10 ${ruleClass}`} />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
