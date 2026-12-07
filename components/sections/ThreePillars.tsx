"use client";

import Link from "next/link";
import { BookOpen, Check, Headphones, FileText, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import {
  SectionWrapper,
  AppCard,
  LuxeBackground,
  Tilt3DCard,
  BorderBeam,
} from "@/components/ui";
import { copyBn } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

export function ThreePillars() {
  const { threePillars } = copyBn;
  const cards = threePillars.cards;
  const total = cards.length;

  return (
    <SectionWrapper
      id="three-pillars"
      bgVariant="transparent"
      background={<LuxeBackground variant="parchment" withNoise />}
      className="relative overflow-hidden"
    >
      {/* Kicker pill */}
      <motion.div
        className="relative z-10 flex justify-center mb-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55, ease: EASE_LUXE }}
      >
        <span
          className={[
            "inline-flex items-center gap-2 px-4 py-1.5 rounded-full",
            "bg-white-pure/85 backdrop-blur-sm border border-gold-bronze/30",
            "text-gold-bronze text-xs font-bold font-hind-siliguri tracking-normal",
            "shadow-luxe-sm",
          ].join(" ")}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-gold-bronze"
            aria-hidden="true"
          />
          {threePillars.kicker}
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h2
        className="relative z-10 text-3xl md:text-5xl lg:text-[3.1rem] font-bold text-emerald-deep text-center mb-5 font-hind-siliguri leading-[1.25]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE_LUXE }}
      >
        {threePillars.heading}
      </motion.h2>

      {/* Subheading */}
      <motion.p
        className="relative z-10 text-base md:text-lg text-ink-muted text-center max-w-[65ch] mx-auto mb-14 md:mb-16 font-noto-bengali leading-[1.75]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.2, ease: EASE_LUXE }}
      >
        {threePillars.subheading}
      </motion.p>

      {/* Cards grid with horizontal connecting line & 3D tilt */}
      <div className="relative z-10">
        {/* Animated horizontal connecting beam behind cards on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-1/2 left-12 right-12 h-[2px] -translate-y-1/2 pointer-events-none"
        >
          <div className="w-full h-full bg-gradient-to-r from-blue-serenity/25 via-emerald-deep/40 to-gold-royal/35 rounded-full" />
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-28 h-1 rounded-full bg-gradient-to-r from-transparent via-gold-royal to-transparent blur-[1px]"
            animate={{ left: ["-10%", "105%"] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, index) => {
            const beamTone =
              card.theme === "blue"
                ? "serenity"
                : card.theme === "emerald"
                  ? "emerald"
                  : "gold";
            return (
              <Tilt3DCard key={card.name} className="rounded-2xl">
                <div className="relative h-full rounded-2xl">
                  <BorderBeam tone={beamTone} className="opacity-45" />
                  <AppCard
                    index={index}
                    total={total}
                    theme={card.theme}
                    emoji={card.emoji}
                    name={card.name}
                    tagline={card.tagline}
                    description={card.description}
                    features={card.features}
                    useCase={card.useCase}
                    useCaseLabel={threePillars.useCaseLabel}
                    bundleLabel={threePillars.bundleLabel}
                    pillarLabel={threePillars.pillarLabel}
                    screenshotSrc={card.screenshotSrc}
                    demoLink={card.demoAnchor}
                    demoLabel={card.demoLink}
                    className="h-full"
                  />
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>

      {/* Animated Vertical Connecting Pulse Node between 3 Apps & Master Book */}
      <div
        aria-hidden="true"
        className="relative z-10 flex flex-col items-center py-3"
      >
        <div className="relative w-[2px] h-10 bg-gradient-to-b from-emerald-deep/40 via-gold-royal to-emerald-deep/40 overflow-hidden rounded-full">
          <motion.span
            className="absolute left-0 right-0 h-4 bg-gradient-to-b from-transparent via-gold-glow to-transparent"
            animate={{ top: ["-30%", "120%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="px-4 py-1.5 rounded-full bg-white-pure/95 border border-gold-bronze/35 text-xs font-bold text-emerald-deep font-hind-siliguri shadow-luxe-sm">
          + সমন্বিত ৪র্থ স্তম্ভ (একই বান্ডেলে)
        </span>
        <div className="w-[2px] h-4 bg-gradient-to-b from-gold-royal/60 to-transparent" />
      </div>

      {/* Unified Master Book & Audiobook Integration Card with 3D Tilt & Gold Border Beam */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.15, ease: EASE_LUXE }}
      >
        <Tilt3DCard maxTilt={2.5} className="rounded-3xl">
          <div className="relative rounded-3xl border-2 border-gold-royal/40 bg-white-pure/95 p-7 md:p-10 shadow-luxe-md overflow-hidden">
            <BorderBeam tone="gold" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-deep/10 border border-emerald-deep/20 text-emerald-deep text-xs font-bold font-hind-siliguri">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {threePillars.bookSummary.badge}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-emerald-deep font-hind-siliguri leading-snug">
                  {threePillars.bookSummary.title}
                </h3>
                <p className="text-base text-charcoal/90 font-noto-bengali leading-[1.75] max-w-[65ch] whitespace-pre-line">
                  {threePillars.bookSummary.subtitle}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {threePillars.bookSummary.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-base text-charcoal/90 font-noto-bengali leading-[1.7]"
                    >
                      <Check
                        className="w-4 h-4 text-emerald-deep flex-none mt-1.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 rounded-2xl bg-emerald-deep/5 border border-emerald-deep/15 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-deep font-noto-bengali">
                  <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>৩২টি অডিও ট্র্যাক + প্রিন্টেবল PDF</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-deep font-noto-bengali">
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>১৩টি অধ্যায় + ৪১ দিনের ওয়ার্কবুক</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-deep font-noto-bengali">
                  <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Android, iPhone ও PC অফলাইনে চলে</span>
                </div>
                <Link
                  href="/book"
                  className="mt-2 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-deep text-white-pure font-bold text-base font-hind-siliguri hover:bg-emerald-deep/90 transition-colors"
                >
                  <span>{threePillars.bookSummary.previewCta}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </Tilt3DCard>
      </motion.div>

      {/* Bundle reminder — upgraded CTA */}
      <motion.div
        className="relative z-10 mt-14 md:mt-16 flex flex-col items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.3, ease: EASE_LUXE }}
      >
        <p className="text-ink-muted text-center font-noto-bengali text-base md:text-lg max-w-[62ch] leading-[1.75] whitespace-pre-line">
          {threePillars.bundleHook}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <span className="text-3xl md:text-4xl font-bold text-gold-bronze font-hind-siliguri">
            {threePillars.bundlePrice}
          </span>
          <a
            href="#final-cta"
            className={[
              "inline-flex items-center gap-2 px-7 py-3.5 min-h-[44px] rounded-xl",
              "bg-[linear-gradient(135deg,var(--color-gold-glow)_0%,var(--color-gold-royal)_55%,var(--color-gold-soft)_100%)]",
              "text-charcoal font-bold text-base",
              "border border-gold-royal/50",
              "shadow-gold-glow",
              "hover:shadow-[0_0_50px_rgba(212,160,23,0.5),0_12px_32px_rgba(212,160,23,0.3)] hover:-translate-y-0.5",
              "transition-all duration-300",
              "font-hind-siliguri",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal focus-visible:ring-offset-2",
              "luxe-cta-shimmer luxe-cta-auto-shimmer",
            ].join(" ")}
          >
            {threePillars.bundleCta}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
