"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_LINKS, SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/ourWork";
import { BeejomLogo } from "./BeejomLogo";
import { MagneticButton } from "./MagneticButton";
import { useReducedMotion } from "./SmoothScrollProvider";

export function Footer() {
  const pathname = usePathname();
  const hasYellowCtaAbove =
    ["/", "/our-work", "/stay", "/store", "/stories", "/about"].includes(pathname) ||
    pathname.startsWith("/our-work/");
  const footerRef = useRef<HTMLElement>(null);
  const vineRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const path = vineRef.current;
    const footer = footerRef.current;
    if (!path || !footer || reducedMotion) return;

    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    path.style.transition = "none";

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          requestAnimationFrame(() => {
            path.style.transition = "stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)";
            path.style.strokeDashoffset = "0";
          });
          observer.disconnect();
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, [reducedMotion, pathname]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip bg-gradient-to-b from-[#F0C32A] via-[#ECC028] to-[#E5B622] text-[#2A1D10]"
    >
      {/* Sweeping organic curved top edge only on pages without a yellow CTA band above */}
      {!hasYellowCtaAbove && (
        <svg
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[36px] left-0 z-10 block h-[38px] w-full md:-top-[40px] md:h-[42px]"
        >
          <path fill="#F0C32A" d="M0,34 Q720,-4 1440,30 L1440,42 L0,42 Z" />
        </svg>
      )}

      {/* Subtle ambient botanical line art */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          width="150"
          height="150"
          viewBox="0 0 180 180"
          fill="none"
          className="ambient-drift-a absolute -right-10 bottom-0 opacity-[0.09]"
        >
          <path
            d="M36 144C52 84 96 42 150 32C136 92 92 132 36 144Z"
            stroke="#2F4728"
            strokeWidth="1.6"
          />
          <path d="M36 144C72 104 110 68 150 32" stroke="#2F4728" strokeWidth="1.2" />
        </svg>
      </div>

      <div
        className={`relative z-[1] mx-auto max-w-[1440px] px-5 pb-4 md:px-10 md:pb-5 lg:px-14 ${
          hasYellowCtaAbove ? "pt-1" : "pt-7 md:pt-8"
        }`}
      >
        {/* Compact manifesto row only on pages without a yellow CTA band directly above */}
        {!hasYellowCtaAbove && (
          <div className="flex flex-col items-start justify-between gap-4 pb-5 md:flex-row md:items-center md:pb-6">
            <div>
              <div className="eyebrow text-[#5A2525]">Beejom · Living Ecosystem</div>
              <h2 className="mt-1 font-serif text-[28px] font-medium leading-[1.05] text-[#2A1D10] md:text-[36px]">
                Rooted in care. <i className="text-[#2F4728]">Grown by nature.</i>
              </h2>
            </div>

            <MagneticButton
              href="/visit"
              variant="forest"
              event="Visit"
              trackLabel="Footer Plan a Visit"
              className="shrink-0 px-5 py-2.5 text-[14px]"
            >
              Plan your visit
            </MagneticButton>
          </div>
        )}

        {/* Animated drawing stem divider */}
        <svg
          viewBox="0 0 1440 16"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="mb-5 block h-3 w-full"
        >
          <path
            ref={vineRef}
            d="M0 8 C220 2, 420 14, 660 8 C900 2, 1140 14, 1440 7"
            stroke="#2A1D10"
            strokeOpacity="0.22"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Compact Horizontal Footer Row — always visible (never gated on opacity: 0) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_1.15fr_1.15fr] lg:items-start lg:gap-8">
          {/* Brand Logo — borderless directly on yellow */}
          <div className="flex flex-col items-start gap-2">
            <Link
              href="/"
              aria-label="Beejom home"
              className="inline-flex items-center transition-transform duration-300 hover:-translate-y-0.5"
            >
              <BeejomLogo variant="dark" className="h-[44px] w-auto md:h-[50px]" />
            </Link>
            <p className="max-w-[240px] text-[13px] leading-[1.45] text-[#2A1D10]/85">
              People, animals, soil, craft and community on one living farm.
            </p>
          </div>

          {/* Explore — 2-column compact mini-grid */}
          <div>
            <div className="eyebrow mb-2 text-[#5A2525]">Explore</div>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="editorial-link inline-flex min-h-[26px] w-fit items-center text-[13.5px] font-medium text-[#2A1D10] transition-colors hover:text-[#2F4728]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Six Worlds — 2-column compact mini-grid */}
          <div>
            <div className="eyebrow mb-2 text-[#5A2525]">Our Work</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              {PROJECTS.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/our-work/${proj.slug}`}
                  className="editorial-link inline-flex min-h-[26px] w-fit items-center text-[13.5px] font-medium leading-tight text-[#2A1D10] transition-colors hover:text-[#2F4728]"
                >
                  {proj.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact — tight rows + slim CTA */}
          <div className="flex flex-col gap-1.5">
            <div className="eyebrow mb-0.5 text-[#5A2525]">Come Say Hello</div>
            <div className="flex flex-col gap-0.5 text-[12.5px] leading-snug text-[#2A1D10]/90">
              <div>
                <span className="font-semibold">WhatsApp: </span>
                <span className="font-medium text-[#2A1D10] underline decoration-[#2A1D10]/30 underline-offset-2">
                  {SITE_CONFIG.contact.whatsapp}
                </span>
              </div>
              <div>
                <span className="font-semibold">Phone: </span>
                <span className="font-medium text-[#2A1D10] underline decoration-[#2A1D10]/30 underline-offset-2">
                  {SITE_CONFIG.contact.phone}
                </span>
              </div>
              <div>
                <span className="font-semibold">Email: </span>
                <span className="font-medium text-[#2A1D10] underline decoration-[#2A1D10]/30 underline-offset-2">
                  {SITE_CONFIG.contact.email}
                </span>
              </div>
            </div>
            <Link
              href="/visit#enquire"
              className="mt-1.5 inline-flex min-h-[34px] w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-[#2A1D10]/35 px-3.5 text-[12.5px] font-semibold text-[#2A1D10] transition-colors hover:bg-[#2A1D10] hover:text-[#F6F0E4]"
            >
              <span>Send an enquiry</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Bottom Baseline */}
        <div className="mt-5 flex flex-col items-start justify-between gap-1.5 border-t border-[#2A1D10]/16 pt-3 text-[12px] text-[#2A1D10]/80 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.brand}. All rights reserved.</span>
          <span className="font-serif text-[15px] italic text-[#2A1D10]">
            {SITE_CONFIG.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
