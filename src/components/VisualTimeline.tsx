"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxImage } from "./ParallaxImage";
import { SketchIcon } from "./SketchIcon";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export interface TimelineChapter {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  isPlaceholder?: boolean;
  bullets: string[];
  image: string;
  alt: string;
  sketch: "cow" | "plant" | "farmhouse" | "basket" | "loom";
}

/**
 * Illustrated visual journey timeline for About Us (PDF §7):
 * A vertical botanical stem draws downward in sync with scroll while chapters slide in alternately.
 */
export function VisualTimeline({ chapters }: { chapters: TimelineChapter[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !stemRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stemRef.current,
        { scaleY: 0, transformOrigin: "50% 0%" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );

      wrapRef.current!.querySelectorAll<HTMLElement>("[data-tl-chapter]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className="relative mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-14">
      {/* Vertical central botanical vine (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-1/2 top-16 hidden w-[1px] -translate-x-1/2 bg-[#B9AD94]/40 lg:block"
      />
      <div
        ref={stemRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-1/2 top-16 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#F0C32A] via-[#B56545] to-[#2F4728] lg:block"
      />

      <div className="space-y-20 md:space-y-28">
        {chapters.map((ch, idx) => {
          const imageLeft = idx % 2 === 0;
          return (
            <div
              key={ch.id}
              data-tl-chapter
              className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-20"
            >
              {/* Node dot on center vine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#F6F0E4] bg-[#F0C32A] shadow-sm lg:block"
              />

              <div className={imageLeft ? "" : "lg:order-2"}>
                <ParallaxImage
                  src={ch.image}
                  alt={ch.alt}
                  aspectClass="aspect-[1.35]"
                  reveal={idx % 2 === 0 ? "shutter" : "iris"}
                  parallaxStrength={5}
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  imgClassName={ch.id === "people" ? "object-[50%_20%]" : ""}
                />
              </div>

              <div className={imageLeft ? "lg:pl-6" : "lg:order-1 lg:pr-6"}>
                <div className="mb-4 flex items-center gap-4">
                  <div className="w-20 shrink-0">
                    <SketchIcon kind={ch.sketch} className="h-[58px] w-full" />
                  </div>
                  <div className="font-serif text-[46px] font-medium leading-none text-[#F0C32A]">
                    {ch.number}
                  </div>
                </div>
                <div className="eyebrow text-[#B56545]">{ch.eyebrow}</div>
                <h2 className="mt-2.5 font-serif text-[40px] font-medium leading-[1.02] text-[#2F4728] md:text-[52px]">
                  {ch.title}
                </h2>
                <p className="mt-3.5 text-[17px] leading-[1.7] text-[#40342D]">
                  {ch.isPlaceholder ? <span className="placeholder-tag">{ch.body}</span> : ch.body}
                </p>
                <ul className="mt-4 space-y-2 text-[16px] text-[#40342D]/90">
                  {ch.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#B56545]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
