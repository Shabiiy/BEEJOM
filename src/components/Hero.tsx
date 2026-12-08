"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/data/site";
import { MagneticButton } from "./MagneticButton";
import { ImageReveal } from "./ImageReveal";
import { SplitText, FadeUp } from "./SplitText";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature Animation #1:
 * Home hero starts on Warm Ivory with the farm photo as a small rounded card
 * and "Scroll to enter Beejom ↓". As user scrolls on desktop, section pins,
 * photo expands from inset card to full-bleed, nav switches forest -> white,
 * hint fades out, and headline rises in. Clean non-pinned fallback for
 * reduced motion and mobile screens (< 768px).
 */
export function HomeHero() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !triggerRef.current || !pinRef.current) {
      window.dispatchEvent(new CustomEvent("beejom:hero-progress", { detail: { progress: 1 } }));
      return;
    }

    const applyHeroClip = (p: number) => {
      if (!photoWrapRef.current) return;
      const top = (14 * (1 - p)).toFixed(2);
      const lr = (22 * (1 - p)).toFixed(2);
      const bottom = (16 * (1 - p)).toFixed(2);
      const radius = (28 * (1 - p)).toFixed(1);
      photoWrapRef.current.style.clipPath = `inset(${top}% ${lr}% ${bottom}% ${lr}% round ${radius}px)`;
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const clipState = { p: 0 };
      applyHeroClip(0);
      gsap.set(textRef.current, { opacity: 0, y: 42 });
      gsap.set(hintRef.current, { opacity: 1, y: 0 });
      window.dispatchEvent(new CustomEvent("beejom:hero-progress", { detail: { progress: 0 } }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=740",
          pin: pinRef.current,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            window.dispatchEvent(
              new CustomEvent("beejom:hero-progress", { detail: { progress: self.progress } })
            );
          },
        },
      });

      tl.to(
        clipState,
        {
          p: 1,
          duration: 0.72,
          ease: "power2.inOut",
          onUpdate: () => applyHeroClip(clipState.p),
        },
        0
      )
        .to(
          hintRef.current,
          {
            opacity: 0,
            y: -14,
            duration: 0.25,
            ease: "power2.out",
          },
          0
        )
        .to(
          textRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
          },
          0.42
        );

      return () => {
        photoWrapRef.current?.style.removeProperty("clip-path");
      };
    });

    mm.add("(max-width: 767px)", () => {
      // Non-pinned mobile fallback: full-bleed photo, headline immediately readable
      applyHeroClip(1);
      gsap.set(textRef.current, { opacity: 1, y: 0 });
      if (hintRef.current) gsap.set(hintRef.current, { opacity: 0 });
      window.dispatchEvent(new CustomEvent("beejom:hero-progress", { detail: { progress: 1 } }));
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <header ref={triggerRef} className="relative bg-[#F6F0E4]">
      <div
        ref={pinRef}
        className="relative h-[86vh] min-h-[580px] max-h-[820px] w-full overflow-hidden md:h-screen md:max-h-[880px]"
      >
        <div
          ref={photoWrapRef}
          className="home-hero-inset absolute inset-0 bg-[#2F4728]"
        >
          <Image
            src="/images/hero-farm.jpg"
            alt="Beejom farm aerial view at sunset with brick homestead, grazing cattle and green fields"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1E1610]/50 via-[#1E1610]/10 via-40% to-[#1E1610]/55"
          />
        </div>

        {/* Scroll hint on initial ivory frame (desktop only) */}
        <div
          ref={hintRef}
          className="pointer-events-none absolute inset-x-0 bottom-9 hidden text-center font-serif text-[22px] text-[#2F4728] md:block"
        >
          Scroll to enter Beejom ↓
        </div>

        {/* Hero text rising in as gate opens */}
        <div
          ref={textRef}
          className="absolute inset-x-0 bottom-14 mx-auto max-w-[1440px] px-5 text-white md:bottom-24 md:px-10 lg:bottom-28 lg:px-14"
        >
          <div className="max-w-[740px]">
            <div className="eyebrow mb-4 text-[#EBC66A]">{SITE_CONFIG.heroEyebrow}</div>
            <h1 className="font-serif text-[52px] font-medium leading-[0.98] sm:text-[68px] lg:text-[92px]">
              {SITE_CONFIG.heroHeadlineLine1}
              <br />
              <i>{SITE_CONFIG.heroHeadlineLine2}</i>
            </h1>
            <p className="mb-7 mt-5 text-[18px] text-white/95 md:text-[19px]">
              {SITE_CONFIG.heroSubtitle}
            </p>
            <MagneticButton
              href="#land-life"
              variant="mustard"
              event="Visit"
              trackLabel="Home Hero Explore Beejom"
            >
              {SITE_CONFIG.heroCta}
            </MagneticButton>
          </div>
        </div>
      </div>
    </header>
  );
}

interface PageHeroProps {
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
  images: { src: string; alt: string; aspectClass?: string }[];
}

export function PageHero({
  eyebrow,
  headline,
  subtitle,
  ctaLabel,
  ctaHref,
  images,
}: PageHeroProps) {
  return (
    <header className="relative bg-[#F6F0E4] pb-20 pt-24 md:pb-24 md:pt-28">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pt-6 md:grid-cols-[1fr_1.08fr] md:gap-14 md:px-10 lg:px-14">
        <div>
          <FadeUp immediate>
            <div className="eyebrow text-[#B56545]">{eyebrow}</div>
          </FadeUp>
          <SplitText
            as="h1"
            immediate
            className="mt-3.5 font-serif text-[52px] font-medium leading-[0.98] text-[#2F4728] sm:text-[66px] lg:text-[84px]"
          >
            {headline}
          </SplitText>
          <FadeUp immediate delay={0.14}>
            <p className="mt-4 max-w-[480px] text-[18px] leading-[1.6] text-[#40342D] md:text-[19px]">
              {subtitle}
            </p>
          </FadeUp>
          {ctaLabel && ctaHref && (
            <FadeUp immediate delay={0.22} className="mt-6">
              <MagneticButton
                href={ctaHref}
                variant="mustard"
                event="Enquire"
                trackLabel={`Hero CTA ${ctaLabel}`}
              >
                {ctaLabel}
              </MagneticButton>
            </FadeUp>
          )}
        </div>

        <div className={`grid gap-5 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
          {images.map((img, i) => (
            <ImageReveal
              key={`${img.src}-${i}`}
              src={img.src}
              alt={img.alt}
              aspectClass={img.aspectClass || "aspect-[1/1.02]"}
              tornMask
              aboveFold
              parallax={false}
              sizes="(max-width: 768px) 46vw, 25vw"
            />
          ))}
        </div>
      </div>
    </header>
  );
}
