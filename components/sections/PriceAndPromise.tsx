"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CTAButton,
  LuxeBackground,
  SectionWrapper,
} from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

/**
 * PriceAndPromise — streamlined Section 5.
 * Keeps `id="price-comparison"` so AudioMount.tsx scroll & completion highlight work.
 * Static price display (zero count-up animation).
 */
export function PriceAndPromise() {
  const { priceAndPromise } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="price-comparison"
      bgVariant="transparent"
      background={<LuxeBackground variant="price-dark" />}
      className="relative overflow-hidden !py-10 md:!py-16 scroll-mt-20"
    >
      <motion.div
        className="relative z-10 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-center mb-6 font-hind-siliguri text-white-pure leading-[1.4] sm:leading-[1.28]">
          {priceAndPromise.heading}
        </h2>

        <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl text-center border border-gold-royal/20 bg-[linear-gradient(135deg,rgba(212,160,23,0.10)_0%,rgba(15,81,50,0.22)_55%,rgba(212,160,23,0.08)_100%)] shadow-[0_24px_48px_rgba(6,24,18,0.5)]">
          <div className="relative z-10 space-y-4">
            <p className="text-[2rem] sm:text-3xl font-bold text-gold-gradient font-hind-siliguri tabular-nums leading-[1.35]">
              {priceAndPromise.priceLine}
            </p>

            <div className="space-y-2 text-base text-ink-on-dark font-noto-bengali leading-[1.7] max-w-[58ch] mx-auto">
              <p>{priceAndPromise.annualCostLine}</p>
              <p className="text-ink-on-dark-muted">
                {priceAndPromise.hiddenCostLine}
              </p>
            </div>

            <div className="pt-4 border-t border-white-pure/10 space-y-2 text-base font-noto-bengali leading-[1.7]">
              <p className="text-ink-on-dark">
                {priceAndPromise.refundLine}{" "}
                <Link
                  href={priceAndPromise.refundLink.href}
                  className="font-semibold text-gold-glow underline underline-offset-4 hover:text-white-pure font-hind-siliguri"
                >
                  {priceAndPromise.refundLink.label}
                </Link>
              </p>
              <p className="text-sm sm:text-base text-gold-glow/90">
                {priceAndPromise.deliveryLine}
              </p>
            </div>

            <div className="flex justify-center pt-2">
              <CTAButton
                variant="luxe"
                href={HOME_SECTIONS.hero.primaryCta.href}
                size="lg"
                noShimmer
                className="w-full sm:w-auto"
              >
                {HOME_SECTIONS.hero.primaryCta.label}
              </CTAButton>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
