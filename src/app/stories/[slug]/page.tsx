import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TornSection } from "@/components/TornSection";
import { ImageReveal } from "@/components/ImageReveal";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { STORIES } from "@/data/stories";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = STORIES.find((s) => s.slug === slug);
  if (!story) return { title: "Story not found" };
  return {
    title: `${story.category} — Stories`,
    description: story.summary,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = STORIES.find((s) => s.slug === slug);
  if (!story) notFound();

  return (
    <div className="bg-[#F6F0E4] pt-24 md:pt-28">
      <article className="mx-auto max-w-[1000px] px-5 pb-16 pt-4 md:px-10">
        <div className="mb-6 text-[14px] text-[#40342D]/80">
          <Link href="/stories" className="underline decoration-[#B9AD94] underline-offset-4">
            Stories
          </Link>{" "}
          / <span>{story.category}</span>
        </div>

        <div className="eyebrow text-[#B56545]">{story.category} · {story.readTime}</div>
        <h1 className="mt-3 font-serif text-[46px] font-medium leading-[1.04] text-[#2F4728] md:text-[64px]">
          {story.isTitlePlaceholder ? (
            <span className="placeholder-tag">{story.title}</span>
          ) : (
            story.title
          )}
        </h1>
        <p className="mt-4 text-[19px] leading-[1.6] text-[#40342D]/90">{story.summary}</p>

        <div className="mt-8">
          <ImageReveal
            src={story.image}
            alt={story.alt}
            aspectClass="aspect-[16/9]"
            tornMask
            priority
            parallax={false}
            sizes="(max-width: 1024px) 100vw, 960px"
          />
        </div>

        <div className="mt-10 space-y-6 text-[17px] leading-[1.8] text-[#40342D]">
          {story.bodyParagraphs.map((p, idx) => (
            <p key={idx}>
              {p.isPlaceholder ? <span className="placeholder-tag">{p.text}</span> : p.text}
            </p>
          ))}
        </div>
      </article>

      <TornSection surface="paper" tearVariant={2}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="eyebrow text-[#B56545]">Every story leads on</div>
          <SplitText as="h2" className="mb-6 mt-2 font-serif text-[40px] font-medium text-[#2F4728] md:text-[48px]">
            Continue into Beejom.
          </SplitText>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href={`/our-work/${story.relatedWorkSlug}`}
              className="rounded-[4px] bg-[#FBF7EE] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="eyebrow text-[#B56545]">Our Work</div>
              <div className="mt-1 font-serif text-[26px] text-[#2F4728]">Explore the world →</div>
            </Link>
            <Link
              href={`/stay#${story.relatedStaySlug}`}
              className="rounded-[4px] bg-[#FBF7EE] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="eyebrow text-[#B56545]">Stay</div>
              <div className="mt-1 font-serif text-[26px] text-[#2F4728]">Stay on the land →</div>
            </Link>
            <Link
              href="/stay#experiences"
              className="rounded-[4px] bg-[#FBF7EE] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="eyebrow text-[#B56545]">Experiences</div>
              <div className="mt-1 font-serif text-[26px] text-[#2F4728]">Join an experience →</div>
            </Link>
            <Link
              href={`/store/category/${story.relatedStoreCategory}`}
              className="rounded-[4px] bg-[#FBF7EE] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="eyebrow text-[#B56545]">Store</div>
              <div className="mt-1 font-serif text-[26px] text-[#2F4728]">Take Beejom home →</div>
            </Link>
          </div>
          <div className="mt-8">
            <MagneticButton href="/stories" variant="forest">
              All stories
            </MagneticButton>
          </div>
        </div>
      </TornSection>
    </div>
  );
}
