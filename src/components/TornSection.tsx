"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TORN_PATHS } from "@/lib/tornPaths";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export type SectionSurface = "ivory" | "paper" | "forest" | "maroon";

const SURFACE_BG: Record<SectionSurface, string> = {
  ivory: "#F6F0E4",
  paper: "#EDE4D0",
  forest: "#2F4728",
  maroon: "#5A2525",
};

interface TornSectionProps {
  id?: string;
  surface: SectionSurface;
  /** Index from 0..9 to pick distinct torn path; consecutive sections should pass different indices */
  tearVariant?: number;
  /** Disable top torn edge (e.g. if preceded directly by non-torn) */
  noTear?: boolean;
  /** Add subtle ambient floating botanical sketches in margins */
  ambient?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function TornSection({
  id,
  surface,
  tearVariant = 0,
  noTear = false,
  ambient = false,
  className = "",
  style,
  children,
}: TornSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const fillColor = SURFACE_BG[surface];
  const pair = TORN_PATHS[((tearVariant % TORN_PATHS.length) + TORN_PATHS.length) % TORN_PATHS.length];
  const isDark = surface === "forest" || surface === "maroon";

  useEffect(() => {
    if (reducedMotion || noTear || !sectionRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      // Torn edge slides and tears up into place scrubbed to scroll
      gsap.fromTo(
        svgRef.current,
        { y: 18, scaleY: 0.72, transformOrigin: "50% 100%" },
        {
          y: 0,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 98%",
            end: "top 62%",
            scrub: 0.6,
          },
        }
      );

      // Subtle section parallax depth
      if (innerRef.current) {
        gsap.fromTo(
          innerRef.current,
          { y: 14 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 95%",
              end: "top 45%",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, noTear]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative ${isDark ? "text-[#F6F0E4]" : "text-[#40342D]"} ${className}`}
      style={{ backgroundColor: fillColor, ...style }}
    >
      {!noTear && (
        <svg
          ref={svgRef}
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[39px] left-0 z-10 block h-[40px] w-full will-change-transform"
          style={{ filter: "drop-shadow(0 -2px 3px rgba(40,25,10,0.28))" }}
        >
          <path fill="#FBF7EE" opacity="0.95" d={pair.fringe} />
          <path fill={fillColor} d={pair.fill} />
        </svg>
      )}

      {ambient && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            width="54"
            height="54"
            viewBox="0 0 54 54"
            fill="none"
            className="ambient-drift-a absolute left-4 top-16 opacity-[0.07]"
          >
            <path
              d="M10 42C14 24 28 12 44 10C41 26 28 38 10 42Z"
              stroke={isDark ? "#F6F0E4" : "#2F4728"}
              strokeWidth="1.4"
            />
            <path
              d="M10 42C20 31 31 20 44 10"
              stroke={isDark ? "#F6F0E4" : "#2F4728"}
              strokeWidth="1"
            />
          </svg>
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            className="ambient-drift-b absolute bottom-12 right-6 opacity-[0.07]"
          >
            <ellipse
              cx="21"
              cy="21"
              rx="14"
              ry="7"
              transform="rotate(-32 21 21)"
              stroke={isDark ? "#EBC66A" : "#65724A"}
              strokeWidth="1.3"
            />
            <path
              d="M11 28C17 22 25 18 31 14"
              stroke={isDark ? "#EBC66A" : "#65724A"}
              strokeWidth="1"
            />
          </svg>
        </div>
      )}

      <div ref={innerRef} className="relative z-[1]">
        {children}
      </div>
    </section>
  );
}
