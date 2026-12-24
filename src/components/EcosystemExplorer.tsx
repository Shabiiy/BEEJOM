"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion, useSmoothScrollTo } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface Realm {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

const REALMS: Realm[] = [
  {
    id: "animals",
    label: "Animals",
    eyebrow: "Cattle Preservation Centre",
    headline: "Indigenous cattle, cared for with patience.",
    description:
      "Native cows, calves and pond birds anchor every rhythm of the sanctuary — from dawn grazing to living soil.",
    href: "/our-work/cattle-preservation-centre",
    cta: "Meet the sanctuary",
    image: "/images/projects/cattle-preservation.jpg",
    alt: "Indigenous cattle standing together at morning mist",
    secondaryImage: "/images/stories/animals.jpg",
    secondaryAlt: "Close-up of a calm white calf",
  },
  {
    id: "forest",
    label: "Food Forest",
    eyebrow: "Shreevanam",
    headline: "A living canopy built over seasons.",
    description:
      "Fruit trees, shade trails, nesting birds and quiet forest corners shaped by patient regenerative design.",
    href: "/our-work/shreevanam",
    cta: "Enter Shreevanam",
    image: "/images/projects/shreevanam.jpg",
    alt: "Aerial view of Shreevanam green food forest fields",
    secondaryImage: "/images/stays/shreevanam.jpg",
    secondaryAlt: "Misty trail beneath Shreevanam canopy",
  },
  {
    id: "soil",
    label: "Soil & Dung Ho!!",
    eyebrow: "Circular Farming",
    headline: "Nothing wasted. Everything returns to earth.",
    description:
      "Cow dung transformed into rich compost, biodegradable nursery pots and earth-friendly everyday goods.",
    href: "/our-work/dung-ho",
    cta: "Trace the cycle",
    image: "/images/projects/dung-ho.jpg",
    alt: "Artisan hands holding Dung Ho cow-dung pots and incense box",
    secondaryImage: "/images/stories/dungho-soil.jpg",
    secondaryAlt: "Working rich dark compost in the field",
  },
  {
    id: "craft",
    label: "Craft",
    eyebrow: "Bunkar · Potternama · Strijan",
    headline: "Looms, clay wheels and women-led making.",
    description:
      "Slow, tactile work shaped by rural weavers, potters and the women artisans of Strijan.",
    href: "/our-work/bunkar",
    cta: "Explore the crafts",
    image: "/images/projects/potternama.jpg",
    alt: "Potter shaping clay vessels on the wheel",
    secondaryImage: "/images/projects/bunkar.jpg",
    secondaryAlt: "Master weaver at the wooden Bunkar handloom",
  },
  {
    id: "food",
    label: "Food",
    eyebrow: "Farm to Table",
    headline: "Harvested at sunrise. Shared around the table.",
    description:
      "Seasonal produce, banana-leaf meals and small-batch pantry staples grown right outside the kitchen door.",
    href: "/stay#experiences",
    cta: "Taste Beejom",
    image: "/images/experiences/farm-to-table.jpg",
    alt: "Guests sharing a traditional banana-leaf farm meal",
    secondaryImage: "/images/store/farm-pantry.jpg",
    secondaryAlt: "Wholesome seasonal millet breakfast plate",
  },
  {
    id: "stay",
    label: "Stay",
    eyebrow: "Gram Sanctuary & Shreevanam",
    headline: "Wake up inside the ecosystem.",
    description:
      "Open-air brick courtyards, morning birdsong, walks through the fields and room to truly slow down.",
    href: "/stay",
    cta: "Explore stays",
    image: "/images/stays/gram-sanctuary.jpg",
    alt: "Beejom Gram Sanctuary red-brick homestead at golden hour",
    secondaryImage: "/images/experiences/workshops.jpg",
    secondaryAlt: "Courtyard community circle inside the brick sanctuary",
  },
];

/**
 * Scroll-Expanding 6-Realm Film Theater:
 * Desktop (>= 1024px): pins smoothly while the photo expands out from an inset rounded frame
 * into a full-stage cinema canvas, sweeping across all 6 realms with text rising over the scrim.
 * Clicking any realm pill also switches immediately.
 */
