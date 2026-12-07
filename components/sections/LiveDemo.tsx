"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Footprints, Smartphone, Sparkles, Wind } from "lucide-react";
import { BorderBeam, SectionWrapper, Tilt3DCard } from "@/components/ui";
import { BookPreviewReader } from "@/components/book/BookPreviewReader";
import { copyBn } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

type AppKey = "breath" | "369" | "steps";

const APP_CARDS: ReadonlyArray<{
  key: AppKey;
  title: string;
  tagline: string;
  description: string;
  icon: typeof Wind;
  accentClass: string;
  chipClass: string;
}> = [
  {
    key: "breath",
    title: "মুহূর্ত ব্রেথ",
    tagline: "তাৎক্ষণিক প্রশান্তি",
    description:
      "নেশার তীব্র টান এলে ৪-৪-৫ নিয়মসহ ১২টি বৈজ্ঞানিক শ্বাস-প্রশ্বাসের কৌশলে ৩ মিনিটে মন শান্ত করে।",
    icon: Wind,
    accentClass: "border-blue-serenity/30 hover:border-blue-serenity/60",
    chipClass: "bg-blue-serenity/10 text-blue-serenity",
  },
  {
    key: "369",
    title: "৩৬৯ ধোঁয়া-মুক্ত পথ",
    tagline: "আধ্যাত্মিক ও মানসিক রূপান্তর",
    description:
      "সকালে ৩, দুপুরে ৬ ও রাতে ৯ বার নিয়ত, জিকির ও অনুপ্রেরণায় অবচেতন মনের অভ্যাস বদলায়।",
    icon: Sparkles,
    accentClass: "border-gold-bronze/35 hover:border-gold-royal/70",
    chipClass: "bg-gold-royal/15 text-gold-bronze",
  },
  {
    key: "steps",
    title: "পদক্ষেপ ধোঁয়া-মুক্ত পথ",
    tagline: "৪১ দিনের রোডম্যাপ ও SOS",
    description:
      "৪১ দিনের ধাপে ধাপে যাত্রা, সাশ্রয় হওয়া টাকার হিসাব, যোদ্ধার ডায়েরি ও জরুরি SOS উদ্ধার গাইড।",
    icon: Footprints,
    accentClass: "border-emerald-deep/30 hover:border-emerald-deep/60",
    chipClass: "bg-emerald-deep/10 text-emerald-deep",
  },
];

/**
 * LiveDemo — Main Live Book/Audiobook/SOS preview paired beside 3 clean
 * text-only Android App cards.
 */
