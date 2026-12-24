"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxPlateProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  sizes?: string;
  direction?: "vertical" | "horizontal" | "zoom";
  strength?: number;
  imgClassName?: string;
  roundedClass?: string;
  scrim?: "none" | "bottom" | "full" | "vignette";
  priority?: boolean;
  children?: React.ReactNode;
}

/**
 * Large living visual plate with continuous scrubbed parallax + scale settle.
 * Never sits static once scrolled into view; GPU-only (transform / scale).
 */
export function ParallaxPlate({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[16/9]",
  sizes = "100vw",
  direction = "vertical",
  strength = 8,
  imgClassName = "",
  roundedClass = "rounded-[12px]",
  scrim = "none",
  priority = false,
  children,
}: ParallaxPlateProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapRef.current || !mediaRef.current) return;

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars =
        direction === "horizontal"
          ? { xPercent: -strength * 0.6, scale: 1.14 }
          : direction === "zoom"
            ? { scale: 1.18, yPercent: -2 }
            : { yPercent: -strength, scale: 1.14 };

      const toVars: gsap.TweenVars =
        direction === "horizontal"
          ? { xPercent: strength * 0.6, scale: 1.06 }
          : direction === "zoom"
            ? { scale: 1.01, yPercent: 2 }
            : { yPercent: strength, scale: 1.06 };

      gsap.fromTo(mediaRef.current, fromVars, {
        ...toVars,
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion, direction, strength]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${roundedClass} ${aspectClass} ${className}`}>
      <div
        ref={mediaRef}
        className="absolute -inset-[8%]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover ${imgClassName}`}
        />
      </div>

      {scrim === "bottom" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18120B]/88 via-[#18120B]/28 to-transparent"
        />
      )}
      {scrim === "full" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#18120B]/48"
        />
      )}
      {scrim === "vignette" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(20,14,10,0.62)_100%)]"
        />
      )}

      {children}
    </div>
  );
}
