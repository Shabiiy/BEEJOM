"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export type RevealStyle = "shutter" | "iris" | "rise" | "none";

interface ParallaxImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  sizes?: string;
  reveal?: RevealStyle;
  parallaxStrength?: number;
  roundedClass?: string;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}

/**
 * Large-scale editorial photograph with GPU scrubbed inner parallax,
 * subtle zoom-settle (1.09 -> 1), and non-repetitive reveal modes.
 */
export function ParallaxImage({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, 75vw",
  reveal = "shutter",
  parallaxStrength = 6,
  roundedClass = "rounded-[6px]",
  className = "",
  imgClassName = "",
  children,
}: ParallaxImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !mediaRef.current) return;

    const ctx = gsap.context(() => {
      if (reveal === "shutter") {
        gsap.fromTo(
          wrapRef.current,
          { clipPath: "inset(0% 10% 0% 0%)", opacity: 0.7 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: { trigger: wrapRef.current, start: "top 86%", once: true },
          }
        );
      } else if (reveal === "iris") {
        gsap.fromTo(
          wrapRef.current,
          { clipPath: "circle(18% at 50% 50%)", opacity: 0.75 },
          {
            clipPath: "circle(80% at 50% 50%)",
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: { trigger: wrapRef.current, start: "top 86%", once: true },
          }
        );
      } else if (reveal === "rise") {
        gsap.fromTo(
          wrapRef.current,
          { y: 36, opacity: 0.3 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: wrapRef.current, start: "top 88%", once: true },
          }
        );
      }

      if (parallaxStrength > 0) {
        gsap.fromTo(
          mediaRef.current,
          { yPercent: -parallaxStrength, scale: 1.12 },
          {
            yPercent: parallaxStrength,
            scale: 1.06,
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
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion, reveal, parallaxStrength]);

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden ${roundedClass} ${aspectClass} ${className}`}
    >
      <div ref={mediaRef} className="relative h-full w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          decoding="async"
          className={`object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] ${imgClassName}`}
        />
      </div>
      {children}
    </div>
  );
}
