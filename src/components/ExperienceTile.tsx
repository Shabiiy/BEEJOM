"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { ExperienceItem } from "@/data/types";
import { trackCtaClick } from "@/lib/analytics";

interface ExperienceTileProps {
  experience: ExperienceItem;
}

/**
 * Signature Animation #7:
 * Slight lift, image zoom, arrow nudge, and caption reveal on hover
 * (always visible on touch devices via .touch-caption-visible).
 */
export function ExperienceTile({ experience }: ExperienceTileProps) {
  return (
    <Link
      href={`/visit?type=experience&topic=${encodeURIComponent(experience.title)}#enquire`}
      onClick={() => trackCtaClick({ event: "Enquire", label: `Experience ${experience.title}` })}
      className="group block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1"
    >
      <div className="relative aspect-[1.55] overflow-hidden rounded-[4px]">
        <Image
          src={experience.image}
          alt={experience.alt}
          fill
          sizes="(max-width: 768px) 100vw, 32vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="touch-caption-visible absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#1E1610]/80 via-[#1E1610]/30 to-transparent px-4 pb-3 pt-8 text-[13px] text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <span>Enquire for this experience</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between font-serif text-[26px] font-normal text-[#2F4728]">
        <span>{experience.title}</span>
        <span
          aria-hidden="true"
          className="text-[18px] text-[#5A2525] transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </div>
      <div className="mt-1 text-[14px] leading-[1.5] text-[#40342D]/90">
        {experience.description} ·{" "}
        <span className="placeholder-tag">{experience.durationPlaceholder}</span>
      </div>
    </Link>
  );
}
