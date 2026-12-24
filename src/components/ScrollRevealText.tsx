"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "div";
  /** Words highlighted in italic serif terracotta/forest accent */
  accentWords?: string[];
}

/**
 * Editorial word-by-word scrubbed illumination reveal (opacity 0.2 -> 1).
 * Pure GPU opacity — zero layout thrash, zero blur filters.
 */
export function ScrollRevealText({
  text,
  className = "",
  as: Tag = "p",
  accentWords = [],
}: ScrollRevealTextProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase().replace(/[^a-z]/g, "")));

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const spans = wrapRef.current!.querySelectorAll<HTMLElement>("[data-scrub-word]");
      gsap.fromTo(
        spans,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 86%",
            end: "bottom 56%",
            scrub: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef}>
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[^a-z]/g, "");
          const isAccent = accentSet.has(clean);
          return (
            <span
              key={`${word}-${idx}`}
              data-scrub-word
              className={`inline-block ${
                isAccent ? "italic text-[#B56545]" : ""
              }`}
              style={{ marginRight: "0.26em" }}
            >
              {word}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
