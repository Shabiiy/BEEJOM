"use client";

import React from "react";
import type { ProjectItem } from "@/data/types";
import { ParallaxPlate } from "./ParallaxPlate";
import { CounterParallaxItem } from "./CounterParallaxColumns";
import { AmbientWatermark } from "./AmbientWatermark";
import { LivingSeedPath } from "./LivingSeedPath";
import { SketchIcon } from "./SketchIcon";
import { SplitText, FadeUp } from "./SplitText";

interface ProjectWorldBodyProps {
  project: ProjectItem;
}

/**
 * Distinct, bespoke body layout for every single `/our-work/[project]` page
 * so no two worlds ever share the same template below their opening animation.
 */
export function ProjectWorldBody({ project }: ProjectWorldBodyProps) {
  const slug = project.slug;
  const sections = project.detailSections;

  // 01 · SHREEVANAM — Vertical misty canopy walk with floating full-width stops
  if (slug === "shreevanam") {
    const photos = [
      "/images/projects/shreevanam.jpg",
      "/images/stays/shreevanam.jpg",
      "/images/stories/seasons.jpg",
    ];
    return (
      <section className="relative overflow-hidden bg-[#1D2D19] py-20 text-[#F6F0E4] md:py-28">
        <AmbientWatermark text="SHREEVANAM" tone="dark" className="absolute inset-x-0 top-4" />
        <div className="relative z-10 mx-auto max-w-[1440px] space-y-24 px-5 md:px-10 lg:px-14">
          {sections.map((sec, idx) => (
            <div key={sec.heading} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-8 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <ParallaxPlate
                  src={photos[idx % photos.length]}
                  alt={sec.heading}
                  aspectClass="aspect-[16/9]"
                  direction={idx % 2 === 0 ? "zoom" : "vertical"}
                  scrim="bottom"
                >
                  <span className="absolute left-6 top-6 rounded-full border border-white/25 bg-[#111E0F]/72 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F0C32A]">
                    Stop {String(idx + 1).padStart(2, "0")}
                  </span>
                </ParallaxPlate>
              </div>
              <div className={`lg:col-span-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <FadeUp>
                  <div className="eyebrow text-[#F0C32A]">Shreevanam Canopy</div>
                  <h2 className="mt-2 font-serif text-[38px] font-medium leading-[1.05] text-[#F6F0E4] md:text-[46px]">
                    {sec.heading}
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.7] text-[#F6F0E4]/85">
                    {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
                  </p>
                </FadeUp>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 02 · DUNG HO!! — Deep earth living stem connecting each note downward
  if (slug === "dung-ho") {
    return (
      <section className="relative overflow-hidden bg-[#231A12] py-20 text-[#F6F0E4] md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-14 max-w-[680px]">
            <div className="eyebrow text-[#F0C32A]">Inside Dung Ho!!</div>
            <SplitText as="h2" className="mt-2 font-serif text-[44px] font-medium leading-[1.0] text-[#F6F0E4] md:text-[60px]">
              Nothing wasted. Everything alive.
            </SplitText>
          </div>
          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-[40px_1fr] md:gap-12">
            <div className="hidden justify-center md:flex">
              <LivingSeedPath orientation="vertical" dark className="h-full min-h-[380px]" />
            </div>
            <div className="space-y-10">
              {sections.map((sec, idx) => (
                <CounterParallaxItem key={sec.heading} offset={16 + idx * 4}>
                  <div className="rounded-[12px] border border-[#F0C32A]/20 bg-[#2E2318] p-7 md:p-10">
                    <div className="font-serif text-[32px] leading-none text-[#F0C32A]">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-2 font-serif text-[34px] font-medium text-[#F6F0E4] md:text-[42px]">
                      {sec.heading}
                    </h3>
                    <p className="mt-3 max-w-[640px] text-[16px] leading-[1.7] text-[#F6F0E4]/85">
                      {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
                    </p>
                  </div>
                </CounterParallaxItem>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 03 · BUNKAR — Woven linen horizontal shuttle showcase + stitched labels
  if (slug === "bunkar") {
    return (
      <section className="khadi-texture relative overflow-hidden bg-[#EDE4D0] py-20 text-[#2A1D10] md:py-28">
        <div className="mx-auto max-w-[1440px] space-y-14 px-5 md:px-10 lg:px-14">
          <ParallaxPlate
            src="/images/store/textiles.jpg"
            alt="Handwoven Bunkar cotton cloth"
            aspectClass="aspect-[21/9]"
            direction="horizontal"
            strength={10}
            scrim="bottom"
          >
            <div className="absolute bottom-6 left-6 text-white md:bottom-8 md:left-8">
              <div className="eyebrow text-[#F0C32A]">From the loom</div>
              <div className="mt-1 font-serif text-[36px] md:text-[48px]">Warp, weft and human rhythm.</div>
            </div>
          </ParallaxPlate>

          <div className="divide-y divide-dashed divide-[#5A2525]/35 border-y border-dashed border-[#5A2525]/35">
            {sections.map((sec, idx) => (
              <div key={sec.heading} className="grid grid-cols-1 gap-4 py-9 md:grid-cols-[120px_1fr_1.4fr] md:items-baseline md:gap-10">
                <span className="eyebrow text-[#5A2525]">Thread {String(idx + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-[32px] font-medium text-[#2F4728] md:text-[38px]">
                  {sec.heading}
                </h3>
                <p className="text-[16px] leading-[1.7] text-[#40342D]">
                  {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 04 · POTTERNAMA — Dark kiln clay arched alcoves + rotating rings
  if (slug === "potternama") {
    const alcovePhotos = [
      "/images/projects/potternama.jpg",
      "/images/store/pottery-lantern.jpg",
      "/images/store/pottery.jpg",
    ];
    return (
      <section className="relative overflow-hidden bg-[#3A2218] py-20 text-[#F6F0E4] md:py-28">
        <AmbientWatermark text="TERRACOTTA" tone="dark" direction="right" className="absolute inset-x-0 bottom-8" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {sections.map((sec, idx) => (
              <CounterParallaxItem key={sec.heading} offset={idx === 1 ? -28 : 22}>
                <div className="overflow-hidden rounded-t-[999px] border border-[#F0C32A]/25 bg-[#2A170F] p-5 pb-8 text-center">
                  <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-t-[999px]">
                    <ParallaxPlate
                      src={alcovePhotos[idx % alcovePhotos.length]}
                      alt={sec.heading}
                      aspectClass="h-full w-full"
                      roundedClass="rounded-none"
                      direction="zoom"
                    />
                  </div>
                  <h3 className="mt-6 font-serif text-[32px] font-medium text-[#F0C32A]">
                    {sec.heading}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#F6F0E4]/85">
                    {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
                  </p>
                </div>
              </CounterParallaxItem>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 05 · STRIJAN — Women-led craft patchwork with animated embroidery-hoop blossom & stitched borders
  if (slug === "strijan") {
    return (
      <section className="relative overflow-hidden bg-[#F6F0E4] py-20 text-[#2A1D10] md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          {/* Compact women-craft emblem header */}
          <div className="mb-10 flex items-center gap-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              className="wheel-spin-slow h-14 w-14 shrink-0 text-[#B56545]"
            >
              <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" />
              <circle cx="40" cy="40" r="29" fill="none" stroke="#5A2525" strokeOpacity="0.4" strokeWidth="1" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <path
                  key={deg}
                  d="M40 31 C45 22, 45 14, 40 9 C35 14, 35 22, 40 31 Z"
                  transform={`rotate(${deg} 40 40)`}
                  fill="none"
                  stroke={deg % 120 === 0 ? "#B56545" : "#D7A62A"}
                  strokeWidth="1.2"
                />
              ))}
              <circle cx="40" cy="40" r="4" fill="#5A2525" />
            </svg>
            <div>
              <div className="eyebrow text-[#B56545]">Hands, thread &amp; sisterhood</div>
              <div className="mt-0.5 font-serif text-[26px] italic leading-tight text-[#2F4728] md:text-[32px]">
                Crafted by women, shaped slowly by hand.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <CounterParallaxItem offset={20} className="md:col-span-7">
              <ParallaxPlate
                src="/images/projects/strijan.jpg"
                alt="Strijan collective makers"
                aspectClass="aspect-[3/2]"
                imgClassName="object-[50%_35%]"
                roundedClass="rounded-[12px] border-[6px] border-[#FBF7EE] shadow-xl"
              />
            </CounterParallaxItem>

            <div className="space-y-5 md:col-span-5 md:pt-4">
              {sections.map((sec, idx) => (
                <div
                  key={sec.heading}
                  className={`rounded-[10px] border border-dashed p-6 transition-transform duration-300 hover:-translate-y-0.5 ${
                    idx % 2 === 0
                      ? "border-[#B56545]/55 bg-[#FBF7EE]"
                      : "border-[#D7A62A]/70 bg-[#EDE4D0]/70"
                  }`}
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-1.5 w-1.5 rounded-full ${
                        idx % 2 === 0 ? "bg-[#B56545]" : "bg-[#5A2525]"
                      }`}
                    />
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A2525]">
                      Stitch {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif text-[28px] font-medium text-[#2F4728]">{sec.heading}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#40342D]">
                    {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 06 · CATTLE PRESERVATION CENTRE — Calm dawn panoramic essay
  return (
    <section className="relative overflow-hidden bg-[#2D2118] py-20 text-[#F6F0E4] md:py-28">
      <div className="mx-auto max-w-[1440px] space-y-16 px-5 md:px-10 lg:px-14">
        <ParallaxPlate
          src="/images/stories/cattle-sunset.jpg"
          alt="Indigenous cow standing against golden sunrise"
          aspectClass="aspect-[21/9]"
          direction="horizontal"
          strength={8}
          scrim="bottom"
        >
          <div className="absolute bottom-6 left-6 flex items-end gap-5 text-white md:bottom-8 md:left-8">
            <div className="hidden w-24 rounded-[10px] bg-[#FBF7EE]/92 p-2 sm:block">
              <SketchIcon kind="cow" className="h-[64px] w-full" />
            </div>
            <div>
              <div className="eyebrow text-[#F0C32A]">Dawn Sanctuary</div>
              <div className="mt-1 font-serif text-[36px] md:text-[50px]">Patience, care and native grace.</div>
            </div>
          </div>
        </ParallaxPlate>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:divide-x md:divide-[#F0C32A]/20">
          {sections.map((sec) => (
            <FadeUp key={sec.heading} className="md:px-8 first:md:pl-0 last:md:pr-0">
              <h3 className="font-serif text-[32px] font-medium text-[#F0C32A]">{sec.heading}</h3>
              <p className="mt-3 text-[16px] leading-[1.7] text-[#F6F0E4]/85">
                {sec.isPlaceholder ? <span className="placeholder-tag">{sec.body}</span> : sec.body}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
