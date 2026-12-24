"use client";

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  prefersReducedMotion: boolean;
  scrollTo: (targetY: number) => void;
}

const MotionContext = createContext<MotionContextValue>({
  prefersReducedMotion: false,
  scrollTo: (targetY) => {
    if (typeof window !== "undefined") window.scrollTo({ top: targetY, behavior: "smooth" });
  },
});

export function useReducedMotion() {
  return useContext(MotionContext).prefersReducedMotion;
}

export function useSmoothScrollTo() {
  return useContext(MotionContext).scrollTo;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    // Crisp lerp smoothing (no floaty duration tail) so wheel/trackpad feels immediate and silky.
    // All ScrollTriggers use scrub: true so there is zero double-smoothing lag.
    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.25,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback((targetY: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 0.85 });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  return (
    <MotionContext.Provider value={{ prefersReducedMotion, scrollTo }}>
      {children}
    </MotionContext.Provider>
  );
}
