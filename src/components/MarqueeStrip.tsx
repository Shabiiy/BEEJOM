"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MARQUEE_DISPATCHES } from "@/data/site";

const GALLERY_STRIP = [
  { img: "/images/stays/gram-sanctuary.jpg", alt: "Gram Sanctuary homestead", href: "/stay#gram-sanctuary" },
  { img: "/images/projects/potternama.jpg", alt: "Potternama pottery wheel", href: "/our-work/potternama" },
  { img: "/images/stories/animals.jpg", alt: "Indigenous white calf", href: "/our-work/cattle-preservation-centre" },
  { img: "/images/projects/bunkar.jpg", alt: "Bunkar handloom weaver", href: "/our-work/bunkar" },
  { img: "/images/experiences/farm-to-table.jpg", alt: "Banana-leaf farm meal", href: "/stay#experiences" },
  { img: "/images/projects/strijan.jpg", alt: "Strijan women makers", href: "/our-work/strijan" },
  { img: "/images/projects/dung-ho.jpg", alt: "Dung Ho handmade pots", href: "/our-work/dung-ho" },
  { img: "/images/stories/seasons.jpg", alt: "Sunset maize fields", href: "/stories" },
];

interface MarqueeStripProps {
  showPhotoReel?: boolean;
}

/**
 * Dual-direction editorial marquee: text dispatches scroll left,
 * optional visual gallery reel scrolls gently right. Pauses cleanly on hover/focus.
 */
export function MarqueeStrip({ showPhotoReel = false }: MarqueeStripProps) {
  const doubledText = [...MARQUEE_DISPATCHES, ...MARQUEE_DISPATCHES];
  const doubledPhotos = [...GALLERY_STRIP, ...GALLERY_STRIP];

  return (
    <div className="space-y-4 pb-12">
      <div
        aria-label="Stories and farm dispatches"
        className="marquee-wrap overflow-hidden border-y border-[#B9AD94]/35 py-3.5"
      >
        <div className="marquee-track flex items-center gap-10 px-4">
          {doubledText.map((item, idx) => (
            <Link
              key={`${item.tag}-${idx}`}
              href={item.href}
              className="group inline-flex shrink-0 items-center gap-3 text-[14px] text-[#40342D]/85 transition-colors hover:text-[#2F4728]"
            >
              <span className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#B56545]">
                {item.tag}
              </span>
              <span className="font-serif text-[20px] italic leading-none text-[#2F4728]">
                {item.text}
              </span>
              <span
                aria-hidden="true"
                className="ml-2 inline-block h-[3px] w-[3px] rounded-full bg-[#B9AD94]"
              />
            </Link>
          ))}
        </div>
      </div>

      {showPhotoReel && (
        <div
          aria-label="Visual moments across Beejom"
          className="marquee-wrap overflow-hidden py-3"
        >
          <div className="marquee-track-reverse flex items-center gap-5 px-4">
            {doubledPhotos.map((item, idx) => (
              <Link
                key={`${item.img}-${idx}`}
                href={item.href}
                className="group relative block h-[126px] w-[198px] shrink-0 overflow-hidden rounded-[4px] sm:h-[150px] sm:w-[240px]"
              >
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes="240px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.08]"
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
