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
  const heroRef = useRef<HTMLElement>(null);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      mediaRefs.current.forEach((el, idx) => {
        if (!el) return;
        const delta = images.length > 1 ? (idx === 0 ? -18 : 18) : -14;
        gsap.fromTo(
          el,
          { y: -delta * 0.4 },
          {
            y: delta,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reducedMotion, images.length]);

  return (
    <header ref={heroRef} className="relative overflow-x-clip bg-[#F6F0E4] pb-14 pt-24 md:pb-16 md:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Compact restrained editorial masthead row */}
        <div className="mb-7 flex flex-col items-start justify-between gap-5 md:mb-8 md:flex-row md:items-end md:gap-10">
          <div className="max-w-[680px]">
            <FadeUp immediate>
              <div className="eyebrow text-[#B56545]">{eyebrow}</div>
            </FadeUp>
            <SplitText
              as="h1"
              immediate
              className="mt-2 font-serif text-[36px] font-medium leading-[1.04] text-[#2F4728] sm:text-[44px] lg:text-[52px]"
            >
              {headline}
            </SplitText>
          </div>

          <div className="flex flex-col items-start gap-4 md:max-w-[380px] md:items-end md:text-right">
            <FadeUp immediate delay={0.1}>
              <p className="text-[15px] leading-[1.58] text-[#40342D]/85 md:text-[15.5px]">
                {subtitle}
              </p>
            </FadeUp>
            {ctaLabel && ctaHref && (
              <FadeUp immediate delay={0.16}>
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
        </div>

        {/* Full-width oversized diptych / panoramic hero photography */}
        <div
          className={`grid gap-4 md:gap-5 ${
            images.length > 1 ? "grid-cols-1 sm:grid-cols-12" : "grid-cols-1"
          }`}
        >
          {images.map((img, i) => {
            const colSpan =
              images.length > 1
                ? i === 0
                  ? "sm:col-span-7"
                  : "sm:col-span-5"
                : "";
            return (
              <div
                key={`${img.src}-${i}`}
                ref={(el) => {
                  mediaRefs.current[i] = el;
                }}
                className={colSpan}
              >
                <ImageReveal
                  src={img.src}
                  alt={img.alt}
                  aspectClass={
                    images.length > 1
                      ? "aspect-[4/3] sm:aspect-auto sm:h-[48vh] sm:min-h-[340px] sm:max-h-[540px]"
                      : "aspect-[16/9] sm:aspect-auto sm:h-[52vh] sm:min-h-[360px] sm:max-h-[560px]"
                  }
                  tornMask={false}
                  aboveFold
                  parallax={false}
                  className="rounded-[12px] shadow-[0_18px_46px_rgba(42,29,16,0.12)]"
                  sizes={
                    images.length > 1
                      ? i === 0
                        ? "(max-width: 640px) 100vw, 56vw"
                        : "(max-width: 640px) 100vw, 40vw"
                      : "100vw"
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
