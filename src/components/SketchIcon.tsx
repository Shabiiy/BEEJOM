"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export type SketchKind = "cow" | "plant" | "farmhouse" | "basket" | "loom";

interface SketchIconProps {
  kind: SketchKind;
  alt?: string;
  className?: string;
  delay?: number;
  accentRule?: boolean;
}

function SketchArtwork({ kind }: { kind: SketchKind }) {
  const stroke = "#3A2C22";
  const subtle = "#7A6A58";

  switch (kind) {
    case "cow":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-full w-full">
          {/* Ground tuft */}
          <path data-draw d="M26 112C65 110 135 111 195 112" stroke={subtle} strokeWidth="1.2" strokeLinecap="round" />
          <path data-draw d="M88 111L86 105M93 111L95 104M145 111L144 106" stroke={subtle} strokeWidth="1" strokeLinecap="round" />
          {/* Indigenous zebu cow body & hump */}
          <path
            data-draw
            d="M46 78C44 58 52 44 68 42C82 40 98 43 116 41C126 39 134 29 144 30C154 31 158 41 167 43C176 45 186 42 194 45C201 48 205 55 204 62C203 69 197 73 190 73C184 73 180 68 176 68C171 68 168 77 161 81C154 85 144 85 135 84C116 83 84 85 68 82"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dewlap */}
          <path data-draw d="M167 68C167 79 172 86 177 83C181 80 180 72 182 69" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          {/* Horns & ears */}
          <path data-draw d="M178 43C174 34 176 26 181 24M191 44C194 35 198 29 203 28" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path data-draw d="M174 47C167 49 164 53 168 56C172 58 176 54 178 51" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          {/* Eye & muzzle */}
          <path data-draw d="M189 52C191 52 192 53 191 54" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path data-draw d="M196 64C199 64 201 66 200 68" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          {/* Four legs */}
          <path data-draw d="M60 79L58 110M67 82L66 110M75 82L78 108" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <path data-draw d="M140 84L139 111M148 83L149 110M157 81L160 109" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          {/* Tail */}
          <path data-draw d="M47 50C38 56 36 74 38 92C36 97 34 102 38 106C41 103 42 97 41 92" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Subtle shading ribs */}
          <path data-draw d="M84 54C82 62 84 70 88 75M96 52C94 61 96 70 100 76M110 53C109 61 110 69 114 75" stroke={subtle} strokeWidth="1" strokeLinecap="round" />
        </svg>
      );

    case "plant":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-full w-full">
          {/* Soil line */}
          <path data-draw d="M72 114C96 111 142 111 168 114" stroke={subtle} strokeWidth="1.4" strokeLinecap="round" />
          {/* Central stem */}
          <path data-draw d="M120 113C120 88 120 62 120 34" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          {/* Top twin leaves */}
          <path data-draw d="M120 42C112 31 105 22 103 13C113 17 120 27 120 42Z" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          <path data-draw d="M120 42C128 31 135 22 137 13C127 17 120 27 120 42Z" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Mid-right leaf */}
          <path data-draw d="M120 74C131 61 146 50 162 47C158 63 142 74 120 78" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path data-draw d="M122 75C136 67 148 58 158 50" stroke={subtle} strokeWidth="1.1" strokeLinecap="round" />
          {/* Mid-left branch & leaves */}
          <path data-draw d="M120 86C106 77 92 66 76 61C79 77 95 88 120 89" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path data-draw d="M117 86C103 79 90 71 80 64" stroke={subtle} strokeWidth="1.1" strokeLinecap="round" />
          {/* Lower leaves */}
          <path data-draw d="M120 99C108 94 94 94 84 102C96 106 108 104 120 99Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path data-draw d="M120 96C134 90 148 90 158 98C145 103 132 102 120 96Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          {/* Bud accents */}
          <path data-draw d="M114 52C116 49 124 49 126 52" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "farmhouse":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-full w-full">
          {/* Horizon & path */}
          <path data-draw d="M18 108C74 106 164 106 222 108" stroke={subtle} strokeWidth="1.3" strokeLinecap="round" />
          {/* Left shade tree */}
          <path data-draw d="M48 107L50 76M54 107L53 76" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path data-draw d="M30 74C24 62 32 45 45 43C48 31 62 29 69 38C80 39 86 52 80 63C76 72 64 76 52 75C41 77 33 77 30 74Z" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          {/* Farmhouse roof & walls */}
          <path data-draw d="M76 70L110 38L144 68L192 66L164 38L110 38" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path data-draw d="M84 66V106H184V66" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path data-draw d="M142 68V106" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          {/* Windows & arched door */}
          <rect data-draw x="98" y="74" width="22" height="16" rx="1" stroke={stroke} strokeWidth="1.5" />
          <path data-draw d="M109 74V90M98 82H120" stroke={subtle} strokeWidth="1.1" />
          <circle data-draw cx="110" cy="54" r="4.5" stroke={stroke} strokeWidth="1.4" />
          <path data-draw d="M161 106V80C161 76 171 76 171 80V106" stroke={stroke} strokeWidth="1.5" />
          <rect data-draw x="148" y="76" width="8" height="12" stroke={stroke} strokeWidth="1.3" />
          {/* Right palm / trees */}
          <path data-draw d="M204 107L204 72M204 72C194 65 186 67 182 72M204 72C213 65 221 67 224 72M204 72C200 60 205 52 212 49" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "basket":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-full w-full">
          {/* Woven basket body */}
          <path data-draw d="M58 64C64 98 84 110 120 110C156 110 176 98 182 64" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <ellipse data-draw cx="120" cy="64" rx="64" ry="11" stroke={stroke} strokeWidth="1.8" />
          {/* Weave lines */}
          <path data-draw d="M64 78C92 86 148 86 176 78M70 92C96 99 144 99 170 92" stroke={subtle} strokeWidth="1.2" strokeLinecap="round" />
          <path data-draw d="M84 74L88 104M104 75L106 109M122 75V110M140 75L138 109M158 74L154 104" stroke={subtle} strokeWidth="1.1" strokeLinecap="round" />
          {/* Harvest vegetables & gourds */}
          <path data-draw d="M74 60C67 44 63 29 66 20C74 28 84 42 90 58" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle data-draw cx="106" cy="46" r="15" stroke={stroke} strokeWidth="1.7" />
          <path data-draw d="M104 31C106 27 109 27 110 31" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <ellipse data-draw cx="136" cy="50" rx="14" ry="12" stroke={stroke} strokeWidth="1.7" />
          <circle data-draw cx="85" cy="57" r="10" stroke={stroke} strokeWidth="1.6" />
          <path data-draw d="M148 48C156 38 168 38 172 48C174 54 166 61 154 60" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
          <path data-draw d="M119 36C125 27 137 28 142 38" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "loom":
      return (
        <svg viewBox="0 0 240 130" fill="none" className="h-full w-full">
          {/* Ground line */}
          <path data-draw d="M24 114H214" stroke={subtle} strokeWidth="1.2" strokeLinecap="round" />
          {/* Wooden loom uprights & crossbeams */}
          <path data-draw d="M48 113V24M68 113V28M40 38H110M44 50H104" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path data-draw d="M68 74H136L146 80H68" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          <path data-draw d="M52 88H92M52 96H90M52 104H92" stroke={subtle} strokeWidth="1.3" strokeLinecap="round" />
          {/* Warp threads */}
          <path data-draw d="M74 44L136 74M84 44L136 70M94 44L136 66" stroke={subtle} strokeWidth="1" strokeLinecap="round" />
          {/* Weaver sitting on bench */}
          <circle data-draw cx="156" cy="40" r="8.5" stroke={stroke} strokeWidth="1.7" />
          <path data-draw d="M149 36C153 31 161 31 164 36" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path data-draw d="M153 49C146 56 144 70 148 82L134 94L138 109" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path data-draw d="M159 49C168 58 168 74 162 86H146" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Hands guiding shuttle */}
          <path data-draw d="M149 60L128 66M156 64L134 72" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          {/* Stool & basket */}
          <path data-draw d="M148 88V113M166 88V113M144 88H170" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <rect data-draw x="180" y="88" width="24" height="25" rx="2" stroke={stroke} strokeWidth="1.5" />
          <path data-draw d="M180 96H204M180 104H204" stroke={subtle} strokeWidth="1.1" />
        </svg>
      );
  }
}

