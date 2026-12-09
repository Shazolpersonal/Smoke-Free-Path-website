"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE, fadeUp, staggerContainer } from "@/lib/motion";

export function HowItWorks() {
  const { howItWorks } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="how-it-works"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-ink-velvet)_0%,#1B3A2D_55%,var(--color-emerald-deep)_100%)] !py-12 md:!py-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise pointer-events-none"
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white-pure text-center font-hind-siliguri leading-[1.28]">
          {howItWorks.heading}
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {howItWorks.steps.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl luxe-glass border border-gold-royal/30 p-5 text-center"
            >
              <p className="text-base sm:text-lg font-semibold text-ink-on-dark font-noto-bengali leading-[1.65]">
                {step}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
