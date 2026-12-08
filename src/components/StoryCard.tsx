import React from "react";
import Link from "next/link";
import type { StoryItem } from "@/data/types";
import { ImageReveal } from "./ImageReveal";

interface StoryCardProps {
  story: StoryItem;
  wide?: boolean;
}

export function StoryCard({ story, wide = false }: StoryCardProps) {
  return (
    <Link
      href={`/stories/${story.slug}`}
      className="group block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1"
    >
      <ImageReveal
        src={story.image}
        alt={story.alt}
        aspectClass={wide ? "aspect-[2.1]" : "aspect-[1.5]"}
        tornMask
        parallax={false}
        sizes="(max-width: 768px) 100vw, 31vw"
      />
      <div className="eyebrow mt-3.5 text-[#B56545]">{story.category}</div>
      <div className="mt-1.5 font-serif text-[28px] leading-[1.15] text-[#2F4728] md:text-[30px]">
        {story.isTitlePlaceholder ? (
          <span className="placeholder-tag">{story.title}</span>
        ) : (
          story.title
        )}
      </div>
      <div className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#5A2525]">
        <span>Read story</span>
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
