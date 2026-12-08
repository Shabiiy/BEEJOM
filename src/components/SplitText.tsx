"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  as?: "h1" | "h2" | "h3" | "p" | "div";
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Splits lines (or block segments) and reveals them upward through an overflow mask
 * at ~80% viewport entry with editorial easing cubic-bezier(.22,1,.36,1).
 */
export function SplitText({
  as: Tag = "h2",
  children,
  className = "",
  delay = 0,
  immediate = false,
}: SplitTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const targets = ref.current.querySelectorAll<HTMLElement>("[data-split-line]");
    const els = targets.length > 0 ? targets : [ref.current];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        els,
        { y: "105%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: ref.current,
                  start: "top 84%",
                  once: true,
                },
              }),
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, delay, immediate]);

  const rawItems = React.Children.toArray(children);
  const items: React.ReactNode[] = [];
  for (const child of rawItems) {
    const prev = items[items.length - 1];
    if (
      (typeof child === "string" || typeof child === "number") &&
      (typeof prev === "string" || typeof prev === "number")
    ) {
      items[items.length - 1] = `${prev}${child}`;
    } else {
      items.push(child);
    }
  }

  return (
    <div ref={ref} className="overflow-hidden">
      <Tag className={className}>
        {items.map((child, idx) => {
          if (typeof child === "string" || typeof child === "number") {
            return (
              <span key={idx} className="inline-block overflow-hidden align-top">
                <span data-split-line className="inline-block will-change-transform">
                  {child}
                </span>
              </span>
            );
          }
          if (React.isValidElement(child) && child.type === "br") {
            return <br key={idx} />;
          }
          return (
            <span key={idx} className="inline-block overflow-hidden align-top">
              <span data-split-line className="inline-block will-change-transform">
                {child}
              </span>
            </span>
          );
        })}
      </Tag>
    </div>
  );
}

interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function FadeUp({ children, className = "", delay = 0.08, immediate = false }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: ref.current,
                  start: "top 86%",
                  once: true,
                },
              }),
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, delay, immediate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