export function LiveDemo() {
  const [highlightedApp, setHighlightedApp] = useState<AppKey | null>(null);

  // Support #live-demo?app=... anchor links from ThreePillars AppCards
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash.includes("app=")) return;

      if (hash.includes("app=breath")) setHighlightedApp("breath");
      else if (hash.includes("app=369")) setHighlightedApp("369");
      else if (hash.includes("app=steps")) setHighlightedApp("steps");

      document
        .getElementById("live-demo-apps")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <SectionWrapper
      id="live-demo"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-cream-deep)_0%,var(--color-cream-parchment)_100%)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise-light pointer-events-none"
      />

      {/* Section Heading */}
      <motion.div
        className="relative z-10 text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.75, ease: EASE_LUXE }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-emerald-deep mb-4 font-hind-siliguri leading-[1.25]">
          {copyBn.liveDemo.heading}
        </h2>
        <p className="text-base md:text-xl text-ink-muted font-noto-bengali max-w-[62ch] mx-auto leading-[1.75]">
          {copyBn.liveDemo.subtext}
        </p>
      </motion.div>

      {/* Main Live Book Preview + 3 Separate App Cards beside it */}
      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Main Demo: Live Book, Audiobook & SOS Preview */}
        <div id="book-preview" className="xl:col-span-8 space-y-5 min-w-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-deep/10 border border-emerald-deep/20 text-emerald-deep text-xs font-bold font-hind-siliguri mb-2">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                লাইভ বই, অডিওবুক ও SOS ট্রায়াল
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-emerald-deep font-hind-siliguri leading-snug">
                এখনই বইটির প্রথম অংশ পড়ুন, শুনুন ও SOS ঘড়ি ব্যবহার করুন
              </h3>
              <p className="text-base text-ink-muted font-noto-bengali mt-1.5 leading-[1.7]">
                বই পরিচিতি + অধ্যায় ১, ২, ৩ + SOS ৩-মিনিট জরুরি উদ্ধার সম্পূর্ণ ফ্রি ব্যবহার করে দেখুন।
              </p>
            </div>

            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl border border-emerald-deep/30 bg-white-pure text-emerald-deep font-bold text-sm md:text-base font-hind-siliguri hover:bg-emerald-deep hover:text-white-pure transition-colors self-start md:self-auto shrink-0"
            >
              <span>পূর্ণ স্ক্রিন পেজে পড়ুন</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <BookPreviewReader mode="compact" />
        </div>

        {/* Beside it: 3 Separate App Demo Cards (clean text-only cards) */}
        <aside
          id="live-demo-apps"
          aria-label="বান্ডেলের ৩টি Android অ্যাপ"
          className="xl:col-span-4 space-y-4 min-w-0"
        >
          <div className="mb-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-royal/15 border border-gold-bronze/30 text-gold-bronze text-xs font-bold font-hind-siliguri mb-2">
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              বান্ডেলের ৩টি Android অ্যাপ
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-emerald-deep font-hind-siliguri leading-snug">
              প্রতিটি মুহূর্তের জন্য আলাদা ৩টি অ্যাপ
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-1 gap-4">
            {APP_CARDS.map((app, index) => {
              const Icon = app.icon;
              const isHighlighted = highlightedApp === app.key;

              return (
                <Tilt3DCard key={app.key} maxTilt={3} className="rounded-2xl">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: EASE_LUXE,
                    }}
                    className={[
                      "relative h-full rounded-2xl p-5 bg-white-pure border-2 shadow-luxe-sm transition-all duration-300",
                      app.accentClass,
                      isHighlighted
                        ? "ring-2 ring-gold-royal shadow-luxe-lg"
                        : "hover:shadow-luxe-md",
                    ].join(" ")}
                  >
                    {isHighlighted && <BorderBeam tone="gold" />}
                    <div className="flex items-start gap-3.5">
                      <div
                        className={[
                          "w-11 h-11 rounded-xl flex items-center justify-center shrink-0",
                          app.chipClass,
                        ].join(" ")}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span
                          className={[
                            "inline-block text-xs font-bold px-2.5 py-0.5 rounded-full font-hind-siliguri mb-1.5",
                            app.chipClass,
                          ].join(" ")}
                        >
                          {app.tagline}
                        </span>
                        <h4 className="text-lg font-bold text-emerald-deep font-hind-siliguri leading-snug">
                          {app.title}
                        </h4>
                        <p className="text-sm sm:text-base text-ink-muted font-noto-bengali leading-[1.65] mt-1.5">
                          {app.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </Tilt3DCard>
              );
            })}
          </div>

          <div className="rounded-2xl bg-white-pure/90 border border-emerald-deep/15 p-4 text-sm text-charcoal/90 font-noto-bengali leading-[1.7] space-y-1">
            <p className="font-semibold text-emerald-deep">
              অ্যাপ ৩টি শুধু Android-এ চলে।
            </p>
            <p>বই ও অডিও iPhone ও কম্পিউটারেও চলে।</p>
            <Link
              href="/install-guide"
              className="inline-flex items-center gap-1.5 pt-1 font-bold text-emerald-deep hover:text-gold-bronze transition-colors font-hind-siliguri"
            >
              <span>ইনস্টল ও ব্যবহার গাইড দেখুন</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </aside>
      </div>
    </SectionWrapper>
  );
}
