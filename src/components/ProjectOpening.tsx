"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/data/types";
import { MagneticButton } from "./MagneticButton";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface ProjectOpeningProps {
  project: ProjectItem;
}

const IDENTITY_BADGE: Record<string, string> = {
  bunkar: "Handloom · Unrolling Khadi",
  potternama: "Terracotta · Potter's Wheel",
  strijan: "Collective · Woven Motifs",
  "dung-ho": "Cycle · Living Soil",
  shreevanam: "Food Forest · Parting Canopy",
  "cattle-preservation-centre": "Sanctuary · Sketch to Life",
};

/**
 * PDF §5: Every Our Work project opens with its own craft-inspired visual identity animation.
 * Lightweight, GPU-only (transform / opacity / clip-path / strokeDashoffset), fast (~0.9–1.2s),
 * with full reduced-motion safety and immediate crisp mobile rendering.
 */
export function ProjectOpening({ project }: ProjectOpeningProps) {
  const rootRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const leftLeafRef = useRef<SVGSVGElement>(null);
  const rightLeafRef = useRef<SVGSVGElement>(null);
  const wheelRef = useRef<SVGSVGElement>(null);
  const sketchOverlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const slug = project.slug;
  const isDarkTheme =
    slug === "dung-ho" || slug === "shreevanam" || slug === "cattle-preservation-centre" || slug === "potternama";

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const draws = rootRef.current!.querySelectorAll<SVGGeometryElement>("[data-opening-draw]");
      draws.forEach((el) => {
        if ("getTotalLength" in el) {
          const len = el.getTotalLength();
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (slug === "bunkar") {
        // Khadi cloth curtain unrolls downward while warp/weft threads weave across
        if (curtainRef.current) {
          tl.fromTo(
            curtainRef.current,
            { scaleY: 1, transformOrigin: "50% 0%" },
            { scaleY: 0, duration: 0.95, ease: "power3.inOut" },
            0.2
          );
        }
        if (draws.length) {
          tl.to(draws, { strokeDashoffset: 0, duration: 0.75, stagger: 0.04, ease: "power2.out" }, 0);
        }
        if (photoWrapRef.current) {
          tl.fromTo(
            photoWrapRef.current,
            { scale: 1.09 },
            { scale: 1, duration: 1.15, ease: "power3.out" },
            0.15
          );
        }
      } else if (slug === "potternama") {
        // Slowly rotating potter's wheel expands into circular iris clay vessel reveal
        if (photoWrapRef.current) {
          tl.fromTo(
            photoWrapRef.current,
            { clipPath: "circle(16% at 50% 50%)", scale: 1.1 },
            {
              clipPath: "circle(90% at 50% 50%)",
              scale: 1,
              duration: 1.15,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0.15
          );
        }
        if (draws.length) {
          tl.to(draws, { strokeDashoffset: 0, duration: 0.85, stagger: 0.08 }, 0);
        }
        if (wheelRef.current) {
          gsap.to(wheelRef.current, {
            rotation: 90,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      } else if (slug === "strijan") {
        // Embroidery hoop floral mandala blooms outward, then turns gently on scroll like a hand-worked frame
        if (draws.length) {
          tl.to(draws, { strokeDashoffset: 0, duration: 0.9, stagger: 0.045, ease: "power2.out" }, 0.05);
        }
        if (wheelRef.current) {
          gsap.to(wheelRef.current, {
            rotation: 60,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        if (photoWrapRef.current) {
          tl.fromTo(
            photoWrapRef.current,
            { clipPath: "inset(8% 8% 8% 8% round 14px)", scale: 1.07 },
            {
              clipPath: "inset(0% 0% 0% 0% round 10px)",
              scale: 1,
              duration: 1.05,
              ease: "power3.out",
              clearProps: "clipPath",
            },
            0.1
          );
        }
      } else if (slug === "dung-ho") {
        // Botanical vine & leaf grows upward, blooming into earth-to-product iris reveal
        if (draws.length) {
          tl.to(draws, { strokeDashoffset: 0, duration: 0.9, stagger: 0.09 }, 0);
        }
        if (photoWrapRef.current) {
          tl.fromTo(
            photoWrapRef.current,
            { clipPath: "circle(14% at 50% 62%)", scale: 1.1 },
            {
              clipPath: "circle(92% at 50% 50%)",
              scale: 1,
              duration: 1.1,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0.22
          );
        }
      } else if (slug === "shreevanam") {
        // Layered canopy leaves part outward left/right unveiling the misty forest landscape
        if (leftLeafRef.current) {
          tl.fromTo(
            leftLeafRef.current,
            { xPercent: 0, rotation: 0 },
            { xPercent: -55, rotation: -8, duration: 1.15, ease: "power3.inOut" },
            0.1
          );
        }
        if (rightLeafRef.current) {
          tl.fromTo(
            rightLeafRef.current,
            { xPercent: 0, rotation: 0 },
            { xPercent: 55, rotation: 8, duration: 1.15, ease: "power3.inOut" },
            0.1
          );
        }
        if (photoWrapRef.current) {
          tl.fromTo(
            photoWrapRef.current,
            { scale: 1.1 },
            { scale: 1, duration: 1.25, ease: "power3.out" },
            0.05
          );
        }
        // Subtle parallax push on leaves as user scrolls down
        if (leftLeafRef.current && rightLeafRef.current) {
          gsap.to(leftLeafRef.current, {
            xPercent: -85,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to(rightLeafRef.current, {
            xPercent: 85,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true },
          });
        }
      } else if (slug === "cattle-preservation-centre") {
        // Hand-drawn cow outline sketches first, then cross-dissolves into real herd photography
        if (draws.length) {
          tl.to(draws, { strokeDashoffset: 0, duration: 0.85, stagger: 0.06, ease: "power2.inOut" }, 0);
        }
        if (sketchOverlayRef.current) {
          tl.to(sketchOverlayRef.current, { opacity: 0, duration: 0.65, ease: "power2.out" }, 0.72);
        }
        if (photoWrapRef.current) {
          tl.fromTo(
            photoWrapRef.current,
            { opacity: 0.2, scale: 1.08 },
            { opacity: 1, scale: 1, duration: 1.0, ease: "power3.out" },
            0.4
          );
        }
      }

      if (textRef.current) {
        tl.fromTo(
          textRef.current.querySelectorAll<HTMLElement>("[data-open-text]"),
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.09, clearProps: "transform,opacity" },
          0.3
        );
      }

      // Gentle ambient scroll parallax on hero photo for all 6 projects
      if (photoWrapRef.current) {
        gsap.to(photoWrapRef.current, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, slug]);

  const bgClass =
    slug === "potternama"
      ? "bg-[#3A2218] text-[#F6F0E4]"
      : slug === "dung-ho"
        ? "bg-[#22341D] text-[#F6F0E4]"
        : slug === "shreevanam"
          ? "bg-[#1D2D19] text-[#F6F0E4]"
          : slug === "cattle-preservation-centre"
            ? "bg-[#2D2118] text-[#F6F0E4]"
            : slug === "strijan"
              ? "bg-[#F6F0E4] text-[#40342D]"
              : "khadi-texture bg-[#EDE4D0] text-[#40342D]";

  return (
    <header ref={rootRef} className={`relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 ${bgClass}`}>
      {/* Bunkar: Khadi weave curtain + animated warp/weft threads */}
      {slug === "bunkar" && (
        <>
          <div
            ref={curtainRef}
            aria-hidden="true"
            className="khadi-texture pointer-events-none absolute inset-0 z-20 bg-[#E6D9BF]"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-16 z-10 h-44 w-full opacity-35"
          >
            {[24, 58, 92, 126, 160, 194].map((y, idx) => (
              <path
                key={y}
                data-opening-draw
                d={`M0 ${y} Q360 ${y + (idx % 2 === 0 ? 14 : -14)} 720 ${y} T1440 ${y}`}
                stroke={idx % 2 === 0 ? "#5A2525" : "#2F4728"}
                strokeWidth="1.2"
                fill="none"
              />
            ))}
          </svg>
        </>
      )}

      {/* Potternama: Rotating concentric potter's wheel SVG rings */}
      {slug === "potternama" && (
        <svg
          ref={wheelRef}
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="wheel-spin-slow pointer-events-none absolute -right-24 top-10 z-0 h-[420px] w-[420px] opacity-25 md:h-[560px] md:w-[560px]"
        >
          {[180, 152, 124, 96, 68, 40].map((r, i) => (
            <circle
              key={r}
              data-opening-draw
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? "#F0C32A" : "#E6B59C"}
              strokeWidth={i % 2 === 0 ? "1.6" : "1"}
              strokeDasharray={i === 1 ? "10 12" : undefined}
            />
          ))}
        </svg>
      )}

      {/* Strijan: Hand-embroidered floral hoop & lotus-petal mandala inspired by women's stitchwork */}
      {slug === "strijan" && (
        <>
          <svg
            ref={wheelRef}
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="wheel-spin-slow pointer-events-none absolute -left-24 top-16 z-0 h-[360px] w-[360px] opacity-[0.26] md:h-[480px] md:w-[480px]"
          >
            {/* Outer wooden embroidery hoop + running-stitch ring */}
            <circle data-opening-draw cx="210" cy="210" r="186" fill="none" stroke="#B56545" strokeWidth="1.6" />
            <circle
              data-opening-draw
              cx="210"
              cy="210"
              r="168"
              fill="none"
              stroke="#5A2525"
              strokeWidth="1.2"
              strokeDasharray="6 9"
            />
            <circle data-opening-draw cx="210" cy="210" r="126" fill="none" stroke="#D7A62A" strokeWidth="1.1" strokeDasharray="3 8" />
            {/* 8 delicate embroidered lotus petals radiating from center */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                data-opening-draw
                d="M210 156 C234 118, 234 80, 210 54 C186 80, 186 118, 210 156 Z"
                transform={`rotate(${deg} 210 210)`}
                fill="none"
                stroke={deg % 90 === 0 ? "#B56545" : "#5A2525"}
                strokeWidth="1.35"
              />
            ))}
            {/* Inner flower bud */}
            <circle data-opening-draw cx="210" cy="210" r="24" fill="none" stroke="#D7A62A" strokeWidth="1.5" />
            <circle data-opening-draw cx="210" cy="210" r="7" fill="none" stroke="#5A2525" strokeWidth="1.4" />
          </svg>

          {/* Subtle trailing stitch thread along lower edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-3 z-0 h-14 w-full opacity-40"
          >
            <path
              data-opening-draw
              d="M0 44 C260 12, 540 68, 860 36 C1120 12, 1300 58, 1440 30"
              stroke="#B56545"
              strokeWidth="1.5"
              strokeDasharray="8 8"
              fill="none"
            />
          </svg>
        </>
      )}

      {/* Dung Ho!!: Branching botanical vine growing upward */}
      {slug === "dung-ho" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 360 520"
          className="pointer-events-none absolute -left-8 bottom-0 z-0 h-[440px] w-[320px] opacity-30"
        >
          <path
            data-opening-draw
            d="M140 520 C138 410, 178 330, 152 220 C138 150, 168 90, 184 24"
            stroke="#F0C32A"
            strokeWidth="2.4"
            fill="none"
          />
          <path
            data-opening-draw
            d="M156 360 C110 340, 82 308, 66 266 C112 272, 146 300, 156 360 Z"
            stroke="#9EB582"
            strokeWidth="1.8"
            fill="none"
          />
          <path
            data-opening-draw
            d="M150 245 C208 228, 248 190, 272 142 C216 144, 176 178, 150 245 Z"
            stroke="#9EB582"
            strokeWidth="1.8"
            fill="none"
          />
        </svg>
      )}

      {/* Shreevanam: Parting canopy leaf silhouettes */}
      {slug === "shreevanam" && (
        <>
          <svg
            ref={leftLeafRef}
            aria-hidden="true"
            viewBox="0 0 320 420"
            className="pointer-events-none absolute -left-12 bottom-0 top-0 z-20 hidden h-full w-[26vw] text-[#172514]/80 md:block"
          >
            <path
              fill="currentColor"
              d="M0,0 L180,0 C140,80 220,160 150,240 C210,300 130,360 180,420 L0,420 Z"
            />
          </svg>
          <svg
            ref={rightLeafRef}
            aria-hidden="true"
            viewBox="0 0 320 420"
            className="pointer-events-none absolute -right-12 bottom-0 top-0 z-20 hidden h-full w-[26vw] text-[#172514]/80 md:block"
          >
            <path
              fill="currentColor"
              d="M320,0 L140,0 C180,90 100,170 170,250 C110,320 190,370 140,420 L320,420 Z"
            />
          </svg>
        </>
      )}

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[0.74fr_1.26fr] md:gap-12 md:px-10 lg:px-14">
        <div ref={textRef}>
          <div
            data-open-text
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isDarkTheme
                ? "border-[#F0C32A]/45 bg-[#F0C32A]/10 text-[#F0C32A]"
                : "border-[#B9AD94] bg-[#FBF7EE] text-[#5A2525]"
            }`}
          >
            {IDENTITY_BADGE[slug] || project.eyebrow}
          </div>

          <h1
            data-open-text
            className={`mt-4 font-serif text-[40px] font-medium leading-[1.02] sm:text-[50px] lg:text-[60px] ${
              isDarkTheme ? "text-[#F6F0E4]" : "text-[#2F4728]"
            }`}
          >
            {project.headline}
          </h1>

          <p
            data-open-text
            className={`mt-5 max-w-[480px] text-[18px] leading-[1.6] md:text-[19px] ${
              isDarkTheme ? "text-[#F6F0E4]/88" : "text-[#40342D]"
            }`}
          >
            {project.summary}
          </p>

          <div data-open-text className="mt-7 flex flex-wrap gap-3">
            <MagneticButton
              href={`/visit?type=experience&topic=${encodeURIComponent(project.title)}#enquire`}
              variant="mustard"
              event="Enquire"
              trackLabel={`Project Opening Visit ${project.title}`}
            >
              Visit {project.title}
            </MagneticButton>
            <MagneticButton
              href="/our-work"
              variant={isDarkTheme ? "outline-light" : "forest"}
              showArrow={false}
            >
              All six worlds
            </MagneticButton>
          </div>
        </div>

        {/* Visual Frame */}
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[12px] shadow-[0_26px_64px_rgba(0,0,0,0.22)]">
          <div ref={photoWrapRef} className="relative h-full w-full will-change-transform">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className={`object-cover ${slug === "strijan" ? "object-[50%_20%]" : ""}`}
            />
          </div>

          {/* Cattle Preservation Centre: Hand-drawn cow outline dissolving into real herd */}
          {slug === "cattle-preservation-centre" && (
            <div
              ref={sketchOverlayRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2D2118]/78 p-10"
            >
              <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full max-w-[380px]">
                <path
                  data-opening-draw
                  d="M26 112C65 110 135 111 195 112"
                  stroke="#F0C32A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  data-opening-draw
                  d="M46 78C44 58 52 44 68 42C82 40 98 43 116 41C126 39 134 29 144 30C154 31 158 41 167 43C176 45 186 42 194 45C201 48 205 55 204 62C203 69 197 73 190 73C184 73 180 68 176 68C171 68 168 77 161 81C154 85 144 85 135 84C116 83 84 85 68 82"
                  stroke="#F6F0E4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  data-opening-draw
                  d="M167 68C167 79 172 86 177 83C181 80 180 72 182 69"
                  stroke="#F6F0E4"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  data-opening-draw
                  d="M178 43C174 34 176 26 181 24M191 44C194 35 198 29 203 28"
                  stroke="#F0C32A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  data-opening-draw
                  d="M66 82L64 111M84 84L86 111M136 84L134 111M156 83L160 111"
                  stroke="#F6F0E4"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
