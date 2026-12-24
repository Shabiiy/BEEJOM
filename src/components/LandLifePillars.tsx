"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { LAND_LIFE_PILLARS } from "@/data/site";
import { SketchIcon } from "./SketchIcon";
import { CounterParallaxItem } from "./CounterParallaxColumns";

const PILLAR_PHOTOS: Record<string, { src: string; alt: string }> = {
  Animals: { src: "/images/stories/animals.jpg", alt: "White indigenous calf at Beejom" },
  Soil: { src: "/images/stories/dungho-soil.jpg", alt: "Working living soil in the fields" },
  Stay: { src: "/images/stays/gram-sanctuary.jpg", alt: "Beejom Gram Sanctuary brick homestead" },
  Food: { src: "/images/experiences/farm-to-table.jpg", alt: "Banana-leaf farm-to-table meal" },
  Craft: { src: "/images/projects/potternama.jpg", alt: "Potternama clay wheel craft" },
};

/**
 * Interactive 5-pillar sketch strip: hovering/focusing reveals a layered real photograph behind the sketch.
 */
export function LandLifePillars() {
  const [hovered, setHovered] = useState<string | null>(null);

  const offsets = [18, -16, 22, -18, 16];

  return (
    <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5 md:gap-7">
      {LAND_LIFE_PILLARS.map((pillar, i) => {
        const photo = PILLAR_PHOTOS[pillar.label];
        const isActive = hovered === pillar.label;
        return (
          <CounterParallaxItem
            key={pillar.label}
            offset={offsets[i % offsets.length]}
            className="last:col-span-2 sm:last:col-span-1"
          >
            <Link
              href={pillar.href}
              onMouseEnter={() => setHovered(pillar.label)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(pillar.label)}
              onBlur={() => setHovered(null)}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[10px] border border-[#B9AD94]/50 bg-[#FBF7EE] p-4 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:border-[#2F4728] hover:shadow-[0_18px_40px_rgba(42,29,16,0.16)]"
            >
            {/* Layered photo preview revealed smoothly on hover/focus */}
            {photo && (
              <div
                className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 46vw, 19vw"
                  className="scale-105 object-cover transition-transform duration-700 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C140E]/82 via-[#1C140E]/38 to-[#1C140E]/20" />
              </div>
            )}

            <div className={`relative z-[1] transition-opacity duration-300 ${isActive ? "opacity-0" : "opacity-100"}`}>
              <SketchIcon kind={pillar.sketch} alt={pillar.alt} delay={i * 0.07} />
            </div>

            <div
              className={`relative z-[1] mt-3 flex min-h-[44px] items-center justify-between border-t pt-2.5 font-serif text-[25px] transition-colors duration-300 ${
                isActive
                  ? "border-white/40 text-[#F6F0E4]"
                  : "border-[#B9AD94]/70 text-[#2F4728]"
              }`}
            >
              <span>{pillar.label}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>
          </CounterParallaxItem>
        );
      })}
    </div>
  );
}
