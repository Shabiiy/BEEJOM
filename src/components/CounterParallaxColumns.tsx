"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface CounterParallaxItemProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Wraps any card or column item so neighboring items glide gently at opposing vertical scroll speeds.
 * Automatically disables vertical offset on mobile (< 768px) and reduced motion for clean stacking.
 */
export function CounterParallaxItem({
  children,
  offset = 32,
  className = "",
}: CounterParallaxItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current || offset === 0) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        ref.current,
        { y: offset },
        {
          y: -offset,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [reducedMotion, offset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
