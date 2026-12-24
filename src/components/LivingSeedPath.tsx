"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface LivingSeedPathProps {
  orientation?: "vertical" | "horizontal";
  dark?: boolean;
  className?: string;
}

/**
 * Continuous scroll-drawn botanical stem with a glowing #F0C32A seed bead traveling along it.
 * Connects distinct chapters and process sequences visually.
 */
export function LivingSeedPath({
  orientation = "vertical",
  dark = false,
  className = "",
}: LivingSeedPathProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const seedRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !fillRef.current || !seedRef.current) return;

    const ctx = gsap.context(() => {
      const isVert = orientation === "vertical";

      gsap.fromTo(
        fillRef.current,
        isVert ? { scaleY: 0, transformOrigin: "50% 0%" } : { scaleX: 0, transformOrigin: "0% 50%" },
        {
          ...(isVert ? { scaleY: 1 } : { scaleX: 1 }),
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            end: "bottom 58%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        seedRef.current,
        isVert ? { top: "0%" } : { left: "0%" },
        {
          ...(isVert ? { top: "100%" } : { left: "100%" }),
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            end: "bottom 58%",
            scrub: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion, orientation]);

  if (orientation === "horizontal") {
    return (
      <div
        ref={wrapRef}
        aria-hidden="true"
        className={`relative h-[1px] w-full ${dark ? "bg-white/20" : "bg-[#B9AD94]/45"} ${className}`}
      >
        <div
          ref={fillRef}
          className={`h-full w-full ${dark ? "bg-[#F0C32A]/75" : "bg-[#2F4728]/70"}`}
        />
        <div
          ref={seedRef}
          className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
            dark ? "bg-[#F0C32A] ring-2 ring-[#2F4728]" : "bg-[#B56545] ring-2 ring-[#F6F0E4]"
          }`}
        />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative w-[1px] ${dark ? "bg-white/18" : "bg-[#B9AD94]/40"} ${className}`}
    >
      <div
        ref={fillRef}
        className={`h-full w-full ${dark ? "bg-[#F0C32A]/75" : "bg-[#2F4728]/70"}`}
      />
      <div
        ref={seedRef}
        className={`absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
          dark ? "bg-[#F0C32A] ring-2 ring-[#231A12]" : "bg-[#B56545] ring-2 ring-[#F6F0E4]"
        }`}
      />
    </div>
  );
}
