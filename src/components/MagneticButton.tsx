"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { trackCtaClick, type BeejomEventType } from "@/lib/analytics";
import { useReducedMotion } from "./SmoothScrollProvider";

type Variant = "forest" | "mustard" | "maroon" | "ivory" | "outline-light";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: Variant;
  event?: BeejomEventType;
  trackLabel?: string;
  className?: string;
  showArrow?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  forest: "bg-[#2F4728] text-white hover:bg-[#24381E]",
  mustard: "bg-[#D7A62A] text-[#2A1D10] hover:bg-[#C6951D]",
  maroon: "bg-[#5A2525] text-white hover:bg-[#461B1B]",
  ivory: "bg-[#F6F0E4] text-[#2F4728] hover:bg-[#EDE4D0]",
  "outline-light": "border border-[#F6F0E4] text-[#F6F0E4] hover:bg-[#F6F0E4]/10",
};

/**
 * Editorial pill CTA with soft fill-slide hover, travelling arrow,
 * analytics click tracking, and subtle magnetic pull on Mustard desktop CTAs.
 */
export function MagneticButton({
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "forest",
  event,
  trackLabel,
  className = "",
  showArrow = true,
  children,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const isMagnetic = variant === "mustard" && !reducedMotion;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMagnetic || !elRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = elRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x: Math.max(-7, Math.min(7, dx)), y: Math.max(-5, Math.min(5, dy)) });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) setOffset({ x: 0, y: 0 });
  };

  const handleTrack = () => {
    if (event) {
      trackCtaClick({
        event,
        label: trackLabel || (typeof children === "string" ? children : "CTA"),
        href,
      });
    }
    onClick?.();
  };

  const baseClass = `group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-[22px] text-[15px] font-semibold transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${VARIANT_CLASSES[variant]} ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"} ${className}`;

  const style: React.CSSProperties = isMagnetic
    ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
    : {};

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0"
      />
      <span className="relative z-[1] flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1"
          >
            →
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={handleTrack}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={baseClass}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={handleTrack}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={baseClass}
    >
      {inner}
    </button>
  );
}
