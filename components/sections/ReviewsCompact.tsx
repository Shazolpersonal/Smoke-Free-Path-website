"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionWrapper } from "@/components/ui";
import { HOME_REVIEWS, HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

export function ReviewsCompact() {
  return (
    <SectionWrapper
      id="reviews"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,#F5F1E5_100%)] !py-12 md:!py-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise-light pointer-events-none"
      />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-deep text-center font-hind-siliguri leading-[1.28]">
          {HOME_SECTIONS.reviews.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HOME_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl bg-white-pure border border-gold-royal/25 p-5 shadow-luxe-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-deep bg-emerald-deep/10 px-2.5 py-1 rounded-full font-hind-siliguri">
                    {review.toolUsed}
                  </span>
                  <div className="inline-flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 text-gold-royal fill-gold-royal"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="text-sm sm:text-base text-charcoal/90 font-noto-bengali leading-[1.65]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-3 border-t border-emerald-deep/10 text-sm font-hind-siliguri">
                <span className="font-bold text-emerald-deep">{review.name}</span>
                <span className="text-ink-muted font-noto-bengali">
                  {" "}
                  • {review.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
