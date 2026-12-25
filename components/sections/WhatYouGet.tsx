"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { LuxeBackground, SectionWrapper } from "@/components/ui";
import { PromoVideo } from "@/components/ui/PromoVideo";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

/**
 * যা যা পাচ্ছেন — প্যাকেজ আইকন-কার্ড গ্রিড (আইকন + বড় সংখ্যা + ছোট লেবেল),
 * তারপর ৩টি অ্যাপের এক-লাইনের কার্ড। বিস্তারিত ও ভিডিও পরিচিতি ভাঁজে।
 * আইকন inline SVG (emoji নয়)।
 */

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function DiaryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}

function AudioIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
      <path d="M3 14v-2a9 9 0 0 1 18 0v2" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

function PdfIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 15h6M9 11h2" />
    </svg>
  );
}

function WindIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </svg>
  );
}

function StepsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d="M4 21v-7M4 14h7M11 14V7M11 7h7M18 7V3" />
      <circle cx="4" cy="21" r="0.5" fill="currentColor" />
    </svg>
  );
}

const PACKAGE_CARDS = [
  { icon: BookIcon, value: "১৩", label: "অধ্যায়ের বই" },
  { icon: DiaryIcon, value: "৪১", label: "দিনের ডায়েরি" },
  { icon: AudioIcon, value: "৩৫", label: "বাংলা অডিও" },
  { icon: PhoneIcon, value: "৩", label: "সঙ্গী অ্যাপ" },
  { icon: PdfIcon, value: "PDF", label: "প্রিন্ট করার মতো" },
] as const;

/** অ্যাপের এক লাইন — নাম ও লিংক content থেকে, লাইন এখানে সংক্ষেপে */
const APP_LINES = [
  { icon: WindIcon, line: "শ্বাসের ছন্দে অস্থির মন ধীরে শান্ত করা।" },
  { icon: SparkleIcon, line: "সকালে ৩, দুপুরে ৬, রাতে ৯ বার নিয়ত লেখা — আয়াত ও দোয়াসহ।" },
  { icon: StepsIcon, line: "৪১ দিনের হিসাব, আর টান উঠলেই SOS জরুরি সাহায্য।" },
] as const;

const APP_VIDEOS = [
  { video: "/videos/muhurto-breath.mp4", poster: "/videos/muhurto-breath-poster.jpg" },
  { video: "/videos/369.mp4", poster: "/videos/369-poster.jpg" },
  { video: "/videos/podokkhep.mp4", poster: "/videos/podokkhep-poster.jpg" },
] as const;

