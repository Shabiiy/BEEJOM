"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TORN_PATHS } from "@/lib/tornPaths";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export type SectionSurface = "ivory" | "paper" | "forest" | "maroon" | "yellow";
export type SectionEdge = "torn" | "curve" | "arch" | "diagonal" | "flat";

const SURFACE_BG: Record<SectionSurface, string> = {
  ivory: "#F6F0E4",
  paper: "#EDE4D0",
  forest: "#2F4728",
  maroon: "#5A2525",
  yellow: "#F0C32A",
};

const CURVE_PATH = "M0,48 C360,4 1080,68 1440,22 L1440,64 L0,64 Z";
const ARCH_PATH = "M0,64 Q720,-8 1440,64 L1440,64 L0,64 Z";
const DIAGONAL_PATH = "M0,54 L1440,8 L1440,64 L0,64 Z";

interface TornSectionProps {
  id?: string;
  surface: SectionSurface;
  /** Transition style. Reserve "torn" for selected signature moments only; default rotates clean organic edges. */
  edge?: SectionEdge;
  /** Index from 0..9 to pick distinct torn path when edge="torn" */
  tearVariant?: number;
  /** Disable top edge completely (shorthand for edge="flat") */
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
  edge,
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

  // Pick varied non-repetitive transitions automatically when `edge` is omitted.
  // Keeps "torn" rare and intentional across the site.
  const resolvedEdge: SectionEdge = noTear
    ? "flat"
    : edge ?? (["curve", "flat", "arch", "diagonal", "curve", "flat"][Math.abs(tearVariant) % 6] as SectionEdge);

  useEffect(() => {
    if (reducedMotion || resolvedEdge === "flat" || !sectionRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        svgRef.current,
        {
          y: resolvedEdge === "torn" ? 18 : 22,
          scaleY: resolvedEdge === "torn" ? 0.72 : 0.65,
          transformOrigin: "50% 100%",
        },
        {
          y: 0,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 98%",
            end: "top 58%",
            scrub: true,
          },
        }
      );

      // Keep innerRef transform-free so GSAP ScrollTrigger `pin: true` (position: fixed)
      // and CSS `position: sticky` children always stay pinned cleanly to the viewport.
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, resolvedEdge]);

  const edgeSvg = () => {
    if (resolvedEdge === "flat") return null;

    if (resolvedEdge === "torn") {
      return (
        <svg
          ref={svgRef}
          viewBox="0 0 1440 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[39px] left-0 z-10 block h-[40px] w-full"
        >
          <path fill="#DDD0B6" opacity="0.7" d={pair.fringe} transform="translate(0 -1.5)" />
          <path fill="#FBF7EE" opacity="0.96" d={pair.fringe} />
          <path fill={fillColor} d={pair.fill} />
        </svg>
      );
    }

    const pathD =
      resolvedEdge === "curve"
        ? CURVE_PATH
        : resolvedEdge === "arch"
          ? ARCH_PATH
          : DIAGONAL_PATH;

    return (
      <svg
        ref={svgRef}
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[56px] left-0 z-10 block h-[58px] w-full md:-top-[63px] md:h-[64px]"
      >
        <path fill={fillColor} d={pathD} />
      </svg>
    );
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative ${
        isDark
          ? "text-[#F6F0E4]"
          : surface === "yellow"
            ? "text-[#2A1D10]"
            : "text-[#40342D]"
      } ${className}`}
      style={{ backgroundColor: fillColor, ...style }}
    >
      {edgeSvg()}

      {ambient && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            width="64"
            height="64"
            viewBox="0 0 54 54"
            fill="none"
            className="ambient-drift-a absolute left-5 top-20 opacity-[0.09]"
          >
            <path
              d="M10 42C14 24 28 12 44 10C41 26 28 38 10 42Z"
              stroke={isDark ? "#F0C32A" : "#2F4728"}
              strokeWidth="1.3"
            />
            <path
              d="M10 42C20 31 31 20 44 10"
              stroke={isDark ? "#F0C32A" : "#2F4728"}
              strokeWidth="1"
            />
          </svg>
          <svg
            width="48"
            height="48"
            viewBox="0 0 42 42"
            fill="none"
            className="ambient-drift-b absolute bottom-16 right-8 opacity-[0.09]"
          >
            <ellipse
              cx="21"
              cy="21"
              rx="14"
              ry="7"
              transform="rotate(-32 21 21)"
              stroke={isDark ? "#F6F0E4" : "#65724A"}
              strokeWidth="1.2"
            />
            <path
              d="M11 28C17 22 25 18 31 14"
              stroke={isDark ? "#F6F0E4" : "#65724A"}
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
