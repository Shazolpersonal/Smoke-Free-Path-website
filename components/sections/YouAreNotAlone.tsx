"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE, fadeUp, staggerContainer } from "@/lib/motion";

export function YouAreNotAlone() {
  const { youAreNotAlone } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="you-are-not-alone"
      bgVariant="transparent"
      className="relative bg-ink-velvet overflow-hidden !py-12 md:!py-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise opacity-30 pointer-events-none"
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white-pure text-center font-hind-siliguri leading-[1.28]">
          {youAreNotAlone.heading}
        </h2>

        {/* 3 Thoughts */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {youAreNotAlone.thoughts.map((thought, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl luxe-glass border border-gold-royal/25 p-5 flex items-center justify-center text-center"
            >
              <p className="text-base sm:text-lg text-ink-on-dark font-noto-bengali italic leading-[1.7]">
                {thought}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* 1 Stat + 2-line Father Teaser */}
        <div className="rounded-2xl luxe-glass border border-gold-royal/25 p-5 sm:p-6 text-center space-y-3">
          <p className="text-base sm:text-lg font-bold text-gold-glow font-hind-siliguri leading-[1.6]">
            {youAreNotAlone.stat}{" "}
            <span className="text-xs sm:text-sm font-normal text-ink-on-dark-muted font-noto-bengali">
              ({youAreNotAlone.statSource})
            </span>
          </p>

          <p className="text-base text-ink-on-dark font-noto-bengali leading-[1.75] max-w-[60ch] mx-auto">
            {youAreNotAlone.fatherTeaser}
          </p>

          <div>
            <Link
              href={youAreNotAlone.storyLink.href}
              className="inline-flex items-center min-h-[44px] px-4 py-1.5 text-sm sm:text-base font-bold text-gold-glow hover:text-white-pure underline underline-offset-4 transition-colors font-hind-siliguri"
            >
              {youAreNotAlone.storyLink.label}
            </Link>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
