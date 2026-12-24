"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export interface GallerySlide {
  id: string;
  eyebrow: string;
  title: string;
  caption: string;
  href: string;
  image: string;
  alt: string;
  aspect?: "tall" | "wide" | "square";
}

interface HorizontalGalleryProps {
  slides: GallerySlide[];
  heading: string;
  eyebrow: string;
  ctaLabel?: string;
  ctaHref?: string;
  darkSurface?: boolean;
}

/**
 * Pinned horizontal scrolling gallery on desktop (>= 1024px) scrubbed smoothly with GSAP,
 * degrading gracefully to native momentum swipe-scroll on touch / mobile / reduced-motion.
 */
export function HorizontalGallery({
  slides,
  heading,
  eyebrow,
  ctaLabel,
  ctaHref,
  darkSurface = false,
}: HorizontalGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current!;
      const section = sectionRef.current!;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 112);

      const railTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(900, getDistance() * 1.1)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            const idx = Math.min(
              slides.length,
              Math.max(1, Math.round(self.progress * (slides.length - 1)) + 1)
            );
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Internal window counter-parallax on each card photograph as the rail moves
      track.querySelectorAll<HTMLElement>("[data-hg-img]").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6, scale: 1.14 },
          {
            xPercent: 6,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: railTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reducedMotion, slides.length]);

  const cardSize = (aspect?: GallerySlide["aspect"]) => {
    if (aspect === "tall") return "w-[80vw] sm:w-[340px] lg:w-[360px] aspect-[4/5] lg:max-h-[60vh]";
    if (aspect === "square") return "w-[80vw] sm:w-[360px] lg:w-[400px] aspect-[1/1] lg:max-h-[58vh]";
    return "w-[84vw] sm:w-[460px] lg:w-[500px] aspect-[16/10] lg:max-h-[54vh]";
  };

  return (
    <div
      ref={sectionRef}
      className={`relative overflow-x-hidden py-16 lg:flex lg:h-screen lg:min-h-[660px] lg:flex-col lg:justify-center lg:pb-10 lg:pt-24 ${
        darkSurface ? "text-[#F6F0E4]" : "text-[#40342D]"
      }`}
    >
      {/* Header row */}
      <div className="mx-auto mb-8 flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-end md:px-10 lg:mb-10 lg:px-14">
        <div>
          <div className={`eyebrow ${darkSurface ? "text-[#F0C32A]" : "text-[#B56545]"}`}>
            {eyebrow}
          </div>
          <h2
            className={`mt-2.5 font-serif text-[42px] font-medium leading-[1.0] md:text-[58px] lg:text-[64px] ${
              darkSurface ? "text-[#F6F0E4]" : "text-[#2F4728]"
            }`}
          >
            {heading}
          </h2>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-3 lg:flex">
            <span className="font-serif text-[26px] leading-none tabular-nums">
              {String(activeIndex).padStart(2, "0")}
            </span>
            <div
              className={`h-[2px] w-28 overflow-hidden rounded-full ${
                darkSurface ? "bg-white/20" : "bg-[#2A1D10]/15"
              }`}
            >
              <div
                ref={progressRef}
                style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
                className={`h-full w-full will-change-transform ${
                  darkSurface ? "bg-[#F0C32A]" : "bg-[#2F4728]"
                }`}
              />
            </div>
            <span className="text-[13px] opacity-70 tabular-nums">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className={`group inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-colors ${
                darkSurface
                  ? "bg-[#F0C32A] text-[#2A1D10] hover:bg-[#E5B21F]"
                  : "bg-[#2F4728] text-white hover:bg-[#24381E]"
              }`}
            >
              <span>{ctaLabel}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Horizontal track (scrubbed on desktop, native swipe on mobile/tablet) */}
      <div className="no-scrollbar overflow-x-auto px-5 pb-4 md:px-10 lg:overflow-visible lg:px-14">
        <div
          ref={trackRef}
          className="flex w-max snap-x snap-mandatory items-end gap-5 will-change-transform md:gap-7 lg:snap-none"
        >
          {slides.map((slide, i) => (
            <Link
              key={slide.id}
              href={slide.href}
              className={`group relative block shrink-0 snap-start overflow-hidden rounded-[8px] shadow-[0_14px_40px_rgba(42,29,16,0.12)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 ${cardSize(
                slide.aspect
              )}`}
            >
              <div data-hg-img className="absolute -inset-[6%]">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  decoding="async"
                  sizes="(max-width: 768px) 84vw, (max-width: 1024px) 46vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C140E]/88 via-[#1C140E]/20 to-transparent"
              />
              <div className="absolute left-4 top-4 rounded-full bg-[#FBF7EE]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F4728]">
                {String(i + 1).padStart(2, "0")} · {slide.eyebrow}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[30px] font-medium leading-[1.05] md:text-[36px]">
                      {slide.title}
                    </h3>
                    <p className="mt-1.5 max-w-[340px] text-[14px] text-white/85">
                      {slide.caption}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0C32A] text-[#2A1D10] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile swipe hint */}
      <div className="mt-2 px-5 text-[12px] uppercase tracking-[0.18em] opacity-60 md:px-10 lg:hidden">
        Swipe to explore →
      </div>
    </div>
  );
}
