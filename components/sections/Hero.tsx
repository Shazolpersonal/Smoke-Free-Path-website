"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper, CTAButton, LuxeBackground } from "@/components/ui";
import { PromoVideo } from "@/components/ui/PromoVideo";
import { orderWhatsAppUrl, questionWhatsAppUrl } from "@/lib/whatsapp";
import { EASE_LUXE } from "@/lib/motion";

/**
 * হিরো — মোবাইলে সরল, পাঁচ স্তর।
 *
 * ওপরে ‘সিগারেট ছাড়ার ৪১ দিনের পথ’ (দরজায় শুধু ধূমপান) → বড় শিরোনাম
 * ‘আগে ফ্রি গাইডটা দেখুন’ → এক লাইন ব্যাখ্যা → একটাই বড় ফ্রি বোতাম
 * → এক লাইনে সম্পূর্ণ প্যাকেজের দাম → ছোট অর্ডার লিংক → লেখকের নাম।
 * তার ঠিক নিচেই ভিডিও পোস্টার (poster-first, ক্লিকে চলে, preload নয়),
 * যাতে প্রথম/দ্বিতীয় পর্দাতেই স্পষ্ট দেখা যায়।
 *
 * ডেস্কটপে (lg+) একই লেখা বামে, ভিডিও ডানে — বাড়তি স্তর নেই।
 * গ্যারান্টি-শোনানো কথা নেই; সিদ্ধান্ত পাঠকের হাতেই।
 */

const HERO_VIDEO_SRC = "/videos/homepage-hero-16x9.mp4";
const HERO_VIDEO_POSTER = "/videos/homepage-hero-16x9-poster.jpg";

export function Hero() {
  const reduceMotion = useReducedMotion();

  /**
   * হালকা ওঠা — শুধু transform, opacity নয়।
   * লেখা/বোতাম প্রথম মুহূর্ত থেকেই দৃশ্যমান থাকবে; ধীর ফোনে
   * অদৃশ্য লেখার ফাঁকা জায়গা দেখা যাবে না।
   */
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { y: 14 },
    animate: { y: 0 },
    transition: { duration: 0.45, delay, ease: EASE_LUXE },
  });

  return (
    <SectionWrapper
      id="hero"
      bgVariant="luxe-dark"
      background={<LuxeBackground variant="hero" />}
      className="relative overflow-hidden !py-0 scroll-mt-20"
    >
      <div className="relative z-10 w-full pb-10 pt-[4.75rem] sm:pt-24 lg:pb-20 lg:pt-32">
        <div className="flex flex-col gap-8 text-center lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:text-left">
          {/* লেখা — পাঁচ স্তর, ফাঁক বেশি, bold শুধু শিরোনাম ও বোতামে */}
          <motion.div {...rise(0)}>
            <p className="font-hind-siliguri text-[15px] font-medium text-gold-glow sm:text-base">
              সিগারেট ছাড়ার ৪১ দিনের পথ
            </p>

            <h1 className="mt-3 font-hind-siliguri text-[2.125rem] font-bold leading-[1.3] text-white-pure sm:text-4xl lg:text-[2.75rem] lg:leading-[1.25]">
              আগে ফ্রি গাইডটা দেখুন
            </h1>

            {/* ৪১ বিন্দু — হালকা, শুধু সাজ */}
            <span
              aria-hidden="true"
              className="mx-auto mt-4 flex max-w-[13rem] items-center justify-between lg:mx-0"
            >
              {Array.from({ length: 41 }).map((_, i) => (
                <span
                  key={i}
                  style={{ opacity: 0.25 + (0.6 * i) / 40 }}
                  className={
                    i === 40
                      ? "h-1.5 w-1.5 rounded-full bg-gold-glow"
                      : "h-[3px] w-[3px] rounded-full bg-gold-glow"
                  }
                />
              ))}
            </span>

            <p className="mx-auto mt-4 max-w-[34rem] font-noto-bengali text-[17px] leading-[1.7] text-ink-on-dark lg:mx-0 lg:text-lg">
              বইয়ের শুরুর অংশ পড়ুন, অডিও শুনুন — ভালো লাগলে তবেই সিদ্ধান্ত নিন।
            </p>

            <div className="mt-6">
              <CTAButton
                variant="luxe"
                href="/book/"
                size="lg"
                noShimmer
                dataPlace="হোম-ফ্রি"
                className="min-h-[3.5rem] w-full sm:w-auto sm:min-w-[20rem]"
              >
                ফ্রি গাইড দেখুন →
              </CTAButton>
            </div>

            <p className="mt-4 font-noto-bengali text-sm leading-[1.6] text-ink-on-dark sm:text-[15px]">
              বই + ৩৫ অডিও + তিন অ্যাপ — সব একসঙ্গে ৳৩৬৯
            </p>

            <div className="mt-1 flex flex-col items-center lg:items-start">
              <a
                href={orderWhatsAppUrl("হোম")} data-place="হোম-অর্ডার"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp-এ সম্পূর্ণ প্যাকেজ অর্ডার করুন"
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border-2 border-gold-royal/70 px-6 py-3 font-hind-siliguri text-base font-bold text-gold-glow transition-colors hover:bg-white-pure/10 hover:text-white-pure focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal sm:w-auto sm:min-w-[20rem]"
              >
                WhatsApp-এ অর্ডার করুন — ৳৩৬৯
              </a>
              <p className="max-w-[26rem] font-noto-bengali text-sm leading-[1.6] text-ink-on-dark-muted">
                আগে WhatsApp-এ বার্তা, তারপর পেমেন্ট নম্বরে টাকা — বোতামে চাপ দিলেই টাকা কাটবে না,
                সিদ্ধান্ত আপনার। আপনার পরিচয় গোপন থাকবে।
              </p>
              <a
                href={questionWhatsAppUrl("হোম")}
                data-place="হোম-প্রশ্ন"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center font-hind-siliguri text-[15px] font-medium text-gold-glow underline underline-offset-4 transition-colors hover:text-white-pure focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal"
              >
                কিনতে হবে না — আগে প্রশ্ন করুন →
              </a>
              <p className="font-noto-bengali text-sm text-ink-on-dark-muted">
                লেখক: সজল ইসলাম
              </p>
            </div>
          </motion.div>

          {/* ভিডিও — পোস্টার আগে, ক্লিকে চলে, preload নয় */}
          <motion.div
            className="mx-auto w-full max-w-[640px] lg:max-w-none"
            {...rise(0.1)}
          >
            <PromoVideo
              src={HERO_VIDEO_SRC}
              poster={HERO_VIDEO_POSTER}
              label="ধোঁয়া-মুক্ত পথ — পরিচিতি ভিডিও"
              badge="প্রায় ১ মিনিটে পথটা দেখুন"
              width={1280}
              height={720}
              showPlayButton
              wrapperClassName="relative block mx-auto w-full overflow-hidden aspect-video rounded-3xl border border-gold-glow/30 bg-emerald-abyss shadow-[0_24px_56px_rgba(6,24,18,0.55),0_0_36px_rgba(245,201,71,0.14)]"
              videoClassName="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
