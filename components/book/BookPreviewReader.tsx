"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  BookOpen,
  Headphones,
  Lock,
  Maximize2,
  ShieldAlert,
  Sparkles,
  Sun,
  Moon,
  ScrollText,
  ArrowRight,
  Check,
} from "lucide-react";
import {
  BOOK_PREVIEW_CHAPTERS,
  BOOK_PREVIEW_META,
  LOCKED_BOOK_CHAPTERS,
} from "@/content";
import { BorderBeam } from "@/components/ui";
import { toBnNumberString } from "@/components/ui/MotionPrimitives";
import { BUNDLE_PRICE } from "@/lib/config";
import { EASE_LUXE } from "@/lib/motion";
import { ChapterAudioPlayer, type ReaderTheme } from "./ChapterAudioPlayer";
import { BookMarkdown } from "./BookMarkdown";
import { SosTimerWidget } from "./SosTimerWidget";
import { reportButtonEvent } from "@/lib/tracking";
import { orderWhatsAppUrl, giftWhatsAppUrl, questionWhatsAppUrl } from "@/lib/whatsapp";
import { GATE_LINE, REFUND_LINE } from "@/lib/site-copy";

interface BookPreviewReaderProps {
  mode?: "compact" | "full";
}

type FontSizeOption = "sm" | "md" | "lg";

const THEME_CONTAINER: Record<
  ReaderTheme,
  {
    shell: string;
    sidebar: string;
    content: string;
    toolbar: string;
    iconBox: string;
    activeTab: string;
    idleTab: string;
    lockedTab: string;
    idleControl: string;
    primaryAction: string;
    freeBadgeIdle: string;
    freeBadgeActive: string;
    sosBadgeIdle: string;
    sosBadgeActive: string;
    sosEyebrow: string;
    paywall: string;
    muted: string;
  }
