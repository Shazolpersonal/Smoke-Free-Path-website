"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { TRUST_SECTION } from "@/content";
import { EASE_LUXE, staggerContainer } from "@/lib/motion";
import { ORDER_WHATSAPP_URL } from "@/lib/whatsapp";

const fadeUpSmall = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

/**
 * বিশ্বাসের অংশ (ধাপ ২, ১৫ ডিসেম্বর ২০২৬)।
 * সাজানো মতামত আসল মানুষের বলে নয়: যাচাই করা যায় এমন প্রমাণের
 * ছয় কার্ড + স্পষ্ট চিহ্নসহ কাল্পনিক উদাহরণ কার্ড (নাম-এলাকা-তারিখ ছাড়া)।
 * আসল ক্রেতার অনুমতিসহ মতামত এলে এই অংশেই যোগ হবে।
 */
export function ReviewsCompact() {
  return (
    <SectionWrapper
      id="reviews"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,#F5F1E5_100%)] !py-10 md:!py-16 scroll-mt-20"
    >
      <div aria-hidden="true" className="absolute inset-0 luxe-noise-light pointer-events-none" />
      <motion.div
        className="relative z-10 max-w-5xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <div className="text-center space-y-2">
          <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-emerald-deep font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
            {TRUST_SECTION.heading}
          </h2>
          <p className="text-base sm:text-lg text-charcoal/80 font-noto-bengali leading-[1.7] max-w-[60ch] mx-auto">
            {TRUST_SECTION.subheading}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={staggerContainer(0.07, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {TRUST_SECTION.cards.map((card) => (
            <motion.article
              key={card.title}
              variants={fadeUpSmall}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl bg-white-pure border border-emerald-deep/10 p-5 shadow-luxe-sm space-y-2"
            >
              <h3 className="text-base sm:text-lg font-semibold text-emerald-deep font-hind-siliguri">{card.title}</h3>
              <p className="text-base text-charcoal/90 font-noto-bengali leading-[1.7]">{card.body}</p>
            </motion.article>
          ))}
        </motion.div>

        <p className="text-center text-sm sm:text-base font-semibold text-gold-bronze font-hind-siliguri leading-[1.65] pt-2">
          {TRUST_SECTION.examplesHeading}
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={staggerContainer(0.07, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {TRUST_SECTION.examples.map((example) => (
            <motion.article
              key={example.title}
              variants={fadeUpSmall}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl bg-white-pure border border-gold-royal/25 p-5 shadow-luxe-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-xs font-semibold text-emerald-deep bg-emerald-deep/10 px-2.5 py-1 rounded-full font-hind-siliguri">
                  {example.title} · কাল্পনিক উদাহরণ
                </span>
                <p className="text-base text-charcoal/90 font-noto-bengali leading-[1.7]">{example.body}</p>
              </div>
              <div className="pt-3 border-t border-emerald-deep/10 text-sm font-hind-siliguri text-ink-muted">
                ব্যবহার: {example.tool}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <p className="text-center">
          <Link
            href={ORDER_WHATSAPP_URL}
            className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-semibold text-emerald-deep/80 hover:text-gold-bronze underline underline-offset-4 decoration-emerald-deep/30 transition-colors font-hind-siliguri"
          >
            পরের ধাপ: ৩৬৯ টাকায় সম্পূর্ণ পথটা নিন →
          </Link>
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
