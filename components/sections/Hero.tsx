"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { PromoVideo } from "@/components/ui/PromoVideo";
import { HOME_SECTIONS } from "@/content";
import { ORDER_WHATSAPP_URL, QUESTION_WHATSAPP_URL } from "@/lib/whatsapp";
import { EASE_LUXE } from "@/lib/motion";

/**
 * হিরো — এক পর্দা, এক বার্তা।
 *
 * মোবাইল (ভিডিও-প্রথম, ১৬ ডিসেম্বর সিদ্ধান্ত):
 *   শিরোনাম (ছোট, দ্বিতীয় লাইন সোনালি) → সোনালি রেখা → ভিডিও কার্ড
 *   → এক লাইনের উপ-কথা → ভাসমান দাম-বোতাম কার্ড → ভরসার ছোট লাইন
 *   → শান্ত লিংক → তথ্যের চিপ (সংজ্ঞা/সময়রেখা/প্ল্যাটফর্ম সংক্ষেপে)।
 *   প্রথম পর্দাতেই ছবি, আবেগ ও দাম; লেখা ৬ স্তর থেকে ৩ স্তরে।
 *
 * ডেস্কটপ (lg+): আগের মতোই দুই কলাম — বামে লেখা ও বাটন,
 * ডানে landscape ভিডিও। মোবাইলের সাজ `contents` + `order` দিয়ে,
 * তাই ভিডিও একটাই (preload নয়, পোস্টার আগে)।
 */

const HERO_VIDEO_SRC = "/videos/homepage-hero-16x9.mp4";
const HERO_VIDEO_POSTER = "/videos/homepage-hero-16x9-poster.jpg";

const WHATSAPP_LINK_LABEL = "কেনার আগে WhatsApp-এ কথা বলুন";

/** মোবাইলে এক লাইনের উপ-কথা — পুরো বাক্য ডেস্কটপে যেমন ছিল তেমনই। */
const MOBILE_SUBLINE = "৪১ দিন, দিনে প্রায় ২০ মিনিট — একা নয়, পথ ধরে।";

/** মোবাইলে হিরোর নিচের তথ্য-চিপ — সংজ্ঞা/সময়রেখা/প্ল্যাটফর্মের সংক্ষেপ। */
const MOBILE_CHIPS = [
  "আজ প্রস্তুতি · পরের সকাল দিন ১",
  "বই + ৩৫টি অডিও + ৩টি অ্যাপ",
  "সিগারেট · গাঁজা · ইয়াবা",
  "অ্যাপ শুধু Android",
];

