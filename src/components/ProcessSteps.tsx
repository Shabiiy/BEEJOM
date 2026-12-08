"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProcessStep } from "@/data/types";
import { SketchIcon } from "./SketchIcon";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface ProcessStepsProps {
  steps: ProcessStep[];
  columns?: 4 | 5;
  showSketches?: boolean;
  darkSurface?: boolean;
}

/**
 * Signature Animation #11:
 * Counters and process steps (Dung Ho!! journey, Stay flow, Visit steps)
 * stagger in left-to-right with connecting SVG arrows drawing between them.
 */
export function ProcessSteps({
  steps,
  columns = 4,
  showSketches = false,
  darkSurface = true,
}: ProcessStepsProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const cards = wrapRef.current!.querySelectorAll<HTMLElement>("[data-step-card]");
      const arrows = wrapRef.current!.querySelectorAll<SVGPathElement>("[data-step-arrow]");

      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      arrows.forEach((p, idx) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 0.55,
          delay: 0.18 + idx * 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const gridClass =
    columns === 5
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div ref={wrapRef} className={`grid gap-6 ${gridClass}`}>
      {steps.map((step, i) => (
        <div
          key={step.number}
          data-step-card
          className={`relative border-t pt-4 ${
            darkSurface ? "border-white/35 text-[#F6F0E4]" : "border-[#B9AD94] text-[#40342D]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`text-[13px] font-medium ${
                darkSurface ? "text-[#EBC66A]" : "text-[#B56545]"
              }`}
            >
              {step.number}
            </span>

            {i < steps.length - 1 && (
              <svg
                viewBox="0 0 42 12"
                fill="none"
                aria-hidden="true"
                className="hidden h-3 w-10 lg:block"
              >
                <path
                  data-step-arrow
                  d="M1 6H39M34 1.5L39.5 6L34 10.5"
                  stroke={darkSurface ? "#EBC66A" : "#B56545"}
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>

          {showSketches && step.sketch && (
            <div className="my-3 rounded-[4px] bg-[#F6F0E4]/95 p-2">
              <SketchIcon kind={step.sketch} className="h-[72px] w-full" />
            </div>
          )}

          <div className="mt-1 font-serif text-[32px] font-normal leading-tight">
            {step.title}
          </div>
          <p
            className={`mt-1.5 text-[14px] leading-[1.55] ${
              darkSurface ? "text-[#F6F0E4]/85" : "text-[#40342D]/85"
            }`}
          >
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}
