"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Banknote,
  Clock,
  HeartPulse,
  Hourglass,
  Quote,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  BorderBeam,
  LuxeDivider,
  NumberTicker,
  SectionWrapper,
  SpotlightCard,
} from "@/components/ui";
import { copyBn } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

interface StatMeta {
  category: string;
  icon: LucideIcon;
}

const STAT_META: ReadonlyArray<StatMeta> = [
  { category: "তামাকে মৃত্যু", icon: HeartPulse },
  { category: "তামাক ব্যবহারকারী", icon: Users },
  { category: "অর্থনৈতিক ক্ষতি", icon: Banknote },
  { category: "মাদক ব্যবহারকারী", icon: Hourglass },
  { category: "ছাড়ার চেষ্টায় সফলতা", icon: Clock },
];

export function Reality() {
  const shouldReduceMotion = useReducedMotion();

  const words = copyBn.reality.heading.trim().split(/\s+/);
  const splitIndex = Math.max(1, words.length - 2);
  const leadHeading = words.slice(0, splitIndex).join(" ");
  const accentHeading = words.slice(splitIndex).join(" ");

  const rawQuote = copyBn.reality.quote.trim();
  const dashIdx = rawQuote.indexOf("—");
  const leadQuote =
    dashIdx !== -1 ? `${rawQuote.slice(0, dashIdx).trim()} —` : rawQuote;
  const accentQuote =
    dashIdx !== -1 ? rawQuote.slice(dashIdx + 1).trim() : "";

  const featuredStat = copyBn.reality.stats[0];
  const featuredMeta = STAT_META[0];
  const FeaturedIcon = featuredMeta.icon;
  const secondaryStats = copyBn.reality.stats.slice(1);

  return (
    <SectionWrapper
      id="reality"
      bgVariant="transparent"
      className="relative bg-ink-velvet overflow-hidden flex flex-col pt-10 pb-12 md:pt-14 md:pb-16"
    >
      {/* Subtle atmospheric backdrop (clipped to prevent horizontal overflow) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        <div className="absolute inset-0 luxe-noise opacity-30 mix-blend-overlay" />
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-[14%] right-[-10%] w-[70vw] h-[70vw] max-w-[880px] max-h-[880px] bg-red-alert/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[8%] left-[-10%] w-[55vw] h-[55vw] max-w-[720px] max-h-[720px] bg-gold-royal/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full">
        {/* Compact Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-7 md:mb-9"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.7, ease: EASE_LUXE }
          }
        >
          <div className="flex justify-center mb-3.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-alert/10 border border-red-coral/30 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-red-coral"
              />
              <span className="text-xs font-bold text-red-coral font-hind-siliguri tracking-normal">
                নীরব বাস্তবতা
              </span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white-pure font-hind-siliguri leading-[1.28]">
            <span>{leadHeading}</span>{" "}
            {accentHeading && (
              <span className="text-red-coral">{accentHeading}</span>
            )}
          </h2>
        </motion.div>

        {/* Unified Editorial Reality Glass Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.75, ease: EASE_LUXE }
          }
        >
          <SpotlightCard
            spotlightColor="rgba(212, 160, 23, 0.14)"
            className="rounded-2xl md:rounded-3xl luxe-glass !border-gold-royal/25 overflow-hidden shadow-[0_20px_50px_rgba(6,24,18,0.5)]"
          >
            <BorderBeam tone="gold" />

            <div className="relative z-10">
              {/* Top Featured Stat Strip */}
              {featuredStat && (
                <div className="p-5 sm:p-6 border-b border-white-pure/10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
                    <div className="lg:col-span-5 min-w-0 flex flex-col items-start">
                      <div className="inline-flex items-center gap-2 mb-2.5 px-2.5 py-1 rounded-full bg-[#15261F] border border-gold-royal/25">
                        <span
                          aria-hidden="true"
                          className="w-5 h-5 rounded-full bg-red-alert/15 border border-red-coral/35 flex items-center justify-center text-red-coral shrink-0"
                        >
                          <FeaturedIcon
                            className="w-3 h-3"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="text-xs font-semibold text-ink-on-dark-muted font-hind-siliguri tracking-normal">
                          {featuredMeta.category}
                        </span>
                      </div>

                      <div className="w-full min-w-0 text-3xl sm:text-4xl md:text-5xl font-black font-hind-siliguri text-red-coral leading-[1.15] tabular-nums">
                        <NumberTicker
                          displayText={featuredStat.number}
                          duration={1800}
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7 min-w-0 lg:border-l lg:border-white-pure/10 lg:pl-6">
                      <p className="text-base sm:text-lg text-ink-on-dark font-noto-bengali leading-[1.7]">
                        {featuredStat.label}
                      </p>
                      {featuredStat.source && (
                        <span className="inline-block mt-2 text-xs font-semibold text-gold-glow/90 font-hind-siliguri">
                          সূত্র: {featuredStat.source}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Middle 4-Column Stat Strip */}
              <ul className="grid grid-cols-2 lg:grid-cols-4 m-0 p-0 list-none">
                {secondaryStats.map((stat, offset) => {
                  const index = offset + 1;
                  const meta = STAT_META[index] ?? STAT_META[0];
                  const StatIcon = meta.icon;
                  const isTopMobileRow = offset < 2;

                  return (
                    <li
                      key={`${meta.category}-${index}`}
                      className={[
                        "p-4 sm:p-5 min-w-0 flex flex-col justify-between",
                        "odd:border-r lg:border-r lg:last:border-r-0 border-white-pure/10",
                        isTopMobileRow
                          ? "border-b lg:border-b-0 border-white-pure/10"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-semibold text-ink-on-dark-muted font-hind-siliguri tracking-normal">
                            {meta.category}
                          </span>
                          <span
                            aria-hidden="true"
                            className="w-7 h-7 rounded-lg bg-red-alert/15 border border-red-coral/30 flex items-center justify-center text-red-coral shrink-0"
                          >
                            <StatIcon
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <div className="w-full min-w-0 text-2xl sm:text-3xl md:text-[2rem] font-black font-hind-siliguri text-red-coral leading-[1.15] tabular-nums mb-2.5">
                          <NumberTicker
                            displayText={stat.number}
                            duration={1800}
                          />
                        </div>
                      </div>

                      <div>
                        <p className="text-sm sm:text-[15px] text-ink-on-dark font-noto-bengali leading-[1.65]">
                          {stat.label}
                        </p>
                        {stat.source && (
                          <span className="inline-block mt-2 text-xs font-semibold text-gold-glow/85 font-hind-siliguri">
                            সূত্র: {stat.source}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Bottom Inline Manifesto Footer */}
              <div className="border-t border-gold-royal/20 bg-[radial-gradient(ellipse_at_center,rgba(212,160,23,0.08)_0%,transparent_75%)] px-5 py-5 sm:px-8 sm:py-6 text-center">
                <div className="flex justify-center mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15261F] border border-gold-royal/30">
                    <Quote
                      className="w-3 h-3 text-gold-glow shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold text-gold-glow font-hind-siliguri tracking-normal">
                      সত্যের উপলব্ধি
                    </span>
                  </span>
                </div>

                <figure className="m-0 max-w-3xl mx-auto">
                  <blockquote className="m-0">
                    <h3 className="m-0 font-hind-siliguri">
                      <span className="block text-base sm:text-lg md:text-xl font-semibold text-ink-on-dark font-hind-siliguri leading-[1.55]">
                        {leadQuote}
                      </span>
                      {accentQuote && (
                        <span className="block text-lg sm:text-2xl md:text-[1.65rem] font-bold text-gold-gradient font-hind-siliguri leading-[1.45] mt-1.5">
                          {accentQuote}
                        </span>
                      )}
                    </h3>
                  </blockquote>
                </figure>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Smooth editorial transition into AnimatedReviews (#reviews) */}
        <LuxeDivider
          tone="gold"
          size="sm"
          className="mt-8 md:mt-10 mb-0 opacity-75"
        />
      </div>
    </SectionWrapper>
  );
}