/**
 * Hand-drawn vector sketches with GSAP stroke-dashoffset pen-drawing reveal
 * on scroll (fallback immediately visible under prefers-reduced-motion).
 */
export function SketchIcon({
  kind,
  alt,
  className = "h-[120px] w-full",
  delay = 0,
  accentRule = false,
}: SketchIconProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const paths = wrapRef.current!.querySelectorAll<SVGGeometryElement>("[data-draw]");
      paths.forEach((p, idx) => {
        const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 120;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.2 });
        gsap.to(p, {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 0.85,
          delay: delay + Math.min(idx * 0.045, 0.36),
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            once: true,
          },
        });
      });

      if (ruleRef.current) {
        const len = ruleRef.current.getTotalLength();
        gsap.set(ruleRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(ruleRef.current, {
          strokeDashoffset: 0,
          duration: 0.9,
          delay: delay + 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion, delay]);

  return (
    <div ref={wrapRef} className="relative" role="img" aria-label={alt || `Hand-drawn sketch of ${kind}`}>
      <div className={`relative transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 ${className}`}>
        <SketchArtwork kind={kind} />
      </div>
      {accentRule && (
        <svg viewBox="0 0 220 4" fill="none" className="mt-1 h-1 w-full" aria-hidden="true">
          <path ref={ruleRef} d="M0 2 Q55 0.5 110 2 T220 2" stroke="#B9AD94" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
}
