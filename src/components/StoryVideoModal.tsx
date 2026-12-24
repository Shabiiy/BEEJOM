"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { trackCtaClick } from "@/lib/analytics";
import { useReducedMotion } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface StoryVideoFeatureProps {
  variant?: "split" | "banner";
}

export function StoryVideoFeature({ variant = "split" }: StoryVideoFeatureProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const portalRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (variant !== "banner" || reducedMotion || !portalRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portalRef.current,
        { clipPath: "inset(6% 7% 6% 7% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: portalRef.current,
            start: "top 88%",
            end: "center 50%",
            scrub: true,
          },
        }
      );
    }, portalRef);

    return () => ctx.revert();
  }, [variant, reducedMotion]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleOpen = () => {
    trackCtaClick({ event: "Visit", label: "Watch Our Story Modal" });
    setOpen(true);
  };

  const modalNode = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Our story film"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2A1D10]/75 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[8px] bg-[#F6F0E4] p-6 text-[#40342D] shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="font-serif text-[28px] font-medium text-[#2F4728]">
                A land that brings people together.
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close story modal"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#B9AD94] text-[#2F4728]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-[6px] bg-[#2F4728]">
              <video
                src="/videos/beejom-drone-loop.mp4"
                poster="/images/hero-farm.jpg"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Aerial film of the Beejom farm sanctuary"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[14px] text-[#40342D]/80">
                Explore the origin and faces behind Beejom.
              </span>
              <div className="flex gap-3">
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#2F4728] px-5 text-[14px] font-semibold text-[#2F4728]"
                >
                  Read About Us
                </Link>
                <Link
                  href="/visit"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#D7A62A] px-5 text-[14px] font-semibold text-[#2A1D10]"
                >
                  Plan a Visit →
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (variant === "banner") {
    return (
      <>
        <div className="relative overflow-hidden bg-[#1D2B18] text-[#F6F0E4]">
          <div ref={portalRef}>
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Play Beejom aerial story film"
              className="group relative block h-[76vh] min-h-[500px] max-h-[820px] w-full overflow-hidden text-left"
            >
              <Image
                src="/images/stays/gram-sanctuary-birds.jpg"
                alt="Aerial view of birds flying over the Beejom brick homestead at dawn"
                fill
                sizes="100vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A130C]/85 via-[#1A130C]/32 to-[#1A130C]/20"
              />
              <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col items-start justify-end px-5 pb-14 md:flex-row md:items-end md:justify-between md:px-10 md:pb-16 lg:px-14">
                <div className="max-w-[680px]">
                  <div className="eyebrow text-[#F0C32A]">Our story · Short film</div>
                  <h2 className="mt-3 font-serif text-[46px] font-medium leading-[0.98] text-white sm:text-[64px] lg:text-[78px]">
                    A land that brings people <i className="text-[#F0C32A]">together.</i>
                  </h2>
                  <p className="mt-3 max-w-[440px] text-[16px] leading-[1.55] text-white/90">
                    Watch a quiet aerial glide over Beejom.
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4 md:mt-0">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white/90">
                    Play film
                  </span>
                  <span className="relative flex h-[88px] w-[88px] items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="pulse-halo absolute inset-0 rounded-full border border-[#F0C32A]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="relative flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#F0C32A] text-[#2A1D10] shadow-[0_12px_36px_rgba(0,0,0,0.3)] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                    >
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>

        {mounted ? createPortal(modalNode, document.body) : null}
      </>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[380px_1fr] md:gap-14">
        <div>
          <div className="eyebrow text-[#B56545]">Our story</div>
          <h2 className="mt-3.5 font-serif text-[44px] font-medium leading-[1.02] text-[#2F4728] md:text-[60px]">
            A land that brings people <i className="text-[#5A2525]">together.</i>
          </h2>
          <p className="mb-6 mt-3.5 text-[16px] leading-[1.6] text-[#40342D]">
            A story of land, animals, people and a shared way of living.
          </p>
          <MagneticButton
            onClick={handleOpen}
            variant="forest"
            event="Visit"
            trackLabel="Home Watch Our Story"
          >
            Watch our story
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open Beejom story film preview"
          className="group relative block w-full overflow-hidden rounded-[6px] text-left"
        >
          <div className="relative aspect-[1338/434] w-full overflow-hidden rounded-[6px]">
            <Image
              src="/images/our-story-illustration.jpg"
              alt="Illustrated farmer, child and cows walking through a village"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2F4728] text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
        </button>
      </div>

      {mounted ? createPortal(modalNode, document.body) : null}
    </>
  );
}
