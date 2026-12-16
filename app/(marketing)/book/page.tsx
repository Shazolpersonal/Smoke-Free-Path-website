import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowLeft, Headphones, FileText, Smartphone } from "lucide-react";
import { BookPreviewReader } from "@/components/book/BookPreviewReader";
import { BOOK_PREVIEW_META } from "@/content";
import { BUNDLE_PRICE } from "@/lib/config";
import { ORDER_WHATSAPP_URL, GIFT_WHATSAPP_URL } from "@/lib/whatsapp";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

function formatBnNumber(value: number): string {
  return String(Math.round(value)).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export const metadata: Metadata = {
  title: "বই ও অডিওবুক (ফ্রি প্রিভিউ) | ধোঁয়া-মুক্ত পথ",
  description:
    "সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির ৪১ দিনের ইন্টারঅ্যাক্টিভ বই ও বাংলা অডিওবুক — বই পরিচিতি, অধ্যায় ১–৩ এবং SOS ৩ মিনিট গাইড এখনই ফ্রি পড়ুন ও শুনুন।",
  alternates: { canonical: "/book/" },
  openGraph: {
    title: "বই ও অডিওবুক (ফ্রি প্রিভিউ) | ধোঁয়া-মুক্ত পথ",
    description: "সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির ৪১ দিনের বই — পরিচিতি, অধ্যায় ১–৩ ও SOS গাইড ফ্রি পড়ুন ও শুনুন।",
    url: "/book/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function BookPage() {
  const bundlePriceBn = formatBnNumber(BUNDLE_PRICE);

  return (
    <div className="relative bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-cream-deep)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back link + Hero Strip */}
        <div className="mb-8 flex flex-col gap-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] py-1.5 text-emerald-deep hover:text-gold-bronze transition-colors font-noto-bengali font-semibold text-base self-start"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>মূল পেজে ফিরে যান</span>
          </Link>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-deep via-emerald-night to-emerald-abyss text-ink-on-dark p-6 sm:p-8 md:p-10 border border-gold-royal/35 shadow-luxe-lg relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 luxe-noise pointer-events-none"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
              <div className="max-w-3xl space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white-pure/10 border border-gold-royal/40 text-gold-glow text-xs font-bold font-hind-siliguri">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  ফ্রি ইন্টারঅ্যাক্টিভ বই ও অডিওবুক ট্রায়াল
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-hind-siliguri leading-[1.28] text-ink-on-dark">
                  {BOOK_PREVIEW_META.title} — {BOOK_PREVIEW_META.subtitle}
                </h1>
                <p className="text-base md:text-lg text-ink-on-dark-muted font-noto-bengali leading-[1.78] max-w-[66ch]">
                  ওয়েবসাইটেই সরাসরি বইয়ের পরিচিতি, অধ্যায় ১ থেকে ৩ এবং ৩ মিনিটের জরুরি SOS গাইড
                  পড়ুন ও বাংলা অডিওবুক শুনুন। সম্পূর্ণ ১৩টি অধ্যায়ের অফলাইন বই, ৩৫টি অডিও ট্র্যাক,
                  প্রিন্টেবল PDF ও ৩টি Android অ্যাপ একসাথে পাবেন মাত্র ৳{bundlePriceBn}-এ।
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1 text-xs sm:text-sm font-noto-bengali text-gold-glow">
                  <span className="inline-flex items-center gap-2 bg-white-pure/10 border border-gold-royal/25 px-3.5 py-2 rounded-xl">
                    <Headphones className="w-4 h-4 flex-none" aria-hidden="true" />
                    ৫টি ফ্রি অডিও ট্র্যাক এখনই শুনুন
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white-pure/10 border border-gold-royal/25 px-3.5 py-2 rounded-xl">
                    <FileText className="w-4 h-4 flex-none" aria-hidden="true" />
                    পূর্ণ বান্ডেলে প্রিন্টেবল PDF ও ৪১-দিনের ডায়েরি
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white-pure/10 border border-gold-royal/25 px-3.5 py-2 rounded-xl">
                    <Smartphone className="w-4 h-4 flex-none" aria-hidden="true" />
                    বই ও অডিও Android, iPhone ও PC-তে অফলাইনে চলে
                  </span>
                </div>
              </div>

              <div className="flex-none flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href={ORDER_WHATSAPP_URL}
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl bg-gold-royal text-charcoal font-bold text-base text-center font-noto-bengali hover:bg-gold-soft transition-colors shadow-lg luxe-cta-shimmer"
                >
                  সম্পূর্ণ সিস্টেম নিন — ৳{bundlePriceBn}
                </Link>
                <Link
                  href={GIFT_WHATSAPP_URL}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-xl border border-gold-royal/55 text-gold-glow font-bold text-center text-sm sm:text-base font-noto-bengali hover:bg-white-pure/10 transition-colors"
                >
                  প্রিয়জনকে উপহার দিন
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Full Interactive Reader */}
        <BookPreviewReader mode="full" />
      </div>
    </div>
  );
}
