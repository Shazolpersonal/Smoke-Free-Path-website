"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Smartphone } from "lucide-react";
import { SectionWrapper, Tilt3DCard } from "@/components/ui";
import { BookPreviewReader } from "@/components/book/BookPreviewReader";
import { copyBn } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

type DemoTab = "book" | "apps";

/**
 * LiveDemo — morphing segmented preview between the Live Book/Audiobook/SOS
 * trial and the 3 Android app visual demos.
 */
export function LiveDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("book");

  // Support #live-demo?app=... anchor links from ThreePillars AppCards
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash.includes("app=")) {
        setActiveTab("apps");
        document
          .getElementById("live-demo")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const demos = [
    {
      title: "মুহূর্ত ব্রেথ",
      description: "তাৎক্ষণিক শান্তির কৌশল",
      poster: "/demos/app-1-poster.svg",
      alt:
        "মুহূর্ত ব্রেথ অ্যাপ পোস্টার — ২১ সেকেন্ডের শ্বাস-প্রশ্বাস ব্যায়াম, যখন তলব আসে তখন ব্যবহারের জন্য।",
    },
    {
      title: "ধোঁয়া-মুক্ত পথ: পদক্ষেপ",
      description: "৪১ দিনের যাত্রা ও জরুরি SOS",
      poster: "/demos/app-2-poster.svg",
      alt:
        "পদক্ষেপ অ্যাপ পোস্টার — ৪১ দিনের সূর্যোদয় পথ, দৈনিক চ্যালেঞ্জ ও প্রগতি ট্র্যাকার।",
    },
    {
      title: "ধোঁয়া-মুক্ত পথ: ৩৬৯",
      description: "আধ্যাত্মিক ও মানসিক রূপান্তর",
      poster: "/demos/app-3-poster.svg",
      alt:
        "৩৬৯ অ্যাপ পোস্টার — টেসলার ৩৬৯ মেথড অনুসারে ৩ বার সকালে, ৬ বার দুপুরে, ৯ বার রাতে জিকিরের ভিজ্যুয়াল।",
    },
  ];

  const tabs: ReadonlyArray<{
    id: DemoTab;
    label: string;
    icon: typeof BookOpen;
  }> = [
    {
      id: "book",
      label: "লাইভ বই, অডিও ও SOS প্রিভিউ (ফ্রি)",
      icon: BookOpen,
    },
    {
      id: "apps",
      label: "৩টি Android অ্যাপ প্রিভিউ",
      icon: Smartphone,
    },
  ];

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

      {/* Morphing Segmented Pill Tabs (layoutId) */}
      <div className="relative z-10 flex justify-center mb-10">
        <div
          role="tablist"
          aria-label="প্রিভিউ মোড নির্বাচন"
          className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-white-pure/90 border border-gold-royal/30 shadow-luxe-md backdrop-blur-md"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={[
                  "relative px-4 sm:px-6 py-2.5 min-h-[44px] rounded-xl text-sm md:text-base font-bold font-hind-siliguri transition-colors duration-300 flex items-center gap-2",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal",
                  active ? "text-white-pure" : "text-ink-muted hover:text-emerald-deep",
                ].join(" ")}
              >
                {active && (
                  <motion.span
                    layoutId="live-demo-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-deep to-emerald-bright shadow-md"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth AnimatePresence Cross-fade + Slide Tab Panel */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === "book" ? (
            <motion.div
              key="tab-book"
              id="book-preview"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_LUXE }}
              className="space-y-6"
            >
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl border border-emerald-deep/30 bg-white-pure text-emerald-deep font-bold text-sm md:text-base font-hind-siliguri hover:bg-emerald-deep hover:text-white-pure transition-colors self-start md:self-auto"
                >
                  <span>আলাদা পেজে পড়ুন (/book)</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <BookPreviewReader mode="compact" />
            </motion.div>
          ) : (
            <motion.div
              key="tab-apps"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_LUXE }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {demos.map((demo, index) => (
                  <Tilt3DCard key={demo.title} className="rounded-2xl">
                    <motion.div
                      className={[
                        "relative h-full rounded-2xl overflow-hidden",
                        "bg-white-pure",
                        "border border-gold-royal/25",
                        "shadow-luxe-md",
                        "transition-colors duration-500",
                        "hover:shadow-luxe-lg hover:border-gold-royal/45",
                      ].join(" ")}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: index * 0.08, ease: EASE_LUXE }}
                    >
                      {/* Gold top bar */}
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-soft/0 via-gold-royal to-gold-soft/0 z-20"
                      />

                      <div className="relative aspect-[9/16] bg-charcoal/5">
                        <Image
                          src={demo.poster}
                          alt={demo.alt}
                          width={1080}
                          height={1920}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="absolute inset-0 w-full h-full object-cover"
                          priority={index === 0}
                          unoptimized
                        />

                        <div
                          className={[
                            "absolute top-3 right-3 z-10",
                            "bg-[linear-gradient(135deg,var(--color-gold-glow)_0%,var(--color-gold-royal)_100%)]",
                            "text-charcoal text-xs font-bold px-3 py-1 rounded-full",
                            "font-hind-siliguri shadow-gold-glow-soft",
                          ].join(" ")}
                          aria-hidden="true"
                        >
                          ভিডিও শীঘ্রই
                        </div>
                      </div>

                      <div className="p-5 bg-white-pure relative">
                        <h3 className="text-lg font-bold text-emerald-deep mb-1.5 font-hind-siliguri">
                          {demo.title}
                        </h3>
                        <p className="text-base text-ink-muted font-noto-bengali leading-[1.65]">
                          {demo.description}
                        </p>
                      </div>
                    </motion.div>
                  </Tilt3DCard>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
