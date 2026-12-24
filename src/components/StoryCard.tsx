import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { StoryItem } from "@/data/types";

interface StoryCardProps {
  story: StoryItem;
  wide?: boolean;
  tall?: boolean;
}

export function StoryCard({ story, wide = false, tall = false }: StoryCardProps) {
  const aspectClass = wide
    ? "aspect-[16/9]"
    : tall
      ? "aspect-[4/4.6]"
      : "aspect-[16/11]";

  return (
    <Link
      href={`/stories/${story.slug}`}
      className="group flex h-full flex-col transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5"
    >
      <div
        className={`relative w-full overflow-hidden rounded-[8px] bg-[#EDE4D0] shadow-[0_10px_30px_rgba(42,29,16,0.08)] ${aspectClass}`}
      >
        <Image
          src={story.image}
          alt={story.alt}
          fill
          sizes={wide ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C140E]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="absolute left-3.5 top-3.5 rounded-full bg-[#FBF7EE]/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F4728]">
          {story.readTime}
        </div>
      </div>

      <div className="eyebrow mt-4 text-[#B56545]">{story.category}</div>
      <div
        className={`mt-1.5 font-serif font-medium leading-[1.1] text-[#2F4728] ${
          wide ? "text-[32px] md:text-[38px]" : "text-[28px] md:text-[32px]"
        }`}
      >
        {story.isTitlePlaceholder ? (
          <span className="placeholder-tag">{story.title}</span>
        ) : (
          story.title
        )}
      </div>
      <p className="mt-2 line-clamp-2 text-[15px] leading-[1.6] text-[#40342D]/85">
        {story.summary}
      </p>
      <div className="mt-auto pt-3">
        <span className="editorial-link inline-flex min-h-[40px] items-center gap-1.5 text-[15px] font-semibold text-[#5A2525]">
          <span>Read story</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
