"use client";

import { motion } from "framer-motion";
import {
  SectionWrapper,
  CTAButton,
  PriceBadge,
  LuxeBackground,
  BlurTextReveal,
} from "@/components/ui";
import { HOME_SECTIONS, pricing } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

export function Hero() {
  const { hero } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="hero"
      bgVariant="luxe-dark"
      background={<LuxeBackground variant="hero" />}
      className="relative flex items-center overflow-hidden !py-0"
    >
      <div className="relative z-10 w-full pt-24 md:pt-28 pb-12 md:pb-16">
        <div className="flex justify-center lg:justify-end mb-5 lg:mb-3">
          <PriceBadge
            original={pricing.original}
            discount={pricing.launch}
            tone="dark"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            className="text-center lg:text-left order-2 lg:order-1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUXE }}
          >
            <BlurTextReveal
              text={hero.headline}
              as="h1"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white-pure mb-5 leading-[1.24] font-hind-siliguri"
            />

            <p className="text-lg sm:text-xl md:text-2xl text-ink-on-dark mb-8 font-noto-bengali leading-[1.7] max-w-[50ch] mx-auto lg:mx-0">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <CTAButton variant="luxe" href={hero.primaryCta.href} size="lg" pulse>
                {hero.primaryCta.label}
              </CTAButton>
              <CTAButton
                variant="luxe-outline"
                tone="dark"
                href={hero.secondaryCta.href}
                size="lg"
              >
                {hero.secondaryCta.label}
              </CTAButton>
            </div>
          </motion.div>

          {/* Right Column — 14-second animated SVG */}
          <motion.div
            className="order-1 lg:order-2 w-full mx-auto max-w-sm lg:max-w-[440px]"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_LUXE }}
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-gold-royal/30 via-gold-glow/15 to-emerald-bright/30 blur-xl opacity-70"
              />
              <div className="relative mx-auto overflow-hidden aspect-square rounded-2xl sm:rounded-3xl border border-gold-royal/40 lg:border-2 shadow-[0_30px_60px_rgba(6,24,18,0.55),0_0_48px_rgba(212,160,23,0.25)] ring-1 ring-gold-royal/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/hero-sunrise.svg"
                  alt="ধোঁয়া-মুক্ত পথ — ৩টি অ্যাপ (মুহূর্ত ব্রেথ, ৩৬৯ ধোঁয়া-মুক্ত পথ, পদক্ষেপ ধোঁয়া-মুক্ত পথ) ও ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, ৳৩৬৯ লঞ্চ মূল্য"
                  width={1000}
                  height={1000}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white-pure/5"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1 rounded-[calc(1.5rem-4px)] sm:rounded-[calc(2rem-4px)] ring-1 ring-inset ring-gold-royal/15"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
