"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  src: string;
  alt: string;
  aspectClass?: string;
  sizes?: string;
  tornMask?: boolean;
  priority?: boolean;
  aboveFold?: boolean;
  parallax?: boolean;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}

/**
 * Unveil image with clip-path wipe, subtle 1.08 -> 1 scale settle,
 * and optional scrubbed inner parallax. Reserves layout via aspect ratio to prevent CLS.
 */
export function ImageReveal({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, 50vw",
  tornMask = false,
  priority = false,
  aboveFold = false,
  parallax = true,
  className = "",
  imgClassName = "",
  children,
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || priority || aboveFold || !wrapRef.current || !mediaRef.current) return;

    const ctx = gsap.context(() => {
      if (tornMask) {
        gsap.fromTo(
          mediaRef.current,
          { scale: 1.08, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          wrapRef.current,
          { clipPath: "inset(8% 0% 10% 0% round 6px)", opacity: 0.35 },
          {
            clipPath: "inset(0% 0% 0% 0% round 6px)",
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          mediaRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (parallax) {
        gsap.fromTo(
          mediaRef.current,
          { yPercent: -3 },
          {
            yPercent: 3,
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
  }, [reducedMotion, priority, aboveFold, tornMask, parallax]);

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden ${tornMask ? "torn-photo-mask" : "rounded-[6px]"} ${aspectClass} ${className}`}
    >
      <div ref={mediaRef} className="relative h-full w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          decoding="async"
          className={`object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04] ${imgClassName}`}
        />
      </div>
      {children}
    </div>
  );
}
