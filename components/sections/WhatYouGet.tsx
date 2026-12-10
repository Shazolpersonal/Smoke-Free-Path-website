"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { BookOpen, Footprints, Sparkles, Wind } from "lucide-react";
import { LuxeBackground, SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

/**
 * অ্যাপ showcase — প্রতিটি কার্ডে অ্যাপের আসল স্ক্রিনশট (public/images/apps/)।
 * ছবিগুলো আসল স্ক্রিনের মাঝের অংশের ক্রপ, webp-তে ছোট করা।
 * পদক্ষেপের হোম স্ক্রিনে পুরনো ইন-অ্যাপ নাম দেখা যায় বলে SOS স্ক্রিন নেওয়া হয়েছে।
 */
const APP_SHOWCASE = [
  {
    icon: Wind,
    border: "border-blue-serenity/30 hover:border-blue-serenity/70",
    chip: "bg-blue-serenity/10 text-blue-serenity",
    video: "/videos/muhurto-breath.mp4",
    poster: "/videos/muhurto-breath-poster.jpg",
    image: {
      src: "/images/apps/muhurto-breath-session.svg",
      width: 600,
      height: 800,
      alt: "মুহূর্ত ব্রেথ অ্যাপের আসল স্ক্রিন — বক্স ব্রিদিং সেশনে নীল শ্বাসের বৃত্তে লেখা “শ্বাস নিন”",
      caption: "শ্বাসের সেশন",
    },
  },
  {
    icon: Sparkles,
    border: "border-gold-bronze/35 hover:border-gold-royal/80",
    chip: "bg-gold-royal/15 text-gold-bronze",
    video: "/videos/369.mp4",
    poster: "/videos/369-poster.jpg",
    image: {
      src: "/images/apps/app-369-home.svg",
      width: 576,
      height: 768,
      alt: "৩৬৯ ধোঁয়া-মুক্ত পথ অ্যাপের আসল হোম স্ক্রিন — ৪১ দিনের বৃত্ত, সকাল ও দুপুরের অ্যাফার্মেশন লেখার কার্ড",
      caption: "সকাল, দুপুর ও রাতের লেখা",
    },
  },
  {
    icon: Footprints,
    border: "border-emerald-deep/30 hover:border-emerald-deep/70",
    chip: "bg-emerald-deep/10 text-emerald-deep",
    video: "/videos/podokkhep.mp4",
    poster: "/videos/podokkhep-poster.jpg",
    image: {
      src: "/images/apps/podokkhep-sos.svg",
      width: 600,
      height: 800,
      alt: "পদক্ষেপ ধোঁয়া-মুক্ত পথ অ্যাপের আসল স্ক্রিন — হঠাৎ ধূমপানের তীব্র ইচ্ছে হলে লাল SOS জরুরি সাহায্য বাটন",
      caption: "জরুরি মুহূর্তে SOS সাহায্য",
    },
  },
] as const;

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_LUXE },
  },
};

export function WhatYouGet() {
  const { whatYouGet } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="what-you-get"
      bgVariant="transparent"
      background={<LuxeBackground variant="price-dark" withNoise />}
      className="relative overflow-hidden !py-12 md:!py-16"
    >
      <motion.div
        className="relative z-10 max-w-5xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white-pure text-center font-hind-siliguri leading-[1.28]">
          {whatYouGet.heading}
        </h2>

        {/* fallback লাইন — copy দল চূড়ান্ত করলে content থেকে আসবে */}
        <p className="md:hidden text-sm text-ink-on-dark-muted text-center font-noto-bengali -mt-3">
          পাশে আরও দুটি অ্যাপ আছে
        </p>

        {/* ৩টি অ্যাপ কার্ড — মোবাইলে swipe, ডেস্কটপে গ্রিড */}
        <motion.div
          className="sfp-swipe-row flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {whatYouGet.apps.map((app, index) => {
            const style = APP_SHOWCASE[index] ?? APP_SHOWCASE[0];
            const Icon = style.icon;
            return (
              <motion.div
                key={app.name}
                variants={staggerItem}
                className="min-w-[82%] sm:min-w-[46%] md:min-w-0 snap-center"
              >
                <div
                  className={[
                    "group flex h-full flex-col overflow-hidden rounded-2xl bg-white-pure border shadow-luxe-sm transition-all duration-300",
                    "hover:shadow-luxe-md",
                    style.border,
                  ].join(" ")}
                >
                  <span className="relative block overflow-hidden bg-emerald-abyss">
                    <video
                      src={style.video}
                      poster={style.poster}
                      controls
                      preload="none"
                      playsInline
                      aria-label={`${app.name} — ভিডিও পরিচিতি`}
                      className="aspect-[9/16] max-h-[520px] w-full object-cover"
                    />
                    <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-emerald-abyss/85 px-3 py-1 font-hind-siliguri text-xs font-bold text-gold-glow backdrop-blur-sm">
                      ▶ ভিডিও দেখুন
                    </span>
                  </span>

                  <Link href={app.href} className="flex items-start gap-3.5 p-5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal">
                    <span
                      className={[
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                        style.chip,
                      ].join(" ")}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <h3 className="text-lg font-bold text-emerald-deep font-hind-siliguri leading-snug group-hover:text-gold-bronze transition-colors">
                        {app.name}
                      </h3>
                      <span className="block text-sm sm:text-base text-ink-muted font-noto-bengali leading-[1.6] mt-1">
                        {app.description}
                      </span>
                    </span>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* 1-line Book + Audio + PDF + CTA & 1-line Platform Notice */}
        <div className="rounded-2xl bg-white-pure/95 border border-white-pure/10 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-luxe-sm">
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
