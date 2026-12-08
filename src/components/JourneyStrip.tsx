"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BEEJOM_JOURNEY } from "@/data/site";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature Animation #6:
 * "Beejom journey" strip (Farm, Stay, Experience, Food, Craft, Shop, Stories)
 * Items light up in sequence as it scrolls through, connected by a thin line drawing across.
 */
export function JourneyStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current!.querySelectorAll<HTMLElement>("[data-journey-item]");

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        items,
        { opacity: 0.28, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative pt-1">
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-[1px] bg-[#B9AD94]/40"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-[1.5px] bg-[#B56545] will-change-transform"
      />
      <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-4 lg:grid-cols-7">
        {BEEJOM_JOURNEY.map((step) => (
          <Link
            key={step.number}
            href={step.href}
            data-journey-item
            className="group block min-h-[44px] pr-3 pt-4 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="text-[13px] font-medium text-[#B56545] transition-colors group-hover:text-[#5A2525]">
              {step.number}
            </div>
            <div className="mt-0.5 flex items-center justify-between font-serif text-[28px] font-normal text-[#40342D] transition-colors group-hover:text-[#2F4728]">
              <span>{step.label}</span>
              <span
                aria-hidden="true"
                className="text-[16px] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              >
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