export function Hero() {
  const { hero } = HOME_SECTIONS;
  const reduceMotion = useReducedMotion();
  const whatsappHref = QUESTION_WHATSAPP_URL;

  /**
   * ধাপে ধাপে ওঠা — শুধু transform, opacity নয়।
   * লেখা/বোতাম প্রথম মুহূর্ত থেকেই দৃশ্যমান থাকবে: opacity 0 দিয়ে শুরু
   * করলে ধীর ফোনে ভিডিওর নিচে বড় ফাঁকা সবুজ জায়গা দেখাত (১৬ ডিসেম্বর
   * প্রিভিউতে ধরা পড়েছে)। নড়াচড়া থাকবে, অদৃশ্য হওয়া নয়।
   */
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { y: 14 },
    animate: { y: 0 },
    transition: { duration: 0.45, delay: Math.min(delay,0.15), ease: EASE_LUXE },
  });

  return (
    <SectionWrapper
      id="hero"
      bgVariant="luxe-dark"
      background={<LuxeBackground variant="hero" />}
      className="relative flex items-center overflow-hidden !py-0 scroll-mt-20"
    >
      <div className="relative z-10 w-full pt-[4.5rem] md:pt-28 pb-6 md:pb-16 md:pb-16">
        <div className="flex flex-col gap-3 sm:gap-4 text-center lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10 lg:text-left">
          {/* বাম কলাম — মোবাইলে contents: ভেতরের অংশগুলো order অনুযায়ী
              ভিডিওর আগে-পরে বসে; ডেস্কটপে সাধারণ ব্লক। */}
          <div className="contents lg:block">
            <motion.div className="order-1" {...rise(0)}>
              <p className="mb-3 font-hind-siliguri text-sm font-bold tracking-normal text-gold-glow sm:text-base">
                ফ্রি গাইড · কিনতে বাধ্য নন
              </p>
              <h1 className="font-hind-siliguri text-[1.85rem] font-bold leading-[1.28] text-white-pure sm:text-5xl lg:text-[3.25rem] lg:leading-[1.25]">
                আগে ফ্রি গাইডটা দেখুন
              </h1>
              <p className="mt-3 font-noto-bengali text-base font-semibold text-gold-glow sm:text-lg">
                নেশা ছাড়া যায়। পথটা জানলেই হয়।
              </p>
              <span className="mx-auto mt-4 flex max-w-[16rem] items-center justify-between lg:mx-0">
                <span className="sr-only">৪১ দিনের পথ</span>
                {Array.from({ length: 41 }).map((_, i) => (
                  <span key={i} aria-hidden="true" style={{ opacity: 0.3 + (0.7 * i) / 40 }} className={i === 40 ? "h-2 w-2 rounded-full bg-gold-glow" : "h-[3px] w-[3px] rounded-full bg-gold-glow"} />
                ))}
              </span>
              <motion.span
                aria-hidden="true"
                className="hidden"
                initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE_LUXE }}
              />
            </motion.div>

            {/* মোবাইলে এক লাইন; ডেস্কটপে পুরো উপ-শিরোনাম */}
            <motion.div className="order-2 lg:hidden" {...rise(0.45)}>
              <p className="font-noto-bengali text-base leading-[1.65] text-ink-on-dark">
                বইয়ের শুরুর অংশ পড়ুন, অডিও শুনুন। ভালো লাগলে তবেই সিদ্ধান্ত নিন।
              </p>
              <p className="mt-1 font-noto-bengali text-sm text-ink-on-dark-muted">
                {MOBILE_SUBLINE}
              </p>
            </motion.div>
            <motion.p
              className="mx-auto hidden max-w-[50ch] font-noto-bengali text-lg leading-[1.65] text-ink-on-dark sm:text-xl md:text-2xl lg:mx-0 lg:mt-5 lg:block lg:leading-[1.7]"
              {...rise(0.1)}
            >
              বইয়ের শুরুর অংশ পড়ুন, অডিও শুনুন। ভালো লাগলে তবেই সিদ্ধান্ত নিন।
              <span className="mt-2 block text-base text-ink-on-dark-muted sm:text-lg">
                {hero.subheadline}
              </span>
            </motion.p>

            {/* সংজ্ঞা/সময়রেখা/প্ল্যাটফর্ম — ডেস্কটপে অনুচ্ছেদ, মোবাইলে চিপ */}
            <motion.div className="hidden lg:block" {...rise(0.18)}>
              <p className="mb-2 mt-6 max-w-[50ch] font-noto-bengali text-base leading-[1.65] text-ink-on-dark">
                {hero.definitionLine}
              </p>
              <p className="mb-3 font-noto-bengali text-sm leading-[1.65] text-ink-on-dark-muted">
                {hero.timelineLine}
                <br />
                {hero.platformLine}
              </p>
            </motion.div>

            {/* ফ্রি গাইড প্রধান, অর্ডার দ্বিতীয় — দাম স্পষ্ট, চাপের ভাষা নেই */}
            <motion.div
              className="order-3 rounded-3xl border border-gold-glow/30 bg-emerald-abyss/55 p-4 ring-1 ring-white-pure/10 shadow-[0_20px_44px_rgba(6,24,18,0.5)] backdrop-blur-md lg:mt-2 lg:max-w-[34rem]"
              {...rise(0.6)}
            >
              <CTAButton
                variant="luxe"
                href="/book/"
                size="lg"
                noShimmer
                className="w-full"
              >
                ফ্রি গাইডটি নিন →
              </CTAButton>
              <p className="mt-3 text-center font-noto-bengali text-sm font-semibold text-ink-on-dark lg:text-left">
                প্রিভিউ সম্পূর্ণ ফ্রি · সম্পূর্ণ প্যাকেজ ৳৩৬৯
              </p>
              <p className="mt-1 text-center font-noto-bengali text-sm text-ink-on-dark-muted lg:text-left">
                বই · ৩৫টি অডিও · ৩টি অ্যাপ · আজ প্রস্তুতি, পরের সকাল দিন ১
              </p>
              <a
                href={ORDER_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-gold-royal/60 px-6 py-3 font-hind-siliguri text-base font-bold text-gold-glow transition-colors hover:bg-gold-royal/15 hover:text-white-pure focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal"
              >
                WhatsApp-এ অর্ডার করুন — ৳৩৬৯
              </a>
              <p className="mt-3 text-center font-noto-bengali text-sm leading-[1.65] text-ink-on-dark-muted lg:text-left">
                বিকাশ/নগদে পেমেন্ট · যাচাইয়ের পর WhatsApp-এই ডেলিভারি · পুরো ৪১ দিন মেনে চলেও কাজ না হলে ফেরতের আশ্বাস
              </p>
            </motion.div>

            <motion.div
              className="order-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:mt-3 lg:justify-start"
              {...rise(0.82)}
            >
              <Link
                href={hero.giftCta.href}
                className="inline-flex min-h-[44px] items-center font-hind-siliguri text-sm font-semibold text-gold-glow underline underline-offset-4 transition-colors hover:text-white-pure sm:text-base"
              >
                {hero.giftCta.label}
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center font-hind-siliguri text-sm font-semibold text-ink-on-dark-muted underline decoration-ink-on-dark-muted/40 underline-offset-4 transition-colors hover:text-white-pure sm:text-base"
              >
                {WHATSAPP_LINK_LABEL}
              </a>
            </motion.div>

            {/* তথ্য-চিপ — শুধু মোবাইলে, হিরোর শেষে */}
            <motion.ul
              className="order-6 flex flex-wrap justify-center gap-2 lg:hidden"
              {...rise(0.92)}
            >
              {MOBILE_CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-white-pure/15 bg-white-pure/[0.04] px-3 py-1.5 font-noto-bengali text-sm text-ink-on-dark-muted"
                >
                  {chip}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ভিডিও কার্ড — মোবাইলে শিরোনামের ঠিক নিচে, ডেস্কটপে ডান কলামে */}
          <motion.div
            className="order-4 mx-auto w-full max-w-[640px] lg:order-none lg:max-w-none"
            initial={reduceMotion ? false : { y: 18, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_LUXE }}
          >
            <PromoVideo
              src={HERO_VIDEO_SRC}
              poster={HERO_VIDEO_POSTER}
              label="ধোঁয়া-মুক্ত পথ — মূল পরিচিতি ভিডিও"
              badge="▶ প্রায় ১ মিনিটে পুরো পথটা দেখুন"
              width={1280}
              height={720}
              showPlayButton
              wrapperClassName="relative block mx-auto w-full overflow-hidden aspect-video rounded-3xl border border-gold-glow/30 bg-emerald-abyss shadow-[0_24px_56px_rgba(6,24,18,0.55),0_0_36px_rgba(245,201,71,0.14)] lg:rounded-3xl lg:border-white-pure/10 lg:shadow-[0_24px_48px_rgba(6,24,18,0.45)]"
              videoClassName="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
