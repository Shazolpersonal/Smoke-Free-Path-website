"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Footprints, Sparkles, Wind } from "lucide-react";
import { LuxeBackground, SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

const APP_STYLES = [
  {
    icon: Wind,
    border: "border-blue-serenity/30 hover:border-blue-serenity/70",
    chip: "bg-blue-serenity/10 text-blue-serenity",
  },
  {
    icon: Sparkles,
    border: "border-gold-bronze/35 hover:border-gold-royal/80",
    chip: "bg-gold-royal/15 text-gold-bronze",
  },
  {
    icon: Footprints,
    border: "border-emerald-deep/30 hover:border-emerald-deep/70",
    chip: "bg-emerald-deep/10 text-emerald-deep",
  },
] as const;

export function WhatYouGet() {
  const { whatYouGet } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="what-you-get"
      bgVariant="transparent"
      background={<LuxeBackground variant="parchment" withNoise />}
      className="relative overflow-hidden !py-12 md:!py-16"
    >
      <motion.div
        className="relative z-10 max-w-5xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-deep text-center font-hind-siliguri leading-[1.28]">
          {whatYouGet.heading}
        </h2>

        {/* 3 Ordered App Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {whatYouGet.apps.map((app, index) => {
            const style = APP_STYLES[index] ?? APP_STYLES[0];
            const Icon = style.icon;
            return (
              <Link
                key={app.name}
                href={app.href}
                className={[
                  "group rounded-2xl bg-white-pure p-5 border-2 shadow-luxe-sm transition-all duration-300",
                  "hover:shadow-luxe-md hover:-translate-y-0.5 flex items-start gap-3.5 min-h-[44px]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal",
                  style.border,
                ].join(" ")}
              >
                <span
                  className={[
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    style.chip,
                  ].join(" ")}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-emerald-deep font-hind-siliguri leading-snug group-hover:text-gold-bronze transition-colors">
                    {app.name}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted font-noto-bengali leading-[1.6] mt-1">
                    {app.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 1-line Book + Audio + PDF + CTA & 1-line Platform Notice */}
        <div className="rounded-2xl bg-white-pure/95 border border-gold-royal/30 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-luxe-sm">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden sm:inline-flex w-10 h-10 rounded-xl bg-emerald-deep/10 text-emerald-deep items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base sm:text-lg font-bold text-emerald-deep font-hind-siliguri">
                {whatYouGet.bookLine}
              </p>
              <p className="text-sm text-ink-muted font-noto-bengali mt-0.5">
                {whatYouGet.platformNotice}
              </p>
            </div>
          </div>

          <Link
            href={whatYouGet.bookCta.href}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-deep text-white-pure font-bold text-sm sm:text-base font-hind-siliguri hover:bg-emerald-bright transition-colors shrink-0"
          >
            {whatYouGet.bookCta.label}
          </Link>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
