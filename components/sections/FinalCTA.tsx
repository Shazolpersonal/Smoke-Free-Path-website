"use client";

import { motion } from "framer-motion";
import { Shield, Gift } from "lucide-react";
import {
  SectionWrapper,
  ShareBar,
  CTAButton,
  LuxeBackground,
} from "@/components/ui";
import { copyBn } from "@/content";
import { SITE_URL } from "@/lib/config";
import { EASE_LUXE } from "@/lib/motion";

export function FinalCTA() {
  return (
    <SectionWrapper
      id="final-cta"
      bgVariant="transparent"
      background={<LuxeBackground variant="final-cta" />}
      className="relative overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white-pure">
        {/* Kicker */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_LUXE }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full luxe-glass border border-gold-royal/30">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-gold-royal"
            />
            <span className="text-xs font-bold text-gold-glow font-hind-siliguri tracking-normal">
              আজই শুরু
            </span>
          </span>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold mb-6 font-hind-siliguri leading-[1.25] text-gold-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE_LUXE }}
        >
          {copyBn.finalCta.heading}
        </motion.h2>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-ink-on-dark-muted mb-10 font-noto-bengali leading-[1.8] whitespace-pre-line max-w-[60ch] mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_LUXE }}
        >
          {copyBn.finalCta.body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE_LUXE }}
          className="flex flex-col items-center gap-4 mb-14"
        >
          <div className="luxe-float">
            <CTAButton
              variant="luxe"
              href="/checkout"
              size="xl"
              pulse
              ariaLabel="৳৩৬৯ দিয়ে সম্পূর্ণ সিস্টেম কিনুন"
            >
              <span>{copyBn.finalCta.primaryCta}</span>
              <span aria-hidden="true" className="ml-1">
                →
              </span>
            </CTAButton>
          </div>

          <div className="flex items-center gap-2 text-gold-glow font-hind-siliguri font-semibold text-sm md:text-base mt-1">
            <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>৪১ দিনের মানি-ব্যাক প্রতিশ্রুতি</span>
          </div>

          <p className="text-base leading-[1.65] text-ink-on-dark-muted font-noto-bengali">
            {copyBn.finalCta.microtext}
          </p>
          <p className="text-sm leading-[1.65] text-gold-glow/90 font-noto-bengali">
            {copyBn.finalCta.deliveryNote}
          </p>
        </motion.div>

        {/* Gift section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45, ease: EASE_LUXE }}
          className="pt-10 border-t border-gold-royal/20"
        >
          <p className="text-lg text-ink-on-dark mb-5 font-noto-bengali">
            পরিচিত কাউকে উপহার দিতে চান?
          </p>

          <CTAButton
            variant="luxe-outline"
            tone="dark"
            href="/gift"
            size="md"
            icon={<Gift className="w-4 h-4" aria-hidden="true" />}
          >
            {copyBn.finalCta.secondaryCta}
          </CTAButton>
        </motion.div>

        {/* Share bar */}
        <motion.div
          className="mt-14 pt-10 border-t border-gold-royal/20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <ShareBar
            tone="dark"
            url={SITE_URL}
            message={copyBn.hero.headline}
            className="justify-center"
          />
        </motion.div>

        {/* Bookended sincerity line */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-3 text-ink-on-dark-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.85 }}
        >
          <span
            aria-hidden="true"
            className="w-1 h-1 rounded-full bg-gold-royal/60"
          />
          <span className="text-xs md:text-sm italic font-playfair tracking-wide">
            With sincerity and compassion
          </span>
          <span
            aria-hidden="true"
            className="w-1 h-1 rounded-full bg-gold-royal/60"
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
