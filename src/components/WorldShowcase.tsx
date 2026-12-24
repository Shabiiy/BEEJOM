"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/data/types";
import { SketchIcon } from "./SketchIcon";
import { AmbientWatermark } from "./AmbientWatermark";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface WorldShowcaseProps {
  project: ProjectItem;
  index: number;
  mode?: "home" | "index";
}

const CYCLE_STAGES = ["Animal", "Waste", "Process", "Soil", "Plant"];

/**
 * Six genuinely distinct visual worlds — zero shared card templates.
 * Each world has its own palette, layout geometry, and continuous GPU ScrollTrigger choreography.
 */
export function WorldShowcase({ project, index, mode = "home" }: WorldShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const num = String(index + 1).padStart(2, "0");
  const slug = project.slug;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const root = rootRef.current;

    const ctx = gsap.context(() => {
      if (slug === "shreevanam") {
        // Multi-plane canopy parting + forest push zoom + staggered floating notes
        const leftLeaf = root.querySelector("[data-shree-left]");
        const rightLeaf = root.querySelector("[data-shree-right]");
        const photo = root.querySelector("[data-shree-photo]");
        const pills = root.querySelectorAll("[data-shree-pill]");

        if (photo) {
          gsap.fromTo(
            photo,
            { scale: 1.2, yPercent: -4 },
            {
              scale: 1.02,
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
        if (leftLeaf && rightLeaf) {
          gsap.fromTo(
            leftLeaf,
            { xPercent: 0 },
            {
              xPercent: -68,
              rotation: -6,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top 85%", end: "center 35%", scrub: true },
            }
          );
          gsap.fromTo(
            rightLeaf,
            { xPercent: 0 },
            {
              xPercent: 68,
              rotation: 6,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top 85%", end: "center 35%", scrub: true },
            }
          );
        }
        pills.forEach((p, i) => {
          gsap.fromTo(
            p,
            { y: 28 + i * 16 },
            {
              y: -24 - i * 14,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      } else if (slug === "dung-ho") {
        // Orbital SVG progress ring + seed orb revolving around the microscope-lens photo
        const ring = root.querySelector<SVGCircleElement>("[data-dung-ring]");
        const orb = root.querySelector<SVGGElement>("[data-dung-orb]");
        const lens = root.querySelector("[data-dung-lens]");
        if (ring) {
          const len = ring.getTotalLength();
          gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(ring, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 82%", end: "bottom 42%", scrub: true },
          });
        }
        if (orb) {
          gsap.fromTo(
            orb,
            { rotation: 0, transformOrigin: "210px 210px" },
            {
              rotation: 360,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top 82%", end: "bottom 42%", scrub: true },
            }
          );
        }
        if (lens) {
          gsap.fromTo(
            lens,
            { scale: 1.18 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      } else if (slug === "bunkar") {
        // Opposing warp-and-weft loom strips sliding past each other + horizontal maroon weft draw
        const strips = root.querySelectorAll<HTMLElement>("[data-loom-strip]");
        const weft = root.querySelector<SVGPathElement>("[data-loom-weft]");

        strips.forEach((s, i) => {
          const dir = i % 2 === 0 ? 1 : -1;
          gsap.fromTo(
            s,
            { yPercent: dir * 10 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top 92%", end: "center 45%", scrub: true },
            }
          );
        });
        if (weft) {
          const len = weft.getTotalLength();
          gsap.set(weft, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(weft, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 92%", end: "top 35%", scrub: true },
          });
        }
      } else if (slug === "potternama") {
        // Rotating concentric potter's wheel SVG driven by scroll + breathing vessel turntable
        const wheel = root.querySelector("[data-clay-wheel]");
        const vessel = root.querySelector("[data-clay-vessel]");

        if (wheel) {
          gsap.fromTo(
            wheel,
            { rotation: -45 },
            {
              rotation: 135,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
        if (vessel) {
          gsap.fromTo(
            vessel,
            { scale: 1.16, rotation: -3 },
            {
              scale: 1.0,
              rotation: 3,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      } else if (slug === "strijan") {
        // Hand-stitched dashed thread sewing itself + tilted frames straightening softly on scroll
        const stitches = root.querySelectorAll<SVGPathElement>("[data-stitch]");
        const mainFrame = root.querySelector("[data-strijan-main]");
        const subFrame = root.querySelector("[data-strijan-sub]");

        stitches.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 88%", end: "bottom 52%", scrub: true },
          });
        });
        if (mainFrame) {
          gsap.fromTo(
            mainFrame,
            { rotation: -2, y: 20 },
            {
              rotation: 0,
              y: -14,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
        if (subFrame) {
          gsap.fromTo(
            subFrame,
            { rotation: 4, y: 42 },
            {
              rotation: 1,
              y: -36,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      } else if (slug === "cattle-preservation-centre") {
        // Calm panoramic pasture pan + cow sketch gently cross-dissolving into golden-hour herd
        const pan = root.querySelector("[data-cattle-pan]");
        const sketch = root.querySelector("[data-cattle-sketch]");

        if (pan) {
          gsap.fromTo(
            pan,
            { xPercent: -5, scale: 1.12 },
            {
              xPercent: 5,
              scale: 1.04,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
        if (sketch) {
          gsap.fromTo(
            sketch,
            { y: 18, scale: 0.94 },
            {
              y: -14,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion, slug]);

  const footerActions = (light: boolean) => (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={`/our-work/${project.slug}`}
        className={`group inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-[14px] font-semibold transition-all duration-300 ${
          light
            ? "bg-[#F0C32A] text-[#2A1D10] hover:bg-[#E5B21F]"
            : "bg-[#2F4728] text-[#F6F0E4] hover:bg-[#22351C]"
        }`}
      >
        <span>Enter {project.title}</span>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
      {mode === "index" && (
        <Link
          href={`/stories?category=${encodeURIComponent(project.relatedStoryCategory)}`}
          className={`editorial-link inline-flex min-h-[44px] items-center px-2 text-[14px] font-semibold ${
            light ? "text-[#F6F0E4]/90" : "text-[#5A2525]"
          }`}
        >
          Related stories →
        </Link>
      )}
    </div>
  );

  // 01 · SHREEVANAM — Canopy Parallax Depth World
  if (slug === "shreevanam") {
    return (
      <div
        ref={rootRef}
        id={slug}
        className="relative overflow-hidden bg-[#1B2D18] py-16 text-[#F6F0E4] md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[14px] shadow-[0_28px_70px_rgba(0,0,0,0.38)] sm:aspect-[16/9] lg:aspect-[21/10]">
            <div data-shree-photo className="absolute -inset-[8%]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            {/* Parting canopy leaf silhouettes */}
            <svg
              data-shree-left
              aria-hidden="true"
              viewBox="0 0 280 420"
              className="pointer-events-none absolute -left-8 bottom-0 top-0 z-10 hidden h-full w-[22vw] text-[#111E0F]/82 md:block"
            >
              <path fill="currentColor" d="M0,0 L165,0 C115,90 215,175 135,260 C190,320 110,375 160,420 L0,420 Z" />
            </svg>
            <svg
              data-shree-right
              aria-hidden="true"
              viewBox="0 0 280 420"
              className="pointer-events-none absolute -right-8 bottom-0 top-0 z-10 hidden h-full w-[22vw] text-[#111E0F]/82 md:block"
            >
              <path fill="currentColor" d="M280,0 L115,0 C165,85 75,175 155,260 C95,320 185,370 120,420 L280,420 Z" />
            </svg>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E170C]/92 via-[#0E170C]/25 to-[#0E170C]/15"
            />

            {/* Floating micro-depth canopy notes */}
            <div className="pointer-events-none absolute right-6 top-6 z-20 hidden items-start gap-2.5 lg:flex">
              {["Food Forest", "Shade Trails", "Birdsong"].map((tag, i) => (
                <span
                  key={tag}
                  data-shree-pill
                  className={`self-start whitespace-nowrap rounded-full border border-white/25 bg-[#111E0F]/80 px-3.5 py-1.5 text-[11px] font-medium leading-none uppercase tracking-[0.18em] text-[#F6F0E4]/95 ${
                    i === 1 ? "mt-5" : i === 2 ? "mt-2" : ""
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-start justify-between gap-5 p-6 sm:p-10 md:flex-row md:items-end lg:p-12">
              <div className="max-w-[600px]">
                <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F0C32A]">
                  <span>{num}</span>
                  <span className="h-[1px] w-7 bg-[#F0C32A]/60" />
                  <span>Canopy Depth · {project.eyebrow}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-[42px] font-medium leading-[0.98] text-[#F6F0E4] sm:text-[58px] lg:text-[68px]">
                  {project.headline}
                </h3>
                <p className="mt-2.5 max-w-[460px] text-[15px] leading-[1.55] text-[#F6F0E4]/88 sm:text-[16px]">
                  {project.summary}
                </p>
              </div>
              {footerActions(true)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 02 · DUNG HO!! — Interactive Scroll-Scrubbed Orbital Cycle World
  if (slug === "dung-ho") {
    return (
      <div
        ref={rootRef}
        id={slug}
        className="relative overflow-hidden bg-[#231A12] py-20 text-[#F6F0E4] md:py-28"
      >
        <AmbientWatermark text="SOIL CYCLE" tone="dark" className="absolute inset-x-0 top-6 z-0" />

        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          {/* Orbital ring + circular microscope-lens photo */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center lg:col-span-6">
            <svg
              viewBox="0 0 420 420"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <circle cx="210" cy="210" r="196" fill="none" stroke="#F0C32A" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="6 8" />
              <circle
                data-dung-ring
                cx="210"
                cy="210"
                r="196"
                fill="none"
                stroke="#F0C32A"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform="rotate(-90 210 210)"
              />
              <g data-dung-orb>
                <circle cx="210" cy="14" r="9" fill="#F0C32A" />
                <circle cx="210" cy="14" r="16" fill="#F0C32A" fillOpacity="0.22" />
              </g>
            </svg>

            <div className="relative h-[78%] w-[78%] overflow-hidden rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-4 ring-[#F0C32A]/25">
              <div data-dung-lens className="h-full w-full">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 1024px) 78vw, 32vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F0C32A]">
              <span>{num}</span>
              <span className="h-[1px] w-7 bg-[#F0C32A]/60" />
              <span>Orbital Cycle · {project.eyebrow}</span>
            </div>
            <h3 className="mt-3 font-serif text-[46px] font-medium leading-[0.98] text-[#F6F0E4] sm:text-[62px] lg:text-[72px]">
              {project.headline}
            </h3>
            <p className="mt-4 max-w-[500px] text-[16px] leading-[1.65] text-[#F6F0E4]/85">
              {project.summary}
            </p>

            {/* Compact 5-stage horizontal orbit legend */}
            <div className="my-7 flex flex-wrap items-center gap-2">
              {CYCLE_STAGES.map((st, idx) => (
                <React.Fragment key={st}>
                  <span className="rounded-full border border-[#F0C32A]/40 bg-[#F0C32A]/10 px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F0C32A]">
                    {idx + 1}. {st}
                  </span>
                  {idx < CYCLE_STAGES.length - 1 && (
                    <span aria-hidden="true" className="text-[#F0C32A]/55">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {mode === "index" && (
              <ul className="mb-7 space-y-1.5 text-[15px] text-[#F6F0E4]/82">
                {project.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F0C32A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {footerActions(true)}
          </div>
        </div>
      </div>
    );
  }

  // 03 · BUNKAR — Loom Shuttle Split Warp-Weft Strips World (true panoramic slice, zero duplication)
  if (slug === "bunkar") {
    return (
      <div
        ref={rootRef}
        id={slug}
        className="khadi-texture relative -mt-[1px] overflow-hidden bg-[#EDE4D0] py-20 text-[#2A1D10] md:py-28"
      >
        {/* Running weft thread drawing cleanly edge-to-edge across section */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 24"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-12 h-6 w-full"
        >
          <path
            data-loom-weft
            d="M0 12 Q360 2 720 12 T1440 12"
            fill="none"
            stroke="#5A2525"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#5A2525]">
              <span>{num}</span>
              <span className="h-[1px] w-7 bg-[#5A2525]/60" />
              <span>Handloom Warp &amp; Weft · {project.eyebrow}</span>
            </div>
            <h3 className="mt-3 font-serif text-[46px] font-medium leading-[0.98] text-[#2F4728] sm:text-[60px] lg:text-[70px]">
              {project.headline}
            </h3>
            <p className="mt-4 max-w-[440px] text-[16px] leading-[1.65] text-[#40342D]">
              {project.summary}
            </p>
            {mode === "index" && (
              <ul className="my-6 space-y-1.5 text-[15px] text-[#40342D]/90">
                {project.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#5A2525]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-7">{footerActions(false)}</div>
          </div>

          {/* 4 true panoramic vertical loom slices uniting into one seamless portrait */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 lg:col-span-7">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                data-loom-strip
                className="relative aspect-[1/2.15] overflow-hidden rounded-[6px] bg-[#D9CBB0] shadow-[0_18px_40px_rgba(42,29,16,0.16)] sm:aspect-[1/1.9]"
              >
                <div
                  className="absolute inset-y-0 w-[400%]"
                  style={{ left: `${-i * 100}%` }}
                >
                  <Image
                    src={project.image}
                    alt={i === 0 ? project.alt : ""}
                    aria-hidden={i !== 0}
                    fill
                    decoding="async"
                    sizes="(max-width: 1024px) 96vw, 56vw"
                    className="object-cover object-center"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#5A2525]/[0.05]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 04 · POTTERNAMA — Spinning Kiln Wheel & Circular Turntable World
  if (slug === "potternama") {
    return (
      <div
        ref={rootRef}
        id={slug}
        className="relative overflow-hidden bg-[#3A2218] py-20 text-[#F6F0E4] md:py-28"
      >
        <div
          data-clay-wheel
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-25 md:h-[700px] md:w-[700px]"
        >
          <svg viewBox="0 0 500 500" className="h-full w-full">
            {[230, 195, 160, 125, 90, 55].map((r, i) => (
              <circle
                key={r}
                cx="250"
                cy="250"
                r={r}
                fill="none"
                stroke={i % 2 === 0 ? "#F0C32A" : "#E6B59C"}
                strokeWidth={i % 2 === 0 ? "1.6" : "1"}
                strokeDasharray={i === 1 || i === 3 ? "10 14" : undefined}
              />
            ))}
          </svg>
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <div className="lg:col-span-6 lg:order-2">
            <div className="mx-auto aspect-square w-full max-w-[500px] overflow-hidden rounded-full shadow-[0_28px_72px_rgba(0,0,0,0.45)] ring-1 ring-[#F0C32A]/40">
              <div data-clay-vessel className="relative h-full w-full">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 1024px) 84vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F0C32A]">
              <span>{num}</span>
              <span className="h-[1px] w-7 bg-[#F0C32A]/60" />
              <span>Kiln Wheel · {project.eyebrow}</span>
            </div>
            <h3 className="mt-3 font-serif text-[46px] font-medium leading-[0.98] text-[#F6F0E4] sm:text-[62px] lg:text-[72px]">
              {project.headline}
            </h3>
            <p className="mt-4 max-w-[460px] text-[16px] leading-[1.65] text-[#F6F0E4]/85">
              {project.summary}
            </p>
            {mode === "index" && (
              <ul className="my-6 space-y-1.5 text-[15px] text-[#F6F0E4]/82">
                {project.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F0C32A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-7">{footerActions(true)}</div>
          </div>
        </div>
      </div>
    );
  }

  // 05 · STRIJAN — Hand-Stitched Floating Scrapbook Collage World
  if (slug === "strijan") {
    return (
      <div
        ref={rootRef}
        id={slug}
        className="relative overflow-hidden bg-[#F6F0E4] py-20 text-[#2A1D10] md:py-28"
      >
        {/* Self-sewing terracotta running-stitch curves framed cleanly along top & bottom margins */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-45"
        >
          <path
            data-stitch
            d="M0 36 C320 12, 620 62, 1080 28 C1260 16, 1380 34, 1440 24"
            fill="none"
            stroke="#B56545"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            data-stitch
            d="M0 388 C380 364, 720 404, 1440 374"
            fill="none"
            stroke="#D7A62A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Wide uncropped portrait + drifting companion textile detail */}
            <div className="relative pb-10 lg:col-span-7">
              <div
                data-strijan-main
                className="relative aspect-[3/2] w-full overflow-hidden rounded-[12px] border-[6px] border-[#FBF7EE] shadow-[0_24px_60px_rgba(42,29,16,0.16)]"
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>

              <div
                data-strijan-sub
                className="absolute -bottom-6 -right-3 hidden w-[26%] overflow-hidden rounded-[10px] border-4 border-[#FBF7EE] shadow-[0_18px_40px_rgba(42,29,16,0.2)] sm:block"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/store/strijan-scarf.jpg"
                    alt="Hand-knitted wool piece from Strijan"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-4">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#B56545]">
                <span>{num}</span>
                <span className="h-[1px] w-7 bg-[#B56545]/60" />
                <span>Stitched Collective · {project.eyebrow}</span>
              </div>
              <h3 className="mt-3 font-serif text-[46px] font-medium leading-[0.98] text-[#2F4728] sm:text-[60px] lg:text-[68px]">
                {project.headline}
              </h3>
              <p className="mt-4 max-w-[440px] text-[16px] leading-[1.65] text-[#40342D]">
                {project.summary}
              </p>
              {mode === "index" && (
                <ul className="my-6 space-y-1.5 text-[15px] text-[#40342D]/90">
                  {project.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B56545]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-7">{footerActions(false)}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 06 · CATTLE PRESERVATION CENTRE — Calm Panoramic Dawn Sketch-to-Life World
  return (
    <div
      ref={rootRef}
      id={slug}
      className="relative overflow-hidden bg-[#2D2118] py-16 text-[#F6F0E4] md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] shadow-[0_28px_72px_rgba(0,0,0,0.42)] sm:aspect-[16/9] lg:aspect-[21/9]">
          <div data-cattle-pan className="absolute -inset-[6%]">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E150F]/90 via-[#1E150F]/28 to-[#1E150F]/18"
          />

          {/* Crisp cream cow sketch badge gently drifting on scroll */}
          <div
            data-cattle-sketch
            className="pointer-events-none absolute right-8 top-8 hidden w-44 rounded-[12px] bg-[#FBF7EE] p-3.5 shadow-[0_16px_38px_rgba(0,0,0,0.28)] ring-1 ring-[#2A1D10]/10 lg:block"
          >
            <SketchIcon kind="cow" className="h-[100px] w-full" />
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start justify-between gap-5 p-6 sm:p-10 md:flex-row md:items-end lg:p-12">
            <div className="max-w-[620px]">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F0C32A]">
                <span>{num}</span>
                <span className="h-[1px] w-7 bg-[#F0C32A]/60" />
                <span>Dawn Sanctuary · {project.eyebrow}</span>
              </div>
              <h3 className="mt-2.5 font-serif text-[40px] font-medium leading-[0.98] text-[#F6F0E4] sm:text-[54px] lg:text-[64px]">
                {project.headline}
              </h3>
              <p className="mt-2.5 max-w-[460px] text-[15px] leading-[1.55] text-[#F6F0E4]/88 sm:text-[16px]">
                {project.summary}
              </p>
            </div>
            {footerActions(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
