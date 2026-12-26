"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { TRUST_SECTION } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

/**
 * বিশ্বাসের অংশ — তিনটি কার্ডেই মূল কথা:
 * আগে ফ্রি দেখে সিদ্ধান্ত, ডেলিভারির আসল তথ্য, ফেরতের সংক্ষেপ
 * (পূর্ণ শর্ত রিফান্ড পলিসি ও দামের অংশে একবার আছে)।
 * সাজানো মতামত আসল মানুষের বলে নয়: উদাহরণগুলো কাল্পনিক,
 * শিরোনামে একবারই বলা, ভাঁজে (<details>) রাখা।
 */
const TRUST_CARDS = [
  {
    title: "আগে ফ্রি, তারপর সিদ্ধান্ত",
    body: "বইয়ের পরিচিতি, অধ্যায় ১–৩, SOS গাইড আর ৫টি অডিও টাকা ও লগইন ছাড়াই পড়ুন-শুনুন। ভালো না লাগলে কেনার দরকার নেই।",
  },
  {
    title: "ডেলিভারি WhatsApp-এই",
    body: "আগে WhatsApp-এ বার্তা, তারপর পেমেন্ট নম্বরে টাকা, TrxID অথবা স্ক্রিনশট যেকোনো একটা পাঠালেই যাচাই, তারপর ডেলিভারি — সকাল ৯টা–রাত ১১টা, টাকা যাচাইয়ের পর ১ ঘণ্টার মধ্যে WhatsApp-এ।",
  },
  {
    title: "কাজ না হলে টাকা ফেরত",
    body: "পুরো ৪১ দিন মেনে চলেও কাজ না হলে প্রমাণ ছাড়া ৩টি কারণে চার্জসহ পুরো টাকা ফেরত। আবেদন WhatsApp-এও করা যাবে।",
    link: { href: "/policy/refund", label: "পূর্ণ শর্ত পড়ুন →" },
  },
] as const;

export function ReviewsCompact() {
  return (
    <SectionWrapper
      id="reviews"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,#F5F1E5_100%)] !py-12 md:!py-20 scroll-mt-20"
    >
      <div aria-hidden="true" className="absolute inset-0 luxe-noise-light pointer-events-none" />
      <motion.div
        className="relative z-10 max-w-5xl mx-auto space-y-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <div className="text-center space-y-3">
          <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-emerald-deep font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
            {TRUST_SECTION.heading}
          </h2>
          <p className="text-[17px] sm:text-lg text-charcoal/80 font-noto-bengali leading-[1.75] max-w-[60ch] mx-auto">
            {TRUST_SECTION.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl bg-white-pure border border-emerald-deep/10 p-6 shadow-luxe-sm space-y-3"
            >
              <h3 className="text-lg sm:text-xl font-bold text-emerald-deep font-hind-siliguri leading-[1.45]">
                {card.title}
              </h3>
              <p className="text-[17px] text-charcoal/90 font-noto-bengali leading-[1.75]">
                {card.body}
              </p>
              {"link" in card && card.link ? (
                <Link
                  href={card.link.href}
                  className="inline-flex items-center min-h-[44px] text-[15px] text-emerald-deep underline underline-offset-4 decoration-emerald-deep/30 hover:text-gold-bronze transition-colors font-hind-siliguri"
                >
                  {card.link.label}
                </Link>
              ) : null}
            </article>
          ))}
        </div>


        {/* কাল্পনিক উদাহরণ — শিরোনামে একবারই বলা, বাকিটা ভাঁজে */}
        <details className="group rounded-2xl bg-white-pure border border-gold-royal/25 shadow-luxe-sm">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-hind-siliguri text-[17px] font-bold text-emerald-deep [&::-webkit-details-marker]:hidden">
            <span>কাল্পনিক উদাহরণ — এই পথে চললে আপনার দিনটা এমন হতে পারে</span>
            <span
              aria-hidden="true"
              className="flex-none text-gold-bronze transition-transform duration-300 group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <div className="space-y-6 border-t border-emerald-deep/10 px-6 py-6">
            {TRUST_SECTION.examples.map((example) => (
              <article key={example.title} className="space-y-2">
                <h3 className="text-[17px] font-bold text-emerald-deep font-hind-siliguri">
                  {example.title}
                </h3>
                <p className="text-[17px] text-charcoal/90 font-noto-bengali leading-[1.75]">
                  {example.body}
                </p>
                <p className="text-sm text-ink-muted font-noto-bengali leading-[1.7]">
                  ব্যবহার: {example.tool}
                </p>
              </article>
            ))}
          </div>
        </details>

      </motion.div>
    </SectionWrapper>
  );
}
