"use client";

import { useState } from "react";
import StarRating from "@/components/ui/StarRating";
import type { Review } from "@/lib/reviews-fallback";

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 170;

  return (
    <article className="flex min-w-[85%] snap-center flex-col rounded-2xl border border-wood bg-surface p-6 shadow-[var(--shadow-amber)] sm:min-w-[400px]">
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-caramel to-amber font-display text-lg italic text-void"
          aria-hidden
        >
          {review.author.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <p className="truncate font-body text-sm font-medium text-cream">
            {review.author}
          </p>
          <div className="mt-0.5 flex items-center gap-2">
            <StarRating rating={review.rating} size={13} />
            <span className="font-body text-xs text-mist">{review.time}</span>
          </div>
        </div>
      </div>

      <p
        className={`mt-4 flex-1 font-body text-sm leading-relaxed text-mist ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {review.text}
      </p>

      <div className="mt-4 flex items-center justify-between">
        {isLong ? (
          <button
            onClick={() => setExpanded((e) => !e)}
            className="font-body text-xs font-medium text-amber transition-colors hover:text-gold"
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        ) : (
          <span />
        )}
        <span className="font-body text-[11px] uppercase tracking-[0.16em] text-mist/60">
          via Google
        </span>
      </div>
    </article>
  );
}

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  return (
    <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
      {reviews.map((review, i) => (
        <ReviewCard key={`${review.author}-${i}`} review={review} />
      ))}
    </div>
  );
}
