"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { HOME_REVIEWS, HOME_SECTIONS, REVIEWS_SECTION_COPY } from "@/content";
import { EASE_LUXE, staggerContainer } from "@/lib/motion";

// বাইরের container reveal আছে বলে ভেতরের stagger হালকা (ছোট y)
const fadeUpSmall = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function ReviewsCompact() {
  return (
    <SectionWrapper
      id="reviews"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,#F5F1E5_100%)] !py-10 md:!py-16 scroll-mt-20"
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
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-emerald-deep text-center font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
          {HOME_SECTIONS.reviews.heading}
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={staggerContainer(0.07, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {HOME_REVIEWS.map((review) => (
            <motion.article
              key={review.id}
              variants={fadeUpSmall}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl bg-white-pure border border-emerald-deep/10 p-5 shadow-luxe-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-emerald-deep bg-emerald-deep/10 px-2.5 py-1 rounded-full font-hind-siliguri">
                    {review.toolUsed}
                  </span>
                </div>

                <blockquote className="text-base text-charcoal/90 font-noto-bengali leading-[1.7]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-3 border-t border-emerald-deep/10 text-sm font-hind-siliguri">
                <span className="font-semibold text-emerald-deep">{review.name}</span>
                <span className="text-ink-muted font-noto-bengali">
                  {" "}
                  • {review.location}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <p className="text-center text-xs sm:text-sm text-ink-muted/75 font-noto-bengali leading-relaxed">
          {REVIEWS_SECTION_COPY.disclaimer}
        </p>

        <p className="text-center">
          <Link
            href="/checkout/"
            className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-semibold text-emerald-deep/80 hover:text-gold-bronze underline underline-offset-4 decoration-emerald-deep/30 transition-colors font-hind-siliguri"
          >
            পরের ধাপ: ৳৩৬৯ দিয়ে সম্পূর্ণ পথটা নিন →
          </Link>
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
