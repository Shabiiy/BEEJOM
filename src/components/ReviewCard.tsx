import React from "react";
import type { ReviewItem } from "@/data/types";

interface ReviewCardProps {
  review: ReviewItem;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const content = (
    <article className="flex h-full flex-col justify-between rounded-[4px] bg-[#FBF7EE] p-6 text-[15px] leading-[1.55] transition-transform duration-300 hover:-translate-y-0.5">
      <blockquote className="m-0 font-serif text-[22px] leading-[1.35] text-[#2F4728]">
        {review.isTextPlaceholder ? (
          <span className="placeholder-tag">{review.text}</span>
        ) : (
          `“${review.text}”`
        )}
      </blockquote>

      <div className="mt-4 space-y-1.5">
        <div className="text-[15px]">
          —{" "}
          {review.isNamePlaceholder ? (
            <span className="placeholder-tag">{review.name}</span>
          ) : (
            <span className="font-medium text-[#40342D]">{review.name}</span>
          )}
        </div>
        <div className="text-[13px] text-[#40342D]/80">
          {review.isSourcePlaceholder ? (
            <span className="placeholder-tag">{review.sourceDisplay}</span>
          ) : (
            <span>
              {review.source} · {review.rating}
            </span>
          )}
        </div>
      </div>
    </article>
  );

  if (review.link) {
    return (
      <a href={review.link} target="_blank" rel="noopener noreferrer" className="block h-full">
        {content}
      </a>
    );
  }

  return content;
}
