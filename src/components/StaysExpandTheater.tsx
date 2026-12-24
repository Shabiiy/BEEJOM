"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { StayItem } from "@/data/types";
import { MagneticButton } from "./MagneticButton";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface StaysExpandTheaterProps {
  stays: StayItem[];
}

function StayPortalSlide({ stay, index }: { stay: StayItem; index: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !frameRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "+=145%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 0% -> 42%: Floating rounded card expands smoothly edge-to-edge full-bleed
      tl.fromTo(
        frameRef.current,
        { clipPath: "inset(13% 18% 13% 18% round 28px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 0.42 },
        0
      );

      if (imgRef.current) {
        tl.fromTo(
          imgRef.current,
          { scale: 1.18 },
          { scale: 1.0, ease: "power2.out", duration: 0.62 },
          0
        );
      }

      if (hintRef.current) {
        tl.to(
          hintRef.current,
          { opacity: 0, y: -14, ease: "power2.out", duration: 0.2 },
          0.16
        );
      }

      if (scrimRef.current) {
        tl.fromTo(
          scrimRef.current,
          { opacity: 0.15 },
          { opacity: 1, ease: "power2.out", duration: 0.28 },
          0.3
        );
      }

      // 44% -> 76%: Headline, subtitle, highlights & CTA glide smoothly up strictly after full-bleed expand
      if (copyRef.current) {
        tl.fromTo(
          copyRef.current.querySelectorAll("[data-stay-reveal]"),
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            ease: "power3.out",
            duration: 0.32,
          },
          0.44
        );
      }

      // Subtle scenic hold before unpinning smoothly
      tl.to({}, { duration: 0.22 }, 0.78);
    });

    // Lightweight non-pinned scale & rise on tablet/mobile
    mm.add("(max-width: 1023px)", () => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const bgTone = index === 0 ? "bg-[#F6F0E4]" : "bg-[#EDE4D0]";
  const displayName = index === 0 ? "Gram Sanctuary" : "Shreevanam";

  return (
    <div
      ref={wrapRef}
      id={`home-${stay.slug}`}
      className={`relative overflow-hidden ${bgTone} lg:h-screen lg:min-h-[680px]`}
    >
      {/* Top quiet hint visible before card expands on desktop */}
      <div
        ref={hintRef}
        className="pointer-events-none absolute inset-x-0 top-6 z-20 hidden flex-col items-center gap-1 text-center lg:flex"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5A2525]">
          0{index + 1} · {stay.eyebrow}
        </span>
        <span className="text-[12px] text-[#40342D]/70">Scroll to step inside ↓</span>
      </div>

      {/* Expanding Full-Bleed Frame */}
      <div
        ref={frameRef}
        className="relative aspect-[3/4.2] min-h-[540px] w-full overflow-hidden sm:aspect-[16/10] sm:min-h-0 lg:absolute lg:inset-0 lg:aspect-auto"
      >
        <div ref={imgRef} className="absolute inset-0">
          <Image
            src={stay.image}
            alt={stay.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Velvety editorial scrim deepening as text rises */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D09]/92 via-[#120D09]/42 to-[#120D09]/22"
        />

        {/* Overlaid Text Emerging Right On Top of the Expanded Full-Bleed Photo */}
        <div
          ref={copyRef}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 px-5 pb-12 text-white sm:px-10 sm:pb-16 md:flex-row md:items-end lg:px-14 lg:pb-20"
        >
          <div className="max-w-[700px]">
            <div
              data-stay-reveal
              className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F0C32A]"
            >
              <span>0{index + 1}</span>
              <span className="h-[1px] w-7 bg-[#F0C32A]/60" />
              <span>{stay.eyebrow}</span>
            </div>

            <h3
              data-stay-reveal
              className="mt-3 font-serif text-[42px] font-medium leading-[0.96] text-white sm:text-[60px] lg:text-[78px]"
            >
              {stay.headline}
            </h3>

            <p
              data-stay-reveal
              className="mt-3.5 max-w-[520px] text-[16px] leading-[1.6] text-white/90 sm:text-[18px]"
            >
              {stay.description}
            </p>

            <div data-stay-reveal className="mt-5 flex flex-wrap gap-2">
              {stay.bullets.slice(0, 3).map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-white/25 bg-[#120D09]/58 px-3.5 py-1 text-[12px] font-medium text-white/92"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div data-stay-reveal className="shrink-0">
            <MagneticButton
              href={`/stay#${stay.slug}`}
              variant="mustard"
              event="Book"
              trackLabel={`Home Stay Expand ${stay.title}`}
            >
              Discover {displayName}
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Twin full-bleed scroll-expanding Stay cinema portals (Gram Sanctuary + Shreevanam).
 * Each stay opens from a calm floating card into an edge-to-edge full-screen photograph
 * before its headline and CTA rise cleanly right on top.
 */
export function StaysExpandTheater({ stays }: StaysExpandTheaterProps) {
  return (
    <div className="w-full">
      {stays.map((stay, idx) => (
        <StayPortalSlide key={stay.id} stay={stay} index={idx} />
      ))}
    </div>
  );
}
