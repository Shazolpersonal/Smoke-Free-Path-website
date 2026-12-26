"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";
import { questionWhatsAppUrl } from "@/lib/whatsapp";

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
        <h2 className="text-[1.75rem] md:text-4xl lg:text-5xl font-bold font-hind-siliguri leading-[1.4] md:leading-[1.25] text-emerald-deep">
          {finalCta.heading}
        </h2>

        <p className="text-[17px] sm:text-lg text-charcoal/85 font-noto-bengali leading-[1.65]">
          {finalCta.authorLine}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <CTAButton
            variant="luxe"
            href={finalCta.primaryCta.href}
            size="lg"
            noShimmer
            dataPlace="শেষ-অংশ-অর্ডার"
            ariaLabel="WhatsApp-এ অর্ডার করুন"
          >
            <span>{finalCta.primaryCta.label}</span>
          </CTAButton>

          <CTAButton
            variant="luxe-outline"
            tone="light"
            href={finalCta.secondaryCta.href}
            size="lg"
            dataPlace="শেষ-অংশ-উপহার"
            icon={<Gift className="w-4 h-4" aria-hidden="true" />}
          >
            {finalCta.secondaryCta.label}
          </CTAButton>
        </div>

        <p>
          <a
            href={questionWhatsAppUrl("শেষ-অংশ")}
            data-place="শেষ-অংশ-প্রশ্ন"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-hind-siliguri text-[15px] font-semibold text-emerald-deep underline underline-offset-4 hover:text-gold-bronze"
          >
            কিনতে হবে না — আগে প্রশ্ন করুন →
          </a>
        </p>

        <p className="text-sm text-charcoal/75 font-noto-bengali leading-[1.65] max-w-[58ch] mx-auto">
          {finalCta.medicalNote}
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