export function EcosystemExplorer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const smoothScrollTo = useSmoothScrollTo();

  const handleSelectRealm = (idx: number) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (st && typeof window !== "undefined" && window.innerWidth >= 1024) {
      const targetProgress = 0.2 + ((idx + 0.35) / REALMS.length) * 0.8;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      smoothScrollTo(targetY);
    }
  };

  const active = REALMS[activeIndex] || REALMS[0];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=210%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            // Sweep through realms 0..5 after initial expand (0..0.2)
            const norm = Math.max(0, Math.min(1, (self.progress - 0.2) / 0.8));
            const next = Math.min(REALMS.length - 1, Math.floor(norm * REALMS.length));
            setActiveIndex((prev) => (prev === next ? prev : next));
          },
        },
      });

      stRef.current = tl.scrollTrigger || null;

      // Phase 1: Stage expands dramatically from rounded inset card -> full wide canvas (0 -> 0.18)
      tl.fromTo(
        stageRef.current,
        { clipPath: "inset(9% 14% 9% 14% round 28px)", scale: 0.96 },
        {
          clipPath: "inset(0% 0% 0% 0% round 14px)",
          scale: 1,
          ease: "power2.out",
          duration: 0.18,
        },
        0
      );

      // Text glides up strictly once the frame has fully expanded — zero edge clipping
      if (overlayRef.current) {
        tl.fromTo(
          overlayRef.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, ease: "power2.out", duration: 0.12 },
          0.16
        );
      }

      if (peekRef.current) {
        tl.fromTo(
          peekRef.current,
          { opacity: 0, y: 36, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 0.14 },
          0.17
        );
      }

      // Phase 2: gentle slow hold/drift across the 6 realms
      tl.to(stageRef.current, { scale: 1.015, ease: "none", duration: 0.7 }, 0.3);
    });

    return () => {
      stRef.current = null;
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={sectionRef}
      className="relative bg-[#EDE4D0] py-16 lg:flex lg:h-screen lg:min-h-[680px] lg:flex-col lg:justify-center lg:pb-8 lg:pt-24"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 md:px-10 lg:px-14">
        {/* Compact top header & realm switcher */}
        <div className="mb-5 flex flex-col items-start justify-between gap-4 lg:mb-6 lg:flex-row lg:items-end">
          <div>
            <div className="eyebrow text-[#B56545]">The living ecosystem</div>
            <h2 className="mt-1.5 font-serif text-[38px] font-medium leading-[0.98] text-[#2F4728] md:text-[50px] lg:text-[54px]">
              Six worlds, <i className="text-[#5A2525]">one breathing land.</i>
            </h2>
          </div>

          <div className="flex w-full flex-col items-start gap-2.5 lg:w-auto lg:items-end">
            <div
              role="tablist"
              aria-label="Explore Beejom ecosystem realms"
              className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap lg:flex-nowrap"
            >
              {REALMS.map((realm, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={realm.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleSelectRealm(idx)}
                    className={`relative min-h-[40px] whitespace-nowrap rounded-full border px-2 text-[11.5px] font-medium transition-colors duration-300 sm:px-3.5 sm:text-[13px] ${
                      isSelected
                        ? "border-[#2F4728] text-[#F6F0E4]"
                        : "border-[#B9AD94] bg-[#FBF7EE]/80 text-[#40342D] hover:border-[#2F4728] hover:bg-[#FBF7EE]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="eco-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-[#2F4728] shadow-md"
                      />
                    )}
                    <span className="relative z-10">{realm.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live scroll progress hairline across the 6 realms */}
            <div className="hidden w-full items-center gap-3 lg:flex">
              <span className="font-serif text-[18px] leading-none text-[#2F4728] tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#2A1D10]/15">
                <div
                  ref={barRef}
                  style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
                  className="h-full w-full bg-[#2F4728] will-change-transform"
                />
              </div>
              <span className="text-[12px] text-[#40342D]/65 tabular-nums">06</span>
            </div>
          </div>
        </div>

        {/* Full-Width Expanding Cinematic Photo Stage with Text Overlaid Directly On Top */}
        <div
          ref={stageRef}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] bg-[#1D2B18] shadow-[0_14px_34px_rgba(42,29,16,0.14)] sm:aspect-[16/9] lg:aspect-auto lg:h-[62vh] lg:min-h-[420px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0.25, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={active.image}
                alt={active.alt}
                fill
                sizes="(max-width: 1440px) 100vw, 1340px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Rich editorial dark scrim so overlaid text stays razor-sharp on every realm */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#130E0A]/92 via-[#130E0A]/38 to-[#130E0A]/12"
          />

          {/* Floating top-right secondary peek frame */}
          <div
            ref={peekRef}
            className="pointer-events-none absolute right-6 top-6 z-20 hidden w-[210px] overflow-hidden rounded-[10px] border-2 border-[#FBF7EE]/90 shadow-[0_12px_28px_rgba(0,0,0,0.28)] lg:block xl:w-[240px]"
          >
            <div className="relative aspect-[1.45] w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.id}-sub`}
                  initial={reducedMotion ? false : { opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.secondaryImage}
                    alt={active.secondaryAlt}
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Overlaid editorial copy gliding up over the expanded photo */}
          <div
            ref={overlayRef}
            className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-start justify-between gap-5 p-6 text-white sm:p-9 md:flex-row md:items-end lg:p-11"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${active.id}-copy`}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[660px]"
              >
                <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F0C32A]">
                  <span className="shrink-0 whitespace-nowrap">{String(activeIndex + 1).padStart(2, "0")} / 06</span>
                  <span className="h-[1px] w-6 bg-[#F0C32A]/60" />
                  <span>{active.eyebrow}</span>
                </div>
                <h3 className="mt-2 font-serif text-[34px] font-medium leading-[1.0] text-white sm:text-[46px] lg:text-[54px]">
                  {active.headline}
                </h3>
                <p className="mt-2.5 max-w-[520px] text-[15px] leading-[1.55] text-white/88 sm:text-[16px]">
                  {active.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <Link
              href={active.href}
              className="group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full bg-[#F0C32A] px-6 text-[14px] font-semibold text-[#2A1D10] shadow-lg transition-all duration-300 hover:bg-[#E5B21F]"
            >
              <span>{active.cta}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