export function WhatYouGet() {
  const { whatYouGet } = HOME_SECTIONS;
  const [openVideo, setOpenVideo] = useState<number | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (openVideo === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [openVideo]);

  const activeApp = openVideo !== null ? whatYouGet.apps[openVideo] : null;
  const activeMedia = openVideo !== null ? APP_VIDEOS[openVideo] : null;

  return (
    <SectionWrapper
      id="what-you-get"
      bgVariant="transparent"
      background={<LuxeBackground variant="price-dark" withNoise />}
      className="relative overflow-hidden !py-12 md:!py-20 scroll-mt-20"
    >
      <motion.div
        className="relative z-10 max-w-5xl mx-auto space-y-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-white-pure text-center font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
          {whatYouGet.heading}
        </h2>

        {/* প্যাকেজ আইকন-কার্ড গ্রিড */}
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label="প্যাকেজে যা যা আছে">
          {PACKAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <li
                key={card.label}
                className="flex flex-col items-center gap-2 rounded-2xl bg-white-pure px-4 py-6 text-center shadow-luxe-sm last:col-span-2 sm:last:col-span-1"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-deep/10 text-emerald-deep">
                  <Icon />
                </span>
                <span className="font-hind-siliguri text-3xl font-bold leading-none text-emerald-deep">
                  {card.value}
                </span>
                <span className="font-noto-bengali text-sm leading-[1.6] text-ink-muted">
                  {card.label}
                </span>
              </li>
            );
          })}
        </ul>

        {/* তিন অ্যাপ — বড় কার্ড, আসল ভিডিও পোস্টার (বানানো screenshot নয়) */}
        <div>
          <h3 className="mb-2 text-center font-hind-siliguri text-2xl font-bold text-white-pure">
            সঙ্গে তিনটি অ্যাপ
          </h3>
          <p className="mb-4 text-center font-noto-bengali text-[15px] leading-[1.7] text-ink-on-dark">
            অ্যাপ তিনটি সম্পূর্ণ প্যাকেজে মিলবে — ফ্রি গাইডে বই-অডিওর শুরু।
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {whatYouGet.apps.map((app, index) => {
              const { icon: Icon, line } = APP_LINES[index] ?? APP_LINES[0];
              const media = APP_VIDEOS[index] ?? APP_VIDEOS[0];
              return (
                <article
                  key={app.name}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white-pure shadow-luxe-sm"
                >
                  <button
                    type="button"
                    onClick={() => { setVideoReady(false); setOpenVideo(index); }}
                    aria-label={`${app.name} অ্যাপের ভিডিও দেখুন`}
                    className="group relative block min-h-[44px] w-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-royal"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={media.poster}
                      alt={`${app.name} অ্যাপের আসল ভিডিও পোস্টার`}
                      loading="lazy"
                      className="h-52 w-full object-cover object-top sm:h-60"
                    />
                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-emerald-abyss/35 transition-colors group-hover:bg-emerald-abyss/45">
                      <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gold-royal text-charcoal shadow-lg">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-9 w-9" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                      </span>
                      <span className="rounded-full bg-white-pure px-5 py-2 font-hind-siliguri text-[17px] font-bold text-emerald-deep shadow">
                        ▶ ভিডিও দেখুন
                      </span>
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gold-bronze/10 text-gold-bronze">
                        <Icon />
                      </span>
                      <h4 className="font-hind-siliguri text-xl font-bold leading-[1.4] text-emerald-deep">
                        {app.name}
                      </h4>
                    </div>
                    <p className="font-noto-bengali text-[17px] leading-[1.75] text-charcoal/90">
                      {line}
                    </p>
                    <span className="mt-auto inline-flex w-fit rounded-full bg-emerald-deep/10 px-3 py-1 font-hind-siliguri text-sm font-bold text-emerald-deep">
                      সম্পূর্ণ প্যাকেজে
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-center font-noto-bengali text-[17px] leading-[1.75] text-ink-on-dark">
            তিন অ্যাপ শুধু Android · বই-অডিও সব ফোনে
          </p>
        </div>

        {/* বিস্তারিত ভাঁজে — অ্যাপের বর্ণনা ও ভিডিও পরিচিতি */}
        <details className="group rounded-2xl bg-white-pure shadow-luxe-sm">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-hind-siliguri text-[17px] font-bold text-emerald-deep [&::-webkit-details-marker]:hidden">
            <span>অ্যাপগুলো বিস্তারিত দেখুন — বর্ণনা ও ভিডিও</span>
            <span
              aria-hidden="true"
              className="flex-none text-gold-bronze transition-transform duration-300 group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <div className="grid grid-cols-1 gap-6 border-t border-emerald-deep/10 px-6 py-6 md:grid-cols-3">
            {whatYouGet.apps.map((app, index) => {
              const media = APP_VIDEOS[index] ?? APP_VIDEOS[0];
              return (
                <div key={app.name} className="space-y-3">
                  <PromoVideo
                    src={media.video}
                    poster={media.poster}
                    label={`${app.name} — ভিডিও পরিচিতি`}
                    badge="▶ ভিডিও দেখুন"
                    wrapperClassName="relative block overflow-hidden rounded-xl bg-emerald-abyss"
                    videoClassName="aspect-[9/16] w-full max-w-[270px] mx-auto object-cover"
                  />
                  <h3 className="font-hind-siliguri text-[17px] font-bold text-emerald-deep">
                    {app.name}
                  </h3>
                  <p className="font-noto-bengali text-[17px] leading-[1.75] text-charcoal/90">
                    {app.description}
                  </p>
                  <Link
                    href={app.href}
                    className="inline-flex min-h-[44px] items-center font-hind-siliguri text-[15px] text-emerald-deep underline underline-offset-4 decoration-emerald-deep/30 hover:text-gold-bronze transition-colors"
                  >
                    অ্যাপ সম্পূর্ণ প্যাকেজে · ফ্রি গাইডে বই-অডিওর শুরু দেখুন →
                  </Link>
                </div>
              );
            })}
          </div>
        </details>

        <p className="text-center">
          <Link
            href={whatYouGet.bookCta.href}
            className="inline-flex min-h-[56px] items-center justify-center rounded-xl bg-gold-royal px-7 py-3.5 font-hind-siliguri text-lg font-bold text-charcoal shadow-lg transition-colors hover:bg-gold-soft"
          >
            {whatYouGet.bookCta.label}
          </Link>
        </p>
      </motion.div>

      {activeApp && activeMedia && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeApp.name} অ্যাপের ভিডিও`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-emerald-abyss/90 p-3 sm:p-6"
          onClick={() => setOpenVideo(null)}
        >
          <div
            className="relative w-full max-w-[420px] overflow-hidden rounded-3xl bg-emerald-abyss shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3">
              <h3 className="font-hind-siliguri text-lg font-bold text-white-pure">
                {activeApp.name}
              </h3>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpenVideo(null)}
                aria-label="ভিডিও বন্ধ করুন"
                className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white-pure font-hind-siliguri text-xl font-bold text-emerald-deep focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-royal"
              >
                ✕
              </button>
            </div>
            <div className="relative">
              {!videoReady && (
                <p className="absolute inset-0 z-10 flex items-center justify-center font-hind-siliguri text-[17px] font-bold text-white-pure">
                  ভিডিও আসছে…
                </p>
              )}
              <video
                key={activeMedia.video}
                src={activeMedia.video}
                poster={activeMedia.poster}
                controls
                autoPlay
                playsInline
                preload="none"
                onCanPlay={() => setVideoReady(true)}
                onPlaying={() => setVideoReady(true)}
                className="aspect-[9/16] max-h-[72dvh] w-full bg-black object-contain"
              />
            </div>
            <p className="px-5 py-3 text-center font-noto-bengali text-[15px] leading-[1.7] text-ink-on-dark">
              শব্দ বাড়াতে-কমাতে ভিডিওর নিচের নিয়ন্ত্রণ ব্যবহার করুন · বাইরে ছুঁলেই বন্ধ হবে
            </p>
          </div>
        </div>,
        document.body
      )}
    </SectionWrapper>
  );
}
