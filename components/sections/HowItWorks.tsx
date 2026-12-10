"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE, fadeUp, staggerContainer } from "@/lib/motion";

const MILESTONES = [
  { day: "দিন ১", label: "শুরু" },
  { day: "দিন ৭", label: "প্রথম সপ্তাহ" },
  { day: "দিন ২১", label: "অভ্যাস বদল" },
  { day: "দিন ৪১", label: "পথ শেষ, মুক্তি শুরু" },
] as const;

export function HowItWorks() {
  const { howItWorks } = HOME_SECTIONS;
  const lineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 85%", "end 45%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  return (
    <SectionWrapper
      id="how-it-works"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-white-pure)_0%,var(--color-cream-parchment)_100%)] !py-12 md:!py-16"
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
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-deep text-center font-hind-siliguri leading-[1.28]">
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
              className="rounded-2xl bg-white-pure border border-emerald-deep/10 shadow-luxe-sm p-5 text-center"
            >
              <p className="text-base sm:text-lg text-charcoal/85 font-noto-bengali leading-[1.65]">
                {step}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* ৪১ দিনের সোনালি রেখা — স্ক্রলে ভরে ওঠে, pin/hijack ছাড়া */}
        <div ref={lineRef} className="pt-4" aria-label="৪১ দিনের যাত্রার ধাপ">
          <div className="relative h-1.5 rounded-full bg-emerald-deep/15 overflow-hidden">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-gold-bronze via-gold-royal to-gold-royal"
              style={{ scaleX: reduceMotion ? 1 : fill }}
            />
          </div>
          <ol className="mt-3 grid grid-cols-4 text-center">
            {MILESTONES.map((m) => (
              <li key={m.day} className="space-y-0.5 px-1">
                <span className="block text-sm sm:text-base font-semibold text-gold-bronze font-hind-siliguri">
                  {m.day}
                </span>
                <span className="block text-xs sm:text-sm text-ink-muted font-noto-bengali leading-snug">
                  {m.label}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
