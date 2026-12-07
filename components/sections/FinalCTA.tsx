"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

export function FinalCTA() {
  const { finalCta } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="final-cta"
      bgVariant="transparent"
      background={<LuxeBackground variant="final-cta" />}
      className="relative overflow-hidden !py-12 md:!py-16"
    >
      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center text-white-pure space-y-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-hind-siliguri leading-[1.25] text-gold-gradient">
          {finalCta.heading}
        </h2>

        <p className="text-base sm:text-lg text-ink-on-dark font-hind-siliguri font-semibold">
          {finalCta.priceLine}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <CTAButton
            variant="luxe"
            href={finalCta.primaryCta.href}
            size="lg"
            pulse
            ariaLabel="৳৩৬৯ দিয়ে সম্পূর্ণ সিস্টেম কিনুন"
          >
            <span>{finalCta.primaryCta.label}</span>
          </CTAButton>

          <CTAButton
            variant="luxe-outline"
            tone="dark"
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
