"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { STORY_CATEGORIES, STORIES } from "@/data/stories";
import { TornSection } from "./TornSection";
import { SplitText, FadeUp } from "./SplitText";
import { MagneticButton } from "./MagneticButton";
import { StoryCard } from "./StoryCard";
import { HorizontalGallery, type GallerySlide } from "./HorizontalGallery";
import { CounterParallaxItem } from "./CounterParallaxColumns";
import { MarqueeStrip } from "./MarqueeStrip";
import { Newsletter } from "./Newsletter";

interface StoriesClientProps {
  initialCategory?: string;
}

const FEATURED_SLIDES: GallerySlide[] = STORIES.slice(1, 7).map((story, idx) => ({
  id: story.slug,
  eyebrow: story.readTime,
  title: story.category,
  caption: story.summary,
  href: `/stories/${story.slug}`,
  image: story.image,
  alt: story.alt,
  aspect: idx % 3 === 0 ? "wide" : idx % 3 === 1 ? "tall" : "square",
}));

export function StoriesClient({ initialCategory = "All" }: StoriesClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const featured = STORIES.find((s) => s.featured) || STORIES[0];
  const gridStories = useMemo(() => {
    const rest = STORIES.filter((s) => s.slug !== featured.slug);
    if (selectedCategory === "All") return rest;
    const filtered = rest.filter((s) => s.category === selectedCategory);
    return filtered.length > 0 ? filtered : rest;
  }, [selectedCategory, featured.slug]);

  const spanForIndex = (idx: number, total: number) => {
    if (total === 1) return "lg:col-span-12";
    if (idx === 0) return "lg:col-span-7";
    if (idx === 1) return "lg:col-span-5";
    if (idx >= 2 && idx <= 4) return "lg:col-span-4";
    return "lg:col-span-6";
  };

  return (
    <>
      {/* Categories & Full-Width Magazine Featured Story */}
      <TornSection surface="ivory" edge="curve" ambient>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`min-h-[44px] rounded-full border px-4 text-[14px] transition-colors ${
                selectedCategory === "All"
                  ? "border-[#2F4728] bg-[#2F4728] text-white"
                  : "border-[#B9AD94] text-[#40342D] hover:bg-[#EDE4D0]"
              }`}
            >
              All stories
            </button>
            {STORY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(active ? "All" : cat)}
                  className={`min-h-[44px] rounded-full border px-4 text-[14px] transition-colors ${
                    active
                      ? "border-[#2F4728] bg-[#2F4728] text-white"
                      : "border-[#B9AD94] text-[#40342D] hover:bg-[#EDE4D0]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <Link
            href={`/stories/${featured.slug}`}
            className="group relative mt-10 block overflow-hidden rounded-[12px] bg-[#1C140E] shadow-[0_24px_60px_rgba(42,29,16,0.16)]"
          >
            <div className="relative min-h-[340px] w-full sm:aspect-[16/9] sm:min-h-0 lg:aspect-[21/9]">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1340px"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C140E]/94 via-[#1C140E]/62 to-[#1C140E]/28"
              />
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-5 p-6 text-white sm:p-10 md:flex-row md:items-end lg:p-12">
              <div className="max-w-[680px]">
                <div className="eyebrow text-[#F0C32A]">
                  Featured story · {featured.category} · {featured.readTime}
                </div>
                <h2 className="mt-3 font-serif text-[38px] font-medium leading-[1.02] text-white sm:text-[50px] lg:text-[62px]">
                  {featured.isTitlePlaceholder ? (
                    <span className="inline-block rounded bg-[#F0C32A] px-2.5 py-0.5 font-sans text-[18px] font-semibold tracking-normal text-[#2A1D10] sm:text-[22px]">
                      {featured.title}
                    </span>
                  ) : (
                    featured.title
                  )}
                </h2>
                <p className="mt-3 max-w-[540px] text-[16px] leading-[1.6] text-white/90 sm:text-[17px]">
                  {featured.summary}
                </p>
              </div>

              <span className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#F0C32A] px-6 text-[15px] font-semibold text-[#2A1D10] transition-transform duration-300 group-hover:translate-x-1">
                <span>Read featured story</span>
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </div>
      </TornSection>

      {/* Moving Horizontal Field Notes Gallery */}
      <TornSection surface="forest" edge="diagonal">
        <HorizontalGallery
          slides={FEATURED_SLIDES}
          eyebrow="From the field journal"
          heading="Moments across the land."
          ctaLabel="Plan a visit"
          ctaHref="/visit"
          darkSurface
        />
      </TornSection>

      {/* Asymmetric Magazine Story Grid */}
      <TornSection surface="paper" edge="arch">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-14">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Editorial archive</div>
              </FadeUp>
              <SplitText
                as="h2"
                className="mt-2 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
              >
                {selectedCategory === "All" ? "Latest dispatches." : selectedCategory}
              </SplitText>
            </div>
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="editorial-link min-h-[44px] text-[14px] font-semibold text-[#5A2525]"
              >
                Clear filter →
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
            {gridStories.map((story, idx) => (
              <CounterParallaxItem
                key={story.slug}
                offset={idx % 2 === 0 ? 14 : -14}
                className={`sm:col-span-1 ${spanForIndex(idx, gridStories.length)}`}
              >
                <StoryCard
                  story={story}
                  wide={idx === 0 || idx >= 5}
                  tall={idx === 1 && gridStories.length > 1}
                />
              </CounterParallaxItem>
            ))}
          </div>
        </div>

        <MarqueeStrip showPhotoReel />
      </TornSection>

      {/* Every story leads on */}
      <TornSection surface="ivory" edge="flat">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Every story leads on</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-8 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Back to stay, experience, work, store.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Stay", hint: "Rest inside the living farm", href: "/stay" },
              { label: "Experiences", hint: "Walk, cook, weave and meet", href: "/stay#experiences" },
              { label: "Our Work", hint: "Six connected worlds", href: "/our-work" },
              { label: "Store", hint: "Take Beejom home", href: "/store" },
            ].map((card) => (
              <Link
                key={card.label}
                href={card.href}
                className="group flex min-h-[118px] flex-col justify-between rounded-[10px] border border-[#B9AD94]/40 bg-[#FBF7EE] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2F4728]/40 hover:shadow-[0_14px_34px_rgba(42,29,16,0.09)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-serif text-[30px] leading-none text-[#2F4728]">
                    {card.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[18px] text-[#B56545] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
                <span className="mt-3 text-[14px] text-[#40342D]/80">{card.hint}</span>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Newsletter CTA — seamless logo-yellow flowing into Footer */}
      <TornSection surface="yellow" edge="curve">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 pb-4 pt-6 text-[#2A1D10] md:flex-row md:items-center md:px-10 md:pb-5 md:pt-7 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[30px] font-medium leading-[1.06] text-[#2A1D10] md:text-[38px]">
              Stories in your inbox.
            </SplitText>
            <p className="mt-1 text-[14.5px] text-[#2A1D10]/85">Join the Beejom community.</p>
          </div>
          <Newsletter onYellow />
        </div>
      </TornSection>
    </>
  );
}
