"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { PromoVideo } from "@/components/ui/PromoVideo";
import { HOME_SECTIONS } from "@/content";
import { WHATSAPP_NUMBER, toIntlBdPhone } from "@/lib/config";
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

const TRUST_LINE =
  "হোয়াটসঅ্যাপে অর্ডার · বিকাশ/নগদে পেমেন্ট · যাচাইয়ের পর হোয়াটসঅ্যাপেই ডেলিভারি · ৪১ দিন মেনে চলেও কাজ না হলে রিফান্ডের আশ্বাস";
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
  const whatsappHref = `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, ধোঁয়া-মুক্ত পথ সম্পর্কে জানতে চাই।",
  )}`;

  /**
   * ধাপে ধাপে ওঠা — শুধু transform, opacity নয়।
   * লেখা/বোতাম প্রথম মুহূর্ত থেকেই দৃশ্যমান থাকবে: opacity 0 দিয়ে শুরু
   * করলে ধীর ফোনে ভিডিওর নিচে বড় ফাঁকা সবুজ জায়গা দেখাত (১৬ ডিসেম্বর
   * প্রিভিউতে ধরা পড়েছে)। নড়াচড়া থাকবে, অদৃশ্য হওয়া নয়।
   */
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { y: 14 },
    animate: { y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_LUXE },
  });

  return (
    <SectionWrapper
      id="hero"
      bgVariant="luxe-dark"
      background={<LuxeBackground variant="hero" />}
      className="relative flex items-center overflow-hidden !py-0 scroll-mt-20"
    >
      <div className="relative z-10 w-full pt-[5.25rem] md:pt-28 pb-10 md:pb-16">
        <div className="flex flex-col gap-5 text-center lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-10 lg:text-left">
          {/* বাম কলাম — মোবাইলে contents: ভেতরের অংশগুলো order অনুযায়ী
              ভিডিওর আগে-পরে বসে; ডেস্কটপে সাধারণ ব্লক। */}
          <div className="contents lg:block">
            <motion.div className="order-1" {...rise(0)}>
              <h1 className="font-hind-siliguri text-[2rem] font-bold leading-[1.3] text-white-pure sm:text-5xl lg:text-[3.25rem] lg:leading-[1.25]">
                {hero.headline.split("\n").map((line, i) => (
                  <span
                    key={line}
                    className={
                      i === 1
                        ? "block text-gold-glow lg:text-white-pure"
                        : "block"
                    }
                  >
                    {line}
                  </span>
                ))}
              </h1>
              {/* সোনালি রেখা — শুধু মোবাইলে, বাম থেকে ডানে টানা হয় */}
              <motion.span
                aria-hidden="true"
                className="mx-auto mt-4 block h-[3px] w-24 origin-center rounded-full bg-[linear-gradient(90deg,transparent,var(--color-gold-glow),transparent)] lg:hidden"
                initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE_LUXE }}
              />
            </motion.div>

            {/* মোবাইলে এক লাইন; ডেস্কটপে পুরো উপ-শিরোনাম */}
            <motion.p
              className="order-3 font-noto-bengali text-base leading-[1.65] text-ink-on-dark lg:hidden"
              {...rise(0.45)}
            >
              {MOBILE_SUBLINE}
            </motion.p>
            <motion.p
              className="mx-auto hidden max-w-[50ch] font-noto-bengali text-lg leading-[1.65] text-ink-on-dark sm:text-xl md:text-2xl lg:mx-0 lg:mt-5 lg:block lg:leading-[1.7]"
              {...rise(0.1)}
            >
              {hero.subheadline}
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

            {/* ভাসমান দাম-বোতাম কার্ড (মোবাইল) / সাধারণ বাটন (ডেস্কটপ) */}
            <motion.div
              className="order-4 rounded-3xl border border-gold-glow/25 bg-white-pure/[0.06] p-4 shadow-[0_20px_44px_rgba(6,24,18,0.5)] backdrop-blur-md lg:mt-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none"
              {...rise(0.6)}
            >
              <div className="mb-3 flex items-end justify-between gap-3 px-1 text-left lg:hidden">
                <div>
                  <p className="font-hind-siliguri text-sm font-semibold text-ink-on-dark">
                    সম্পূর্ণ প্যাকেজ
                  </p>
                  <p className="font-noto-bengali text-xs text-ink-on-dark-muted">
                    বই · ৩৫টি অডিও · ৩টি অ্যাপ
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-hind-siliguri text-3xl font-bold leading-none text-gold-glow">
                    ৳৩৬৯
                  </p>
                  <p className="mt-1 font-noto-bengali text-[11px] text-ink-on-dark-muted">
                    এখন এই দাম, পরে বাড়তে পারে
                  </p>
                </div>
              </div>
              <div className="flex justify-center lg:justify-start">
                <CTAButton
                  variant="luxe"
                  href={hero.primaryCta.href}
                  size="lg"
                  noShimmer
                  className="w-full sm:w-auto"
                >
                  {hero.primaryCta.label}
                </CTAButton>
              </div>
            </motion.div>

            <motion.p
              className="order-5 mx-auto max-w-[46ch] font-noto-bengali text-xs leading-[1.65] text-ink-on-dark-muted sm:text-sm lg:mx-0 lg:mt-4"
              {...rise(0.72)}
            >
              {TRUST_LINE}
            </motion.p>

            <motion.div
              className="order-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:mt-3 lg:justify-start"
              {...rise(0.82)}
            >
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[44px] items-center font-hind-siliguri text-sm font-semibold text-gold-glow underline underline-offset-4 transition-colors hover:text-white-pure sm:text-base"
              >
                {hero.secondaryCta.label}
              </Link>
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
              className="order-7 flex flex-wrap justify-center gap-2 lg:hidden"
              {...rise(0.92)}
            >
              {MOBILE_CHIPS.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-white-pure/15 bg-white-pure/[0.04] px-3 py-1.5 font-noto-bengali text-xs text-ink-on-dark-muted"
                >
                  {chip}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ভিডিও কার্ড — মোবাইলে শিরোনামের ঠিক নিচে, ডেস্কটপে ডান কলামে */}
          <motion.div
            className="order-2 mx-auto w-full max-w-[640px] lg:order-none lg:max-w-none"
            initial={reduceMotion ? false : { y: 18, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_LUXE }}
          >
            <PromoVideo
              src={HERO_VIDEO_SRC}
              poster={HERO_VIDEO_POSTER}
              label="ধোঁয়া-মুক্ত পথ — মূল পরিচিতি ভিডিও"
              badge="▶ ৬৫ সেকেন্ডে পুরো পথটা দেখুন"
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
