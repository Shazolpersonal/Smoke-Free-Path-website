"use client";

import { useEffect, useState } from "react";
import { ShareBar } from "@/components/ui/ShareBar";
import { SITE_URL, WHATSAPP_NUMBER, toIntlBdPhone } from "@/lib/config";

const whatsappHelpUrl = `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(
  "আসসালামু আলাইকুম, অর্ডার করেছি কিন্তু ডাউনলোড লিংক এখনো পাইনি। একটু দেখবেন?"
)}`;

export default function ThankYouPage() {
  const [isGift, setIsGift] = useState(false);
  useEffect(() => {
    setIsGift(new URLSearchParams(window.location.search).get("gift") === "1");
  }, []);
  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white-pure rounded-3xl p-6 sm:p-8 md:p-12 shadow-luxe-lg border border-gold-royal/25">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-emerald-deep/10 text-emerald-deep rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-deep/20">
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-emerald-deep mb-3 font-hind-siliguri leading-snug">
            {isGift ? "উপহারটি পৌঁছে যাবে ইনশাআল্লাহ" : "ধন্যবাদ!"}
          </h1>
          <p className="text-lg md:text-xl text-charcoal/90 font-noto-bengali leading-relaxed">
            {isGift
              ? "প্রিয়জনের জন্য আপনার এই ভালোবাসাই হয়তো তাঁর মুক্তির শুরু। আল্লাহ কবুল করুন।"
              : "আপনার মুক্তির যাত্রা শুরু হয়ে গেছে।"}
          </p>
        </div>

        <div className="bg-cream-parchment/65 p-6 md:p-8 rounded-2xl border border-emerald-deep/12 mb-10">
          <h2 className="text-2xl font-bold text-emerald-deep mb-6 font-hind-siliguri border-b border-emerald-deep/12 pb-3">
            পরবর্তী ধাপ:
          </h2>
          <ul className="space-y-4 font-noto-bengali text-base md:text-lg leading-[1.75] text-charcoal/90">
            <li className="flex items-start gap-3">
              <span className="text-emerald-deep shrink-0" aria-hidden="true">✅</span>
              <span>আপনার অর্ডার ও পেমেন্ট তথ্য গৃহীত হয়েছে</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="shrink-0" aria-hidden="true">💬</span>
              <span>অর্ডার পৌঁছালে সজল নিজে আপনার WhatsApp-এ প্রাপ্তির খবর জানিয়ে দেবেন</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-gold-bronze shrink-0" aria-hidden="true">⏳</span>
              <span>পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে (ইমেইল দিয়ে থাকলে; না দিলে WhatsApp-এই পাবেন)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="shrink-0" aria-hidden="true">📧</span>
              <span>লিংকে পাবেন ৩টি অ্যাপ + ১৩টি অধ্যায়ের অফলাইন ইন্টারঅ্যাক্টিভ বই, ৩২টি অডিও ও PDF</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="shrink-0" aria-hidden="true">📱</span>
              <span>{isGift ? "লিংকটি প্রিয়জনকে পৌঁছে দিন, আর পাশে থাকুন — প্রথম দিনগুলোতে আপনার সঙ্গই সবচেয়ে বড় সাহায্য" : "ফোন বা কম্পিউটারে সেটআপ করে ৪১ দিনের মুক্তির যাত্রা শুরু করুন"}</span>
            </li>
          </ul>
        </div>

        <div className="text-center border-t border-emerald-deep/12 pt-8">
          <h3 className="text-xl font-bold text-charcoal mb-6 font-hind-siliguri">
            প্রিয়জন বা বন্ধুদের জানিয়ে দিন
          </h3>
          <div className="flex justify-center mb-8">
            <ShareBar
              url={SITE_URL}
              message="আমি একটি অসাধারণ পূর্ণাঙ্গ সিস্টেম (৩টি অ্যাপ + ৪১ দিনের ইন্টারঅ্যাক্টিভ বই ও অডিওবুক) খুঁজে পেয়েছি যা সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা ছাড়তে সাহায্য করে। যদি আপনি বা আপনার পরিচিত কেউ মুক্তি চান, এটি দেখুন:"
            />
          </div>
          <div className="text-ink-muted text-base font-noto-bengali space-y-4 leading-relaxed">
            <p>৬ ঘণ্টা পার হলেও লিংক না পেলে, বা যেকোনো সাহায্য লাগলে, সরাসরি WhatsApp-এ জানান:</p>
            <a
              href={whatsappHelpUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] rounded-xl bg-emerald-deep px-6 py-3 font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright hover:shadow-luxe-md hover:-translate-y-0.5 active:scale-[0.98]"
            >
              WhatsApp-এ জানান
            </a>
            <p>ইমেইল খুঁজে পাচ্ছেন না? অনুগ্রহ করে স্প্যাম বা প্রমোশনস ফোল্ডার দেখে নিন — লিংক WhatsApp-এও যাবে।</p>
          </div>
        </div>
      </div>
    </div>
  );
}
