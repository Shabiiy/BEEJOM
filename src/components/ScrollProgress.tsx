"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "./SmoothScrollProvider";

/**
 * GPU-composited scroll progress hairline anchored cleanly at the very top of the viewport.
 * Uses pure scaleX transform inside rAF with zero React re-renders or layout thrash.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !barRef.current) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-[#F0C32A] via-[#B56545] to-[#2F4728] will-change-transform"
      />
    </div>
  );
}
