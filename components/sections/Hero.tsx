"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import {
  SectionWrapper,
  CTAButton,
  PriceBadge,
  LuxeBackground,
  BlurTextReveal,
} from "@/components/ui";
import { copyBn, pricing } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

export function Hero() {
  return (
    <SectionWrapper
      id="hero"
      bgVariant="luxe-dark"
      background={<LuxeBackground variant="hero" />}
      className="relative min-h-[100svh] flex items-center overflow-hidden !py-0"
    >
      {/* Main Content */}
      <div className="relative z-10 w-full pt-24 md:pt-28 pb-16 md:pb-20">
        {/* Price Badge — cleanly positioned below fixed Header in hero flow */}
        <motion.div
          className="flex justify-center lg:justify-end mb-6 lg:mb-4"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE_LUXE }}
        >
          <PriceBadge
            original={pricing.original}
            discount={pricing.launch}
            label={copyBn.hero.priceLabel}
            tone="dark"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            className="text-center lg:text-left order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_LUXE }}
          >
            {/* Kicker pill */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full luxe-glass border border-gold-royal/30"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_LUXE }}
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-gold-royal"
              />
              <span className="text-xs font-bold text-gold-glow font-hind-siliguri tracking-normal">
                ৪১ দিনের যাত্রা
              </span>
            </motion.div>

            {/* Headline — Staggered Blur-to-Sharp Kinetic Reveal */}
            <BlurTextReveal
              text={copyBn.hero.headline}
              as="h1"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white-pure mb-5 leading-[1.24] font-hind-siliguri"
            />

            {/* Subheadline */}
            <p className="text-lg sm:text-xl md:text-2xl text-ink-on-dark mb-3 font-noto-bengali leading-[1.7]">
              {copyBn.hero.subheadline}
            </p>

            {/* Supporting Text */}
            <p className="text-base md:text-lg text-ink-on-dark-muted mb-8 font-noto-bengali leading-[1.75] max-w-[60ch] mx-auto lg:mx-0">
              {copyBn.hero.supporting}
            </p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: EASE_LUXE }}
            >
              <CTAButton variant="luxe" href="/checkout" size="lg" pulse>
                {copyBn.hero.primaryCta}
              </CTAButton>
              <CTAButton
                variant="luxe-outline"
                tone="dark"
                href="/gift"
                size="lg"
              >
                {copyBn.hero.secondaryCta}
              </CTAButton>
            </motion.div>

            {/* Below CTA Text */}
            <motion.p
              className="text-sm md:text-base text-ink-on-dark-muted font-noto-bengali flex items-center justify-center lg:justify-start gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.75 }}
            >
              <ShieldCheck
                className="w-4 h-4 text-gold-glow shrink-0"
                aria-hidden="true"
              />
              <span>{copyBn.hero.belowCta}</span>
            </motion.p>
          </motion.div>

          {/*
            Right Column — 14-second animated presentation of the bundle.
            The SVG itself owns all visual storytelling; this component only
            provides the luxe frame (glow, border, ring, shadow). We avoid
            next/image because the SVG ships its own inline <style> + CSS
            keyframes that drive the animation.
          */}
          <motion.div
            className="order-1 lg:order-2 w-full mx-auto max-w-md lg:max-w-[460px] xl:max-w-[500px]"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE_LUXE }}
          >
            <div className="relative">
              {/* Outer gold glow aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-gold-royal/30 via-gold-glow/15 to-emerald-bright/30 blur-xl opacity-70"
              />

              {/*
                Frame — square across all breakpoints. The SVG has a 1:1
                viewBox (1000×1000); a 4:3 container + object-cover used to
                crop the top/bottom of scenes on mobile (cutting the memorial
                line in Scene 1 and the trust pills in Scene 6). Using
                aspect-square guarantees no scene content is clipped on any
                viewport.
              */}
              <div
                className={[
                  "relative mx-auto overflow-hidden",
                  "aspect-square",
                  "rounded-2xl sm:rounded-3xl",
                  "border border-gold-royal/40 lg:border-2",
                  "shadow-[0_30px_60px_rgba(6,24,18,0.55),0_0_48px_rgba(212,160,23,0.25)]",
                  "ring-1 ring-gold-royal/30",
                ].join(" ")}
              >
                {/*
                  Native <img> (not next/image) is intentional: the SVG has
                  internal <style> + CSS keyframes that drive the animation.
                  next/image optimization can strip/inline SVGs in ways that
                  break the animation. PRESERVED EXACTLY.
                */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/hero-sunrise.svg"
                  alt="ধোঁয়া-মুক্ত পথ — ১৪ সেকেন্ডের অ্যানিমেশন: রাত থেকে সূর্যোদয়ের পটভূমিতে ব্র্যান্ড পরিচিতি, সিগারেট ও সব নেশা থেকে মুক্তির প্রতিশ্রুতি, ৩টি অ্যাপ (মুহূর্ত ব্রেথ, ৩৬৯ ধোঁয়া-মুক্ত পথ, পদক্ষেপ ধোঁয়া-মুক্ত পথ) ও ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, এবং ৳৩৬৯ লঞ্চ মূল্য"
                  width={1000}
                  height={1000}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                />
                {/* Subtle top highlight to blend with hero gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white-pure/5"
                />
                {/* Inner gold hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1 rounded-[calc(1.5rem-4px)] sm:rounded-[calc(2rem-4px)] ring-1 ring-inset ring-gold-royal/15"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint — decorative */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gold-royal/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <span className="text-xs uppercase tracking-[0.28em] font-inter font-semibold">
          Begin
        </span>
        <svg
          className="luxe-scroll-chevron w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </SectionWrapper>
  );
}
