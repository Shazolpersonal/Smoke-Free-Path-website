"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { PromoVideo } from "@/components/ui/PromoVideo";
import { HOME_SECTIONS } from "@/content";
import { WHATSAPP_NUMBER, toIntlBdPhone } from "@/lib/config";
import { EASE_LUXE } from "@/lib/motion";

/**
 * হিরো — এক পর্দা, এক বার্তা।
 * দাম মোবাইলের প্রথম পর্দায় একবারই: প্রধান বাটনের লেবেলে
 * (content থেকে আসে)। আলাদা দামের ব্যাজ আর নেই।
 * মূল প্রোমো ভিডিও landscape 16:9 বাক্সে (পোস্টার আগে, চাপ দিলে চলা,
 * preload নয়): ডেস্কটপে ডান কলামে, মোবাইলে লেখা ও বাটনের নিচে
 * পুরো প্রস্থে।
 */

/**
 * নতুন landscape হিরো ভিডিওর হালকা ওয়েব সংস্করণের নির্দিষ্ট পথ।
 * ভিডিও তৈরি হলে শুধু এই দুই পথে ফাইল বসালেই হবে — কোড বদল লাগবে না:
 *   public/videos/homepage-hero-16x9.mp4         (16:9, হালকা ওয়েব সংস্করণ)
 *   public/videos/homepage-hero-16x9-poster.jpg  (16:9 পোস্টার)
 * পুরোনো খাড়া ভিডিও (public/videos/homepage.mp4 ও
 * public/videos/homepage-poster.jpg) মোছা হয়নি, যেমন ছিল আছে।
 * নতুন নাম রাখা হয়েছে যাতে পুরোনো ফাইলের দীর্ঘ ক্যাশ
 * (public/_headers-এ immutable) নতুন ভিডিও আটকে না রাখে।
 * ১৫ ডিসেম্বর: ৬৫ সেকেন্ডের ওয়েব mp4 ও আসল পোস্টার এই পথে বসানো
 * হয়েছে; লাইভ প্রকাশ সজলের অনুমোদনের পরেই।
 */
const HERO_VIDEO_SRC = "/videos/homepage-hero-16x9.mp4";
const HERO_VIDEO_POSTER = "/videos/homepage-hero-16x9-poster.jpg";

// fallback লাইন — copy দল চূড়ান্ত করলে content থেকে আসবে
const TRUST_LINE =
  "হোয়াটসঅ্যাপে অর্ডার · বিকাশ/নগদে পেমেন্ট · যাচাইয়ের পর হোয়াটসঅ্যাপেই ডেলিভারি · ৪১ দিন মেনে চলেও কাজ না হলে রিফান্ডের আশ্বাস";
const WHATSAPP_LINK_LABEL = "কেনার আগে WhatsApp-এ কথা বলুন";

export function Hero() {
  const { hero } = HOME_SECTIONS;
  const whatsappHref = `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, ধোঁয়া-মুক্ত পথ সম্পর্কে জানতে চাই।",
  )}`;

  return (
    <SectionWrapper
      id="hero"
      bgVariant="luxe-dark"
      background={<LuxeBackground variant="hero" />}
      className="relative flex items-center overflow-hidden !py-0 scroll-mt-20"
    >
      <div className="relative z-10 w-full pt-20 md:pt-28 pb-10 md:pb-16">
        {/* landscape ভিডিও যাতে ডেস্কটপেও বড় ও পড়ার মতো থাকে,
            তাই ডান কলাম বাম কলামের চেয়ে কিছুটা চওড়া */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6 lg:gap-10 items-center">
          {/* বাম কলাম — মোবাইলে সবার আগে: শিরোনাম → উপ-শিরোনাম → একটাই প্রধান বাটন */}
          <motion.div
            className="text-center lg:text-left order-1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUXE }}
          >
            <h1 className="text-[2.375rem] sm:text-5xl lg:text-[3.25rem] font-bold text-white-pure mb-4 lg:mb-5 leading-[1.25] font-hind-siliguri">
              {hero.headline.split("\n").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-ink-on-dark mb-6 lg:mb-8 font-noto-bengali leading-[1.65] lg:leading-[1.7] max-w-[50ch] mx-auto lg:mx-0">
              {hero.subheadline}
            </p>

            <p className="mb-2 text-base text-ink-on-dark font-noto-bengali leading-[1.65] max-w-[50ch] mx-auto lg:mx-0">
              {hero.definitionLine}
            </p>
            <p className="mb-3 text-sm text-ink-on-dark-muted font-noto-bengali leading-[1.65]">
              {hero.timelineLine}
              <br />
              {hero.platformLine}
            </p>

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

            {/* বাটনের নিচে ভরসার এক লাইন */}
            <p className="mt-4 text-sm text-ink-on-dark-muted font-noto-bengali leading-[1.65] max-w-[46ch] mx-auto lg:mx-0">
              {TRUST_LINE}
            </p>

            {/* শান্ত পাশের পথ — ফ্রি প্রিভিউ ও WhatsApp, বাটন নয় */}
            <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1">
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-semibold text-gold-glow hover:text-white-pure underline underline-offset-4 transition-colors font-hind-siliguri"
              >
                {hero.secondaryCta.label}
              </Link>
              <Link
                href={hero.giftCta.href}
                className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-semibold text-gold-glow hover:text-white-pure underline underline-offset-4 transition-colors font-hind-siliguri"
              >
                {hero.giftCta.label}
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-semibold text-ink-on-dark-muted hover:text-white-pure underline underline-offset-4 decoration-ink-on-dark-muted/40 transition-colors font-hind-siliguri"
              >
                {WHATSAPP_LINK_LABEL}
              </a>
            </div>
          </motion.div>

          {/* ডান কলাম — মূল প্রোমো ভিডিও, landscape 16:9।
              মোবাইলে পুরো প্রস্থ (সর্বোচ্চ 640px), ডেস্কটপে কলামের পুরোটা।
              aspect-video বাক্সের জায়গা আগে থেকেই ধরে রাখে, তাই
              পোস্টার/ভিডিও আসার সময় লেআউট নড়ে না। */}
          <motion.div
            className="order-2 w-full mx-auto max-w-[640px] lg:max-w-none"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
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
              wrapperClassName="relative block mx-auto w-full overflow-hidden aspect-video rounded-2xl sm:rounded-3xl border border-white-pure/10 bg-emerald-abyss shadow-[0_24px_48px_rgba(6,24,18,0.45)]"
              videoClassName="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
