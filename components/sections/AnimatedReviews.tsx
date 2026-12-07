"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Quote, Star } from "lucide-react";
import { BorderBeam, SectionWrapper, SpotlightCard } from "@/components/ui";
import {
  REVIEWS_ROW_ONE,
  REVIEWS_ROW_TWO,
  REVIEWS_SECTION_COPY,
  type ReviewItem,
} from "@/content";
import { EASE_LUXE } from "@/lib/motion";

function ReviewCard({
  review,
  isDuplicate = false,
  staticGrid = false,
}: {
  review: ReviewItem;
  isDuplicate?: boolean;
  staticGrid?: boolean;
}) {
  return (
    <article
      className={
        staticGrid
          ? "w-full h-full"
          : "w-[292px] sm:w-[356px] md:w-[396px] shrink-0"
      }
    >
      <SpotlightCard className="relative h-full rounded-2xl luxe-glass border border-gold-royal/25 p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_32px_rgba(6,24,18,0.45)]">
        {review.featured && !isDuplicate && <BorderBeam tone="gold" />}

        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15261F] border border-gold-royal/30 text-xs font-bold text-gold-glow font-hind-siliguri leading-normal">
              <Quote className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{review.toolUsed}</span>
            </span>

            <div
              className="inline-flex items-center gap-0.5 shrink-0"
              aria-hidden="true"
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-3.5 h-3.5 text-gold-glow fill-gold-glow"
                />
              ))}
            </div>
          </div>

          <blockquote className="text-base text-ink-on-dark font-noto-bengali leading-[1.75] break-words">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
        </div>

        <div className="mt-5 pt-4 border-t border-gold-royal/20 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-base font-bold text-white-pure font-hind-siliguri leading-snug">
              {review.name}
            </span>
            <span className="block text-xs sm:text-sm text-ink-on-dark-muted font-noto-bengali leading-[1.6] mt-0.5 break-words">
              {review.location} • {review.context}
            </span>
            <span className="block text-xs text-gold-glow/80 font-hind-siliguri mt-0.5">
              {review.date}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="w-10 h-10 rounded-full bg-emerald-deep/75 border border-gold-royal/35 flex items-center justify-center text-sm font-bold text-gold-glow font-hind-siliguri shrink-0"
          >
            {review.name.charAt(0)}
          </span>
        </div>
      </SpotlightCard>
    </article>
  );
}

function MarqueeRow({
  items,
  direction,
  paused,
}: {
  items: ReadonlyArray<ReviewItem>;
  direction: "left" | "right";
  paused: boolean;
}) {
  const animClass =
    direction === "left" ? "luxe-marquee-left" : "luxe-marquee-right";

  return (
    <div
      className={`flex w-max luxe-marquee-track ${animClass} ${
        paused ? "luxe-marquee-paused" : ""
      }`}
    >
      <div className="flex items-stretch gap-5 pr-5">
        {items.map((item) => (
          <ReviewCard key={item.id} review={item} />
        ))}
      </div>
      <div aria-hidden="true" className="flex items-stretch gap-5 pr-5">
        {items.map((item) => (
          <ReviewCard key={`${item.id}-dup`} review={item} isDuplicate />
        ))}
      </div>
    </div>
  );
}

export function AnimatedReviews() {
  const shouldReduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <SectionWrapper
      id="reviews"
      bgVariant="transparent"
      className="relative bg-[linear-gradient(180deg,var(--color-ink-velvet)_0%,#0C1913_50%,var(--color-ink-velvet)_100%)]"
    >
      {/* Subtle ambient glow & grain matching Reality -> NewHope transition */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        <div className="absolute inset-0 luxe-noise opacity-35" />
        <div className="absolute top-[15%] left-[-8%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] bg-emerald-deep/20 rounded-full blur-[130px]" />
        <div className="absolute bottom-[10%] right-[-8%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] bg-gold-royal/8 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: EASE_LUXE }}
        >
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full luxe-glass border border-gold-royal/30">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-gold-royal"
              />
              <span className="text-xs font-bold text-gold-glow font-hind-siliguri tracking-normal">
                {REVIEWS_SECTION_COPY.kicker}
              </span>
            </span>
          </div>

          <h2
            id="reviews-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white-pure font-hind-siliguri leading-[1.25] mb-4"
          >
            {REVIEWS_SECTION_COPY.heading}
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-ink-on-dark-muted font-noto-bengali leading-[1.75] max-w-2xl mx-auto">
            {REVIEWS_SECTION_COPY.subheading}
          </p>

          {!shouldReduceMotion && (
            <div className="mt-6 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-pressed={paused}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#15241D] border border-gold-royal/35 text-ink-on-dark hover:border-gold-glow/70 hover:text-gold-glow transition-colors text-sm sm:text-base font-bold font-hind-siliguri focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
              >
                {paused ? (
                  <>
                    <Play
                      className="w-4 h-4 text-gold-glow shrink-0"
                      aria-hidden="true"
                    />
                    <span>{REVIEWS_SECTION_COPY.resumeLabel}</span>
                  </>
                ) : (
                  <>
                    <Pause
                      className="w-4 h-4 text-gold-glow shrink-0"
                      aria-hidden="true"
                    />
                    <span>{REVIEWS_SECTION_COPY.pauseLabel}</span>
                  </>
                )}
              </button>
              {paused && (
                <span className="text-xs sm:text-sm text-gold-glow font-noto-bengali leading-[1.6]">
                  {REVIEWS_SECTION_COPY.pausedStatus}
                </span>
              )}
            </div>
          )}
        </motion.div>

        {/* Dual-Row Marquee (or Static Grid for Reduced Motion) */}
        {shouldReduceMotion ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...REVIEWS_ROW_ONE, ...REVIEWS_ROW_TWO].map((item) => (
              <ReviewCard key={item.id} review={item} staticGrid />
            ))}
          </div>
        ) : (
          <div
            role="region"
            aria-labelledby="reviews-heading"
            className="luxe-marquee-group relative overflow-hidden space-y-5 py-1"
          >
            {/* Soft edge fade masks on larger screens */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-10 md:w-20 bg-gradient-to-r from-[#0F1410] via-[#0F1410]/70 to-transparent z-20"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-10 md:w-20 bg-gradient-to-l from-[#0F1410] via-[#0F1410]/70 to-transparent z-20"
            />

            <MarqueeRow
              items={REVIEWS_ROW_ONE}
              direction="left"
              paused={paused}
            />
            <MarqueeRow
              items={REVIEWS_ROW_TWO}
              direction="right"
              paused={paused}
            />
          </div>
        )}

        <p className="mt-8 text-base text-ink-on-dark-muted font-noto-bengali leading-[1.7] text-center max-w-2xl mx-auto">
          {REVIEWS_SECTION_COPY.disclaimer}
        </p>
      </div>
    </SectionWrapper>
  );
}
