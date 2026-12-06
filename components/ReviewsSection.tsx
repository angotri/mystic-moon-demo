"use client";

import { useEffect, useRef, useState } from "react";
import { sampleReviews } from "@/data/reviews";
import { SparkleStar } from "./MysticIcons";

function GoldStar({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`text-gold ${className}`}
    >
      <path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5Z" />
    </svg>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-20 -z-10 h-[320px] w-[520px] rounded-full bg-brand-end/15 blur-[130px]"
      />

      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
            <SparkleStar className="h-3 w-3" />
            <span>Community Notes</span>
            <SparkleStar className="h-3 w-3" />
          </div>

          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-foreground sm:text-4xl">
            Words From Our Community
          </h2>

          <p className="mt-2.5 text-xs tracking-wide text-muted">
            Sample reviews for demo purposes
          </p>
        </div>

        {/* 3 cards in a row on desktop; swipeable snap carousel on mobile */}
        <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {sampleReviews.map((review, index) => (
            <article
              key={review.id}
              style={{ transitionDelay: `${index * 90}ms` }}
              className={`mystic-card flex w-[84%] shrink-0 snap-center flex-col justify-between rounded-2xl p-6 transition-all duration-700 sm:w-[70%] md:w-auto motion-reduce:transform-none motion-reduce:opacity-100 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <GoldStar key={starIdx} />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-gold/15 pt-4 text-xs">
                <span className="font-display font-semibold tracking-wide text-foreground">
                  {review.firstName}
                </span>
                <span className="text-muted">{review.city}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] text-muted/80 md:hidden">
          Swipe to read more &rarr;
        </p>
      </div>
    </section>
  );
}
