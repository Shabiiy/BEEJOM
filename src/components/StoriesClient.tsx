"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { STORY_CATEGORIES, STORIES } from "@/data/stories";
import { TornSection } from "./TornSection";
import { ImageReveal } from "./ImageReveal";
import { SplitText, FadeUp } from "./SplitText";
import { MagneticButton } from "./MagneticButton";
import { StoryCard } from "./StoryCard";
import { MarqueeStrip } from "./MarqueeStrip";
import { Newsletter } from "./Newsletter";

interface StoriesClientProps {
  initialCategory?: string;
}

export function StoriesClient({ initialCategory = "All" }: StoriesClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const featured = STORIES.find((s) => s.featured) || STORIES[0];
  const gridStories = useMemo(() => {
    const rest = STORIES.filter((s) => s.slug !== featured.slug);
    if (selectedCategory === "All") return rest;
    const filtered = rest.filter((s) => s.category === selectedCategory);
    return filtered.length > 0 ? filtered : rest;
  }, [selectedCategory, featured.slug]);

  return (
    <>
      {/* Categories & Featured Story */}
      <TornSection surface="ivory" tearVariant={2} ambient>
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

          <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-[1.3fr_1fr] md:gap-12">
            <ImageReveal
              src={featured.image}
              alt={featured.alt}
              aspectClass="aspect-[1.5]"
              tornMask
              sizes="(max-width: 768px) 100vw, 56vw"
            />
            <div>
              <FadeUp>
                <div className="eyebrow text-[#B56545]">Featured story</div>
              </FadeUp>
              <h2 className="mt-2.5 font-serif text-[42px] font-medium leading-none text-[#2F4728] md:text-[56px]">
                {featured.isTitlePlaceholder ? (
                  <span className="placeholder-tag">{featured.title}</span>
                ) : (
                  featured.title
                )}
              </h2>
              <p className="mt-3.5 text-[16px] leading-[1.6] text-[#40342D]">{featured.summary}</p>
              <div className="mt-5">
                <MagneticButton
                  href={`/stories/${featured.slug}`}
                  variant="forest"
                  event="Visit"
                  trackLabel="Stories Featured Read More"
                >
                  Read more
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </TornSection>

      {/* Story Grid */}
      <TornSection surface="paper" tearVariant={4}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          {selectedCategory !== "All" && (
            <p className="mb-6 text-[14px] text-[#40342D]/80">
              Showing stories in <strong className="text-[#2F4728]">{selectedCategory}</strong>
            </p>
          )}
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {gridStories.map((story, idx) => (
              <StoryCard key={story.slug} story={story} wide={idx >= 4} />
            ))}
          </div>
        </div>

        <MarqueeStrip />
      </TornSection>

      {/* Every story leads on */}
      <TornSection surface="ivory" tearVariant={5}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <FadeUp>
            <div className="eyebrow text-[#B56545]">Every story leads on</div>
          </FadeUp>
          <SplitText
            as="h2"
            className="mb-6 mt-2.5 font-serif text-[42px] font-medium leading-[1.02] text-[#2F4728] md:text-[56px]"
          >
            Back to stay, experience, work, store.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Stay", href: "/stay" },
              { label: "Experiences", href: "/stay#experiences" },
              { label: "Our Work", href: "/our-work" },
              { label: "Store", href: "/store" },
            ].map((card) => (
              <Link
                key={card.label}
                href={card.href}
                className="group flex min-h-[88px] items-center justify-between rounded-[4px] bg-[#FBF7EE] p-[22px] font-serif text-[28px] text-[#2F4728] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span>{card.label}</span>
                <span aria-hidden="true" className="text-[18px] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </TornSection>

      {/* Newsletter CTA */}
      <TornSection surface="maroon" tearVariant={6}>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-20 text-white md:flex-row md:items-center md:px-10 lg:px-14">
          <div>
            <SplitText as="h2" className="font-serif text-[44px] font-medium leading-none md:text-[56px]">
              Stories in your inbox.
            </SplitText>
            <p className="mt-2.5 text-[16px] text-white/90">Join the Beejom community.</p>
          </div>
          <Newsletter />
        </div>
      </TornSection>
    </>
  );
}
