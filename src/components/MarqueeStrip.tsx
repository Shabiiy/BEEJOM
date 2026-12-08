"use client";

import React from "react";
import Link from "next/link";
import { MARQUEE_DISPATCHES } from "@/data/site";

/**
 * Signature Animation #12:
 * Slow continuous marquee loop for stories / farm dispatches strip,
 * paused cleanly on hover or keyboard focus.
 */
export function MarqueeStrip() {
  const doubled = [...MARQUEE_DISPATCHES, ...MARQUEE_DISPATCHES];

  return (
    <div className="pb-12">
      <div
        aria-label="Stories and farm dispatches"
        className="marquee-wrap overflow-hidden border-y border-[#B9AD94]/50 bg-[#EDE4D0]/70 py-3.5"
      >
        <div className="marquee-track flex items-center gap-8 px-4">
          {doubled.map((item, idx) => (
            <Link
              key={`${item.tag}-${idx}`}
              href={item.href}
              className="group inline-flex shrink-0 items-center gap-3 text-[14px] text-[#40342D] transition-colors hover:text-[#2F4728]"
            >
              <span className="rounded-full border border-[#B9AD94] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B56545]">
                {item.tag}
              </span>
              <span className="font-serif text-[20px] leading-none">{item.text}</span>
              <span aria-hidden="true" className="text-[#B56545] opacity-60">
                ·
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