> = {
  light: {
    shell: "bg-[#FAF7F0] border-[#D8C7A8]/70 text-[#1A2332]",
    sidebar: "bg-[#F8F5EC] border-[#D9E0E6]",
    content: "bg-white border-[#D9E0E6]",
    toolbar: "bg-white/95 border-[#D9E0E6]",
    iconBox: "bg-[#0F5132]/10 text-[#0F5132]",
    activeTab: "bg-[#0F5132] text-[#FAFAF7] border-[#0F5132] shadow-sm",
    idleTab:
      "bg-white text-[#1A2332] border-[#D9E0E6] hover:border-[#0F5132]/50",
    lockedTab:
      "bg-[#F8F5EC] text-[#4A524D] border-[#D9E0E6] hover:border-[#8A6408]/60",
    idleControl: "text-[#4A524D] hover:text-[#1A2332] hover:bg-[#F8F5EC]",
    primaryAction: "bg-[#0F5132] text-[#FAFAF7] hover:bg-[#166534]",
    freeBadgeIdle: "bg-[#0F5132]/10 text-[#0F5132]",
    freeBadgeActive: "bg-white/20 text-[#FAFAF7]",
    sosBadgeIdle: "bg-[#FEF2F2] text-[#991B1B]",
    sosBadgeActive: "bg-white/20 text-[#FAFAF7]",
    sosEyebrow: "bg-[#FEF2F2] text-[#991B1B] border border-[#991B1B]/25",
    paywall:
      "bg-gradient-to-br from-[#0F5132] to-[#061812] text-[#F3EFE6] border-[#D4A017]/50 backdrop-blur-xl",
    muted: "text-[#4A524D]",
  },
  dark: {
    shell: "bg-[#0B0D10] border-[#2A3646] text-[#F3EFE6]",
    sidebar: "bg-[#12171E] border-[#2A3646]",
    content: "bg-[#12171E] border-[#2A3646]",
    toolbar: "bg-[#12171E]/95 border-[#2A3646]",
    iconBox: "bg-[#2DD4BF]/15 text-[#2DD4BF]",
    activeTab: "bg-[#2DD4BF] text-[#0B0D10] border-[#2DD4BF] shadow-sm",
    idleTab:
      "bg-[#1A222C] text-[#F3EFE6] border-[#2A3646] hover:border-[#2DD4BF]/55",
    lockedTab:
      "bg-[#161C24] text-[#C8D1CC] border-[#2A3646] hover:border-[#F5C947]/55",
    idleControl: "text-[#C8D1CC] hover:text-[#F3EFE6] hover:bg-[#1A222C]",
    primaryAction: "bg-[#2DD4BF] text-[#0B0D10] hover:bg-[#34D399]",
    freeBadgeIdle: "bg-[#2DD4BF]/15 text-[#2DD4BF]",
    freeBadgeActive: "bg-[#0B0D10]/15 text-[#0B0D10]",
    sosBadgeIdle: "bg-[#EF4444]/15 text-[#FCA5A5]",
    sosBadgeActive: "bg-[#0B0D10]/15 text-[#0B0D10]",
    sosEyebrow: "bg-[#EF4444]/15 text-[#FCA5A5] border border-[#F87171]/35",
    paywall:
      "bg-gradient-to-br from-[#12171E] to-[#061812] text-[#F3EFE6] border-[#F5C947]/45 backdrop-blur-xl",
    muted: "text-[#C8D1CC]",
  },
  sepia: {
    shell: "bg-[#EFE4CE] border-[#C9B38C] text-[#36271C]",
    sidebar: "bg-[#F7EEDB] border-[#D8C7A8]",
    content: "bg-[#FAF3E3] border-[#D8C7A8]",
    toolbar: "bg-[#F7EEDB]/95 border-[#D8C7A8]",
    iconBox: "bg-[#215732]/12 text-[#215732]",
    activeTab: "bg-[#215732] text-[#FAF3E3] border-[#215732] shadow-sm",
    idleTab:
      "bg-[#FAF3E3] text-[#36271C] border-[#D8C7A8] hover:border-[#215732]/50",
    lockedTab:
      "bg-[#EDE0C6] text-[#5C4738] border-[#D8C7A8] hover:border-[#8A5A20]/55",
    idleControl: "text-[#5C4738] hover:text-[#36271C] hover:bg-[#EDE0C6]",
    primaryAction: "bg-[#215732] text-[#FAF3E3] hover:bg-[#2F6E42]",
    freeBadgeIdle: "bg-[#215732]/12 text-[#215732]",
    freeBadgeActive: "bg-white/20 text-[#FAF3E3]",
    sosBadgeIdle: "bg-[#F7E1E1] text-[#8B1E1E]",
    sosBadgeActive: "bg-white/20 text-[#FAF3E3]",
    sosEyebrow: "bg-[#F7E1E1] text-[#8B1E1E] border border-[#9E2A2B]/30",
    paywall:
      "bg-gradient-to-br from-[#215732] to-[#112B19] text-[#FAF3E3] border-[#D4A017]/50 backdrop-blur-xl",
    muted: "text-[#5C4738]",
  },
};

const FONT_SIZE_CLASS: Record<FontSizeOption, string> = {
  sm: "text-[16px] leading-[1.82]",
  md: "text-[17.5px] md:text-[18px] leading-[1.85]",
  lg: "text-[19px] md:text-[20px] leading-[1.88]",
};

function CompactReadingProgress({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0F5132] via-[#1E6091] to-[#D4A017]"
    />
  );
}

function FullReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0F5132] via-[#1E6091] to-[#D4A017]"
    />
  );
}

