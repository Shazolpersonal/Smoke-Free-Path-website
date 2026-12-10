"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

// fallback ছন্দময় লাইন — copy দল চূড়ান্ত করলে content থেকে আসবে
const RHYTHM_LINE = "আজ একটা সিদ্ধান্ত। কাল থেকে নতুন সকাল।";

export function FinalCTA() {
  const { finalCta } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="final-cta"
      bgVariant="transparent"
      background={<LuxeBackground variant="parchment" />}
      className="relative overflow-hidden !py-10 md:!py-16 scroll-mt-20"
    >
      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center space-y-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <p className="text-base sm:text-lg text-[#6D4E04] font-hind-siliguri font-semibold leading-[1.6]">
          {RHYTHM_LINE}
        </p>

        <h2 className="text-[1.75rem] md:text-4xl lg:text-5xl font-bold font-hind-siliguri leading-[1.4] md:leading-[1.25] text-emerald-deep">
          {finalCta.heading}
        </h2>

        <p className="text-base sm:text-lg text-charcoal/75 font-hind-siliguri">
          {finalCta.priceLine}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <CTAButton
            variant="luxe"
            href={finalCta.primaryCta.href}
            size="lg"
            noShimmer
            ariaLabel="৳৩৬৯ দিয়ে সম্পূর্ণ সিস্টেম কিনুন"
          >
            <span>{finalCta.primaryCta.label}</span>
          </CTAButton>

          <CTAButton
            variant="luxe-outline"
            tone="light"
            href={finalCta.secondaryCta.href}
            size="lg"
            icon={<Gift className="w-4 h-4" aria-hidden="true" />}
          >
            {finalCta.secondaryCta.label}
          </CTAButton>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
