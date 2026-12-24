"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface AmbientWatermarkProps {
  text: string;
  tone?: "dark" | "light";
  direction?: "left" | "right";
  className?: string;
}

/**
 * Giant ultra-low-opacity Cormorant Garamond word drifting horizontally behind a section on scroll.
 * Gives airy gallery depth without crowding foreground content.
 */
export function AmbientWatermark({
  text,
  tone = "light",
  direction = "left",
  className = "",
}: AmbientWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { xPercent: direction === "left" ? 6 : -6 },
        {
          xPercent: direction === "left" ? -10 : 10,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, direction]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <div
        ref={ref}
        className={`whitespace-nowrap font-serif text-[18vw] font-medium leading-[0.82] tracking-[-0.03em] md:text-[13vw] ${
          tone === "dark" ? "text-[#F6F0E4]/[0.036]" : "text-[#2F4728]/[0.028]"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
