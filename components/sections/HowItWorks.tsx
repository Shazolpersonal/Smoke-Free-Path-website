"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE, staggerContainer } from "@/lib/motion";

// বাইরের container reveal আছে বলে ভেতরের stagger হালকা (ছোট y)
const fadeUpSmall = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function HowItWorks() {
  const { howItWorks } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="how-it-works"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-white-pure)_0%,var(--color-cream-parchment)_100%)] !py-10 md:!py-16 scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise-light pointer-events-none"
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-emerald-deep text-left font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
          {howItWorks.heading}
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={staggerContainer(0.07, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {howItWorks.steps.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeUpSmall}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl bg-white-pure border border-emerald-deep/10 shadow-luxe-sm p-5 text-left"
            >
              <p className="text-[17px] sm:text-lg text-charcoal/85 font-noto-bengali leading-[1.65]">
                {step}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
