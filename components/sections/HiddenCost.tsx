"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Receipt } from "lucide-react";
import { BorderBeam, SectionWrapper, SpotlightCard } from "@/components/ui";
import { copyBn } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

const MATH_BOXES = copyBn.hiddenCost.mathBoxes;

export function HiddenCost() {
  return (
    <SectionWrapper
      id="hidden-cost"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-emerald-abyss)_0%,var(--color-ink-velvet)_100%)] py-14 md:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise opacity-30 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-[15%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-gold-royal/8 rounded-full blur-[130px] pointer-events-none"
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: EASE_LUXE }}
      >
        {/* Kicker pill */}
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full luxe-glass border border-gold-royal/30">
            <Receipt className="w-3.5 h-3.5 text-gold-glow" aria-hidden="true" />
            <span className="text-xs font-bold text-gold-glow font-hind-siliguri tracking-normal">
              লুকানো খরচ
            </span>
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-white-pure mb-6 font-hind-siliguri leading-[1.28]">
          <span className="block">সিগারেটের দাম,</span>
          <span className="block text-gold-gradient mt-1">
            শুধু সিগারেটের দাম নয়।
          </span>
        </h2>

        {/* Body */}
        <div className="text-center text-base sm:text-lg text-ink-on-dark font-noto-bengali leading-[1.8] max-w-[54ch] mx-auto mb-8 space-y-1">
          <p>৫০ টাকার সিগারেট কিনতে দোকানে যেতে হয় ৫ বার।</p>
          <p>আর দোকানে যাওয়া মানেই — চা। নাস্তা। আড্ডা।</p>
          <p className="text-ink-on-dark-muted">
            প্রতিটি যাওয়ার সাথে জুড়ে যায় আরও কিছু খরচ।
          </p>
        </div>

        {/* 3 Math Boxes */}
        <SpotlightCard
          spotlightColor="rgba(212, 160, 23, 0.14)"
          className="rounded-3xl luxe-glass border border-gold-royal/30 p-5 sm:p-8 shadow-[0_20px_48px_rgba(6,24,18,0.55)]"
        >
          <BorderBeam tone="gold" className="opacity-60" />

          <div className="relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MATH_BOXES.map((box, index) => {
                const highlight = index === MATH_BOXES.length - 1;
                return (
                  <div
                    key={box.label}
                    className={[
                      "rounded-2xl p-5 text-center border transition-colors",
                      highlight
                        ? "bg-red-alert/15 border-red-coral/45 shadow-[0_0_24px_rgba(248,113,113,0.16)]"
                        : "bg-white-pure/[0.04] border-white-pure/15",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "block text-2xl sm:text-3xl font-bold font-hind-siliguri tabular-nums mb-1.5",
                        highlight ? "text-red-coral" : "text-gold-glow",
                      ].join(" ")}
                    >
                      {box.value}
                    </span>
                    <span className="block text-sm sm:text-base text-ink-on-dark font-noto-bengali">
                      {box.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Required Caption directly under math boxes */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
              <p className="text-xs sm:text-sm text-ink-on-dark-muted font-noto-bengali">
                উদাহরণ হিসাব: ৫ বার দোকানে যাওয়ার আনুষঙ্গিক খরচ মিলিয়ে
              </p>
              <a
                href="#price-comparison"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-gold-glow hover:underline font-hind-siliguri"
              >
                <span>{copyBn.hiddenCost.calculatorLinkLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Closing lines */}
            <div className="mt-7 pt-6 border-t border-gold-royal/20 text-center space-y-4 font-noto-bengali text-base sm:text-lg leading-[1.8] text-ink-on-dark max-w-[58ch] mx-auto">
              <div className="space-y-1">
                <p className="text-ink-on-dark-muted">তাই হিসাবটা এমন দাঁড়ায় —</p>
                <p className="font-bold text-gold-glow text-lg sm:text-xl font-hind-siliguri">
                  ৫০ টাকার নেশা। ১০০ টাকার খরচ।
                </p>
                <p>প্রতিদিন হলে মাসে প্রায় ৩,০০০ টাকা। বছরে প্রায় ৩৬,৫০০ টাকা।</p>
                <p className="text-ink-on-dark-muted">
                  অথচ সিগারেটের খাতায় লেখা থাকে শুধু অর্ধেকটা।
                </p>
              </div>

              <div className="space-y-1 pt-1">
                <p>১০০ টাকা পকেটে নিয়ে বের হলে, খাওয়ার দিনে ১০০ টাকাই শেষ।</p>
                <p className="text-red-coral font-medium">কখনো ধারও হয়ে যায়।</p>
              </div>

              <div className="space-y-1 pt-1">
                <p>আর যেদিন খাওয়া হয় না — সেদিন আড্ডাটাও হয় না।</p>
                <p className="text-emerald-mint font-semibold">
                  ১০০ টাকা, ১০০ টাকাই থেকে যায়। টাকায় বরকত থাকে।
                </p>
              </div>

              <div className="pt-2">
                <p className="text-ink-on-dark-muted">নেশা ছাড়লে টাকা বাঁচে না।</p>
                <p className="text-2xl sm:text-3xl font-bold text-gold-gradient font-hind-siliguri mt-1">
                  টাকা থাকে।
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </SectionWrapper>
  );
}