export function BookPreviewReader({ mode = "full" }: BookPreviewReaderProps) {
  const [activeId, setActiveId] = useState<string>("ch-00");
  const [theme, setTheme] = useState<ReaderTheme>("light");
  const [fontSize, setFontSize] = useState<FontSizeOption>("md");

  const compactScrollRef = useRef<HTMLDivElement>(null);

  const styles = THEME_CONTAINER[theme];
  const activeChapter = BOOK_PREVIEW_CHAPTERS.find((c) => c.id === activeId);
  const activeLocked = LOCKED_BOOK_CHAPTERS.find((c) => c.id === activeId);
  const isSos = activeId === "sos-guide";

  // Support direct /book#sos deep links by activating the SOS guide tab
  useEffect(() => {
    let timer: number | undefined;
    const syncSosHash = () => {
      if (window.location.hash === "#sos") {
        setActiveId("sos-guide");
        timer = window.setTimeout(() => {
          document.getElementById("sos")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 320);
      }
    };
    syncSosHash();
    window.addEventListener("hashchange", syncSosHash);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncSosHash);
    };
  }, []);

  const switchSection = (id: string) => {
    setActiveId(id);
    reportButtonEvent("chapter_start", id.slice(0, 24));
    if (mode === "compact" && compactScrollRef.current) {
      compactScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      className={`relative rounded-3xl border shadow-xl overflow-hidden transition-colors duration-300 ${styles.shell}`}
    >
      {/* Top Reader Toolbar + Scroll Reading Progress Bar */}
      <div
        className={`relative border-b px-4 py-3.5 md:px-6 flex flex-wrap items-center justify-between gap-3 transition-colors duration-300 ${styles.toolbar}`}
      >
        {/* Reading Progress Bar */}
        {mode === "compact" ? (
          <CompactReadingProgress containerRef={compactScrollRef} />
        ) : (
          <FullReadingProgress />
        )}

        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-none ${styles.iconBox}`}>
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block font-bold text-sm sm:text-base leading-[1.55] font-hind-siliguri truncate">
              {BOOK_PREVIEW_META.title} — ফ্রি ইন্টারঅ্যাক্টিভ প্রিভিউ
            </span>
            <span className={`block text-xs sm:text-sm leading-[1.55] font-noto-bengali truncate ${styles.muted}`}>
              পরিচিতি + অধ্যায় ১–৩ + SOS ৩ মিনিট গাইড ও অডিওবুক (অধ্যায় ৪–১৩ লকড)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Theme Switcher */}
          <div
            className="inline-flex items-center rounded-xl border border-current/15 p-1 gap-1"
            role="group"
            aria-label="রিডার থিম"
          >
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
                theme === "light" ? styles.activeTab : styles.idleControl
              }`}
              aria-label="লাইট থিম"
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">লাইট</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme("sepia")}
              className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
                theme === "sepia" ? styles.activeTab : styles.idleControl
              }`}
              aria-label="সেপিয়া থিম"
            >
              <ScrollText className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">সেপিয়া</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
                theme === "dark" ? styles.activeTab : styles.idleControl
              }`}
              aria-label="ডার্ক থিম"
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">ডার্ক</span>
            </button>
          </div>

          {/* Font Size Switcher */}
          <div
            className="inline-flex items-center rounded-xl border border-current/15 p-1 gap-1"
            role="group"
            aria-label="ফন্ট সাইজ"
          >
            {(
              [
                { id: "sm", label: "অ-" },
                { id: "md", label: "অ" },
                { id: "lg", label: "অ+" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontSize(opt.id)}
                className={`min-h-[44px] min-w-[44px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-bold font-hind-siliguri transition-all inline-flex items-center justify-center ${
                  fontSize === opt.id ? styles.activeTab : styles.idleControl
                }`}
                aria-label={`ফন্ট সাইজ ${opt.label}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {mode === "compact" && (
            <Link
              href="/book"
              className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-noto-bengali transition-colors ${styles.primaryAction}`}
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
              <span>পূর্ণ স্ক্রিনে পড়ুন</span>
            </Link>
          )}
        </div>
      </div>

      {/* Main Split Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-w-0">
        {/* Chapter List Sidebar */}
        <aside
          className={`lg:col-span-4 xl:col-span-3 min-w-0 border-b lg:border-b-0 lg:border-r p-3.5 md:p-4 transition-colors duration-300 ${styles.sidebar}`}
          aria-label="বইয়ের অধ্যায় সূচিপত্র"
        >
          <span className={`hidden lg:block text-xs leading-[1.55] font-bold mb-3 font-hind-siliguri ${styles.muted}`}>
            ফ্রি প্রিভিউ (পড়ুন ও শুনুন)
          </span>

          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {BOOK_PREVIEW_CHAPTERS.map((ch) => {
              const active = activeId === ch.id;
              return (
                <motion.button
                  key={ch.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => switchSection(ch.id)}
                  className={`flex-none lg:w-full min-h-[44px] text-left rounded-xl border px-3.5 py-2.5 transition-all ${
                    active ? styles.activeTab : styles.idleTab
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-hind-siliguri">
                      {ch.numberLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                        active ? styles.freeBadgeActive : styles.freeBadgeIdle
                      }`}
                    >
                      <Headphones className="w-3 h-3" aria-hidden="true" />
                      ফ্রি
                    </span>
                  </div>
                  <span className="block text-sm leading-[1.55] font-bold font-noto-bengali mt-1 line-clamp-1">
                    {ch.shortTitle}
                  </span>
                </motion.button>
              );
            })}

            {/* SOS 3-Minute Guide Tab */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => switchSection("sos-guide")}
              className={`flex-none lg:w-full min-h-[44px] text-left rounded-xl border px-3.5 py-2.5 transition-all ${
                isSos ? styles.activeTab : styles.idleTab
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold font-hind-siliguri">
                  জরুরি টুল
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                    isSos ? styles.sosBadgeActive : styles.sosBadgeIdle
                  }`}
                >
                  <ShieldAlert className="w-3 h-3" aria-hidden="true" />
                  SOS
                </span>
              </div>
              <span className="block text-sm leading-[1.55] font-bold font-noto-bengali mt-1 line-clamp-1">
                ৩ মিনিটের জরুরি উদ্ধার ও ঘড়ি
              </span>
            </motion.button>
          </div>

          {/* Locked Chapters Section */}
          <div className="mt-4 pt-3 border-t border-current/10">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className={`block text-xs leading-[1.55] font-bold font-hind-siliguri ${styles.muted}`}>
                সম্পূর্ণ বান্ডেলে আনলক (অধ্যায় ৪–১৩)
              </span>
              <Lock className={`w-3.5 h-3.5 flex-none ${styles.muted}`} aria-hidden="true" />
            </div>

            <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-1 lg:pb-0">
              {LOCKED_BOOK_CHAPTERS.map((ch) => {
                const active = activeId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => switchSection(ch.id)}
                    className={`flex-none lg:w-full min-h-[44px] text-left rounded-lg border px-3 py-2 text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${
                      active ? styles.activeTab : styles.lockedTab
                    }`}
                  >
                    <span className="truncate font-noto-bengali">
                      <strong>{ch.numberLabel}:</strong> {ch.title}
                    </span>
                    <Lock className="w-3.5 h-3.5 flex-none" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Reading Pane */}
        <div
          ref={compactScrollRef}
          className={`relative lg:col-span-8 xl:col-span-9 min-w-0 p-4 sm:p-6 md:p-8 lg:p-10 transition-[font-size] duration-200 ${
            mode === "compact" ? "max-h-[520px] md:max-h-[680px] overflow-y-auto" : ""
          } ${FONT_SIZE_CLASS[fontSize]}`}
        >
          <AnimatePresence mode="wait">
            {activeChapter && (
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_LUXE }}
                className="w-full max-w-[74ch] min-w-0 mx-auto space-y-6"
              >
                <ChapterAudioPlayer
                  key={activeChapter.audioSrc}
                  src={activeChapter.audioSrc}
                  title={activeChapter.audioTitle}
                  theme={theme}
                />

                <article
                  className={`w-full min-w-0 rounded-2xl border p-5 sm:p-8 md:p-10 transition-colors duration-300 ${styles.content}`}
                >
                  <BookMarkdown markdown={activeChapter.markdown} theme={theme} />
                </article>

                {activeChapter.id === "ch-00" && (
                  <section
                    aria-label="সম্পূর্ণ প্যাকেজ অর্ডার"
                    className={`relative rounded-2xl border p-6 sm:p-8 text-center overflow-hidden ${styles.paywall}`}
                  >
                    <BorderBeam tone="gold" />
                    <div className="relative z-10 space-y-4">
                      <h3 className="text-xl md:text-2xl font-bold font-hind-siliguri leading-[1.4]">
                        শপথটা নিলেন — এবার পথটা হাতে নিন
                      </h3>
                      <p className="text-base font-noto-bengali leading-[1.75]">
                        সম্পূর্ণ প্যাকেজ একবারই ৳{toBnNumberString(BUNDLE_PRICE, false)} — পুরো বই, ৪১ দিনের ডায়েরি, ৩৫টি অডিও, PDF ও ৩টি অ্যাপ। মাসিক চার্জ নেই।
                      </p>
                      <p className="text-sm sm:text-base font-noto-bengali leading-[1.75] opacity-90">
                        {REFUND_LINE}। আবেদন WhatsApp-এও করা যাবে।
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
                        <Link
                          href={orderWhatsAppUrl("বই")}
                          data-place="বই-পড়া-অর্ডার"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gold-royal text-charcoal font-bold text-base font-noto-bengali hover:bg-gold-soft transition-colors"
                        >
                          <span>WhatsApp-এ অর্ডার করুন — ৳{toBnNumberString(BUNDLE_PRICE, false)}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <Link
                          href={questionWhatsAppUrl("বই")}
                          data-place="বই-পড়া-প্রশ্ন"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-gold-royal/50 font-bold text-sm sm:text-base font-noto-bengali hover:bg-white/10 transition-colors"
                        >
                          আগে প্রশ্ন করুন
                        </Link>
                      </div>
                      <p className="text-sm font-noto-bengali opacity-80">
                        {GATE_LINE} প্রশ্ন করলেই কিনতে হবে না। চাইলে পরের ফ্রি অধ্যায় পড়ে তারপর সিদ্ধান্ত নিন।
                      </p>
                    </div>
                  </section>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {activeChapter.id === "ch-03" ? (
                    <button
                      type="button"
                      onClick={() => switchSection("sos-guide")}
                      className={`min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm sm:text-base font-noto-bengali transition-colors ${styles.primaryAction}`}
                    >
                      <span>পরবর্তী: SOS ৩ মিনিট গাইড ও ঘড়ি দেখুন</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const idx = BOOK_PREVIEW_CHAPTERS.findIndex(
                          (c) => c.id === activeChapter.id,
                        );
                        const next = BOOK_PREVIEW_CHAPTERS[idx + 1];
                        if (next) switchSection(next.id);
                      }}
                      className={`min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm sm:text-base font-noto-bengali transition-colors ${styles.primaryAction}`}
                    >
                      <span>পরবর্তী ফ্রি অধ্যায় পড়ুন</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}

                  <Link
                    href={orderWhatsAppUrl("বই")}
                    data-place="বই-অধ্যায়-অর্ডার"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-royal text-charcoal font-bold text-sm sm:text-base font-noto-bengali hover:bg-gold-soft transition-colors"
                  >
                    <span>সম্পূর্ণ বই ও ৩ অ্যাপ নিন — ৳{toBnNumberString(BUNDLE_PRICE, false)}</span>
                  </Link>
                </div>
              </motion.div>
            )}

            {isSos && (
              <motion.div
                key="sos-guide"
                id="sos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_LUXE }}
                className="w-full max-w-[74ch] min-w-0 mx-auto space-y-6 scroll-mt-28"
              >
                <div className="space-y-2.5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-hind-siliguri ${styles.sosEyebrow}`}>
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                    তাৎক্ষণিক উদ্ধার প্রোটোকল (ফ্রি ট্রায়াল)
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold font-hind-siliguri leading-[1.3]">
                    ৩ মিনিটের ঝড় ও ৫ ধাপের জরুরি উদ্ধার
                  </h2>
                  <p className={`text-base font-noto-bengali leading-[1.75] ${styles.muted}`}>
                    নেশার তীব্র টান উঠলে মাত্র ১৮০ সেকেন্ড এই গাইড ও অডিও অনুসরণ করুন — ঝড় কেটে যাবে।
                  </p>
                </div>

                <SosTimerWidget theme={theme} />

                <div className={`relative rounded-2xl border p-6 sm:p-7 text-center overflow-hidden ${styles.paywall}`}>
                  <BorderBeam tone="gold" />
                  <div className="relative z-10">
                    <h3 className="text-base md:text-lg font-bold font-hind-siliguri leading-[1.5] mb-2">
                      অধ্যায় ৪ থেকে ১৩-তে আরও ১০টি অধ্যায়, ৪১ দিনের ওয়ার্কবুক ও ১২টি শ্বাসের অডিও গাইড রয়েছে
                    </h3>
                    <p className="text-base text-ink-on-dark-muted font-noto-bengali leading-[1.75] mb-5">
                      সাথে পাচ্ছেন ৩টি Android অ্যাপ + সম্পূর্ণ অডিওবুক (৩৫টি অডিও) + প্রিন্টেবল PDF — মাত্র ৳{toBnNumberString(BUNDLE_PRICE, false)}-এ।
                    </p>
                    <Link
                      href={orderWhatsAppUrl("বই")}
                      data-place="বই-SOS-অর্ডার"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-royal text-charcoal font-bold text-sm sm:text-base font-noto-bengali hover:bg-gold-soft transition-colors"
                    >
                      <span>WhatsApp-এ অর্ডার করুন — ৳৩৬৯</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

            {activeLocked && (
              <motion.div
                key={activeLocked.id}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_LUXE }}
                className="w-full max-w-2xl min-w-0 mx-auto my-4 sm:my-6"
              >
                <div className={`relative rounded-3xl border p-6 sm:p-8 md:p-10 text-center shadow-2xl overflow-hidden ${styles.paywall}`}>
                  <BorderBeam tone="gold" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gold-royal/20 text-gold-glow flex items-center justify-center border border-gold-royal/40">
                      <Lock className="w-8 h-8" aria-hidden="true" />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-gold-royal/30 text-gold-glow text-xs font-bold mb-3 font-hind-siliguri">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      {activeLocked.numberLabel} — সম্পূর্ণ বান্ডেলে অন্তর্ভুক্ত
                    </span>

                    <h3 className="text-2xl md:text-3xl font-bold font-hind-siliguri leading-[1.3] mb-3">
                      {activeLocked.title}
                    </h3>

                    <p className="text-base text-ink-on-dark-muted font-noto-bengali leading-[1.78] mb-6">
                      {activeLocked.summary}
                    </p>

                    <div className="rounded-2xl bg-black/30 backdrop-blur-md border border-white/15 p-5 text-left mb-7 space-y-2.5 text-sm sm:text-base font-noto-bengali">
                      <span className="block font-bold text-gold-glow font-hind-siliguri leading-[1.55] mb-1">
                        মাত্র ৳{toBnNumberString(BUNDLE_PRICE, false)} একবার পেমেন্টে যা যা পাচ্ছেন:
                      </span>
                      <ul className="space-y-2.5 leading-[1.6]">
                        <li className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-emerald-mint flex-none mt-1" aria-hidden="true" />
                          <span>সম্পূর্ণ ১৩টি অধ্যায়ের অফলাইন ইন্টারঅ্যাক্টিভ বই (HTML PWA — Android/iPhone/PC)</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-emerald-mint flex-none mt-1" aria-hidden="true" />
                          <span>{BOOK_PREVIEW_META.fullAudioSizeLabel}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-emerald-mint flex-none mt-1" aria-hidden="true" />
                          <span>{BOOK_PREVIEW_META.pdfLabel}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-emerald-mint flex-none mt-1" aria-hidden="true" />
                          <span>৩টি Android অ্যাপ: মুহূর্ত ব্রেথ + ৩৬৯ ধোঁয়া-মুক্ত পথ + পদক্ষেপ ধোঁয়া-মুক্ত পথ</span>
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Link
                        href={orderWhatsAppUrl("বই")}
                        data-place="বই-লকড-অর্ডার"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gold-royal text-charcoal font-bold text-base font-noto-bengali hover:bg-gold-soft transition-colors luxe-cta-shimmer luxe-cta-auto-shimmer"
                      >
                        <span>WhatsApp-এ অর্ডার করুন — ৳৩৬৯</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={giftWhatsAppUrl("বই")}
                        data-place="বই-লকড-উপহার"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gold-royal/50 text-gold-glow font-bold text-sm sm:text-base font-noto-bengali hover:bg-white/10 transition-colors"
                      >
                        <span>প্রিয়জনকে উপহার দিন</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
