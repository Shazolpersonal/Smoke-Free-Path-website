import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowLeft, Headphones, FileText, Smartphone, ShieldCheck, Truck, RotateCcw } from "lucide-react";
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
                  আপনার ফ্রি গাইড · কিনতে বাধ্য নন
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-hind-siliguri leading-[1.28] text-ink-on-dark">
                  আপনার ফ্রি গাইড
                </h1>
                <p className="font-hind-siliguri text-lg font-semibold text-gold-glow">
                  {BOOK_PREVIEW_META.title} — {BOOK_PREVIEW_META.subtitle}
                </p>
                <p className="text-base md:text-lg text-ink-on-dark-muted font-noto-bengali leading-[1.78] max-w-[66ch]">
                  এখানে যা ফ্রি পাচ্ছেন: বইয়ের পরিচিতি, অধ্যায় ১ থেকে ৩, ৩ মিনিটের জরুরি SOS গাইড
                  এবং ৫টি বাংলা অডিও। টাকা বা লগইন লাগবে না। পড়ে-শুনে ভালো লাগলে তবেই সম্পূর্ণ
                  প্যাকেজের সিদ্ধান্ত নিন — প্রিভিউ শেষে সব তথ্য পরিষ্কার করে দেওয়া আছে।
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
                <a
                  href="#free-guide-reader"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-xl bg-gold-royal text-charcoal font-bold text-base text-center font-noto-bengali hover:bg-gold-soft transition-colors shadow-lg luxe-cta-shimmer"
                >
                  ফ্রি গাইড পড়া শুরু করুন ↓
                </a>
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
        <div id="free-guide-reader" className="scroll-mt-28">
          <BookPreviewReader mode="full" />
        </div>

        {/* প্রিভিউ শেষে অর্ডার কার্ড — সব শর্ত এক জায়গায়, চাপ ছাড়া */}
        <section
          id="order-card"
          aria-labelledby="order-card-heading"
          className="mt-12 scroll-mt-28 rounded-3xl border border-gold-royal/40 bg-gradient-to-br from-emerald-deep via-emerald-night to-emerald-abyss p-6 text-ink-on-dark shadow-luxe-lg sm:p-8 md:p-10"
        >
          <p className="font-hind-siliguri text-sm font-bold text-gold-glow">
            ভালো লাগলে তবেই সিদ্ধান্ত নিন
          </p>
          <h2
            id="order-card-heading"
            className="mt-2 font-hind-siliguri text-2xl font-bold leading-[1.3] sm:text-3xl"
          >
            সম্পূর্ণ প্যাকেজ — একবারই ৳{bundlePriceBn}
          </h2>
          <ul className="mt-5 grid gap-2.5 font-noto-bengali text-base leading-[1.7] sm:grid-cols-2">
            <li>✓ সম্পূর্ণ বই — ১৩টি অধ্যায় + ৪১ দিনের ডায়েরি</li>
            <li>✓ ৩৫টি বাংলা অডিও</li>
            <li>✓ ৩টি অ্যাপ (শুধু Android-এ চলবে)</li>
            <li>✓ প্রিন্টেবল PDF</li>
          </ul>
          <p className="mt-3 font-noto-bengali text-sm text-ink-on-dark-muted">
            বই ও অডিও iPhone ও কম্পিউটারেও চলবে; অ্যাপ শুধু Android-এ।
          </p>

          <ol className="mt-6 grid gap-3 font-noto-bengali text-base leading-[1.7] md:grid-cols-3">
            <li className="rounded-2xl bg-white-pure/[0.06] p-4">
              <strong className="font-hind-siliguri text-gold-glow">১. WhatsApp-এ অর্ডার</strong>
              <br />নিচের বোতামে চাপ দিলে তৈরি বার্তা যাবে।
            </li>
            <li className="rounded-2xl bg-white-pure/[0.06] p-4">
              <strong className="font-hind-siliguri text-gold-glow">২. বিকাশ/নগদে পেমেন্ট</strong>
              <br />পাঠানোর আগে হিসাবের নাম <strong>সজল ইসলাম</strong> মিলিয়ে নিন।
            </li>
            <li className="rounded-2xl bg-white-pure/[0.06] p-4">
              <strong className="font-hind-siliguri text-gold-glow">৩. WhatsApp-এ ডেলিভারি</strong>
              <br />যাচাইয়ের পর সকাল ৯টা–রাত ১১টার মধ্যে ১ ঘণ্টায় প্যাকেজ পৌঁছাবে।
            </li>
          </ol>

          <div className="mt-6 grid gap-3 font-noto-bengali text-sm leading-[1.7] sm:grid-cols-3">
            <p className="flex gap-2">
              <RotateCcw className="mt-1 h-4 w-4 flex-none text-gold-glow" aria-hidden="true" />
              পুরো ৪১ দিন মেনে চলেও কাজ না হলে প্রমাণ ছাড়া শুধু ৩টি কারণ লিখে পাঠান — চার্জসহ পুরো টাকা ফেরত।
            </p>
            <p className="flex gap-2">
              <ShieldCheck className="mt-1 h-4 w-4 flex-none text-gold-glow" aria-hidden="true" />
              আপনার PIN বা OTP কখনো চাওয়া হবে না। কেউ চাইলে টাকা পাঠাবেন না।
            </p>
            <p className="flex gap-2">
              <Truck className="mt-1 h-4 w-4 flex-none text-gold-glow" aria-hidden="true" />
              আজ প্রস্তুতি, পরের সকাল দিন ১ — নিজের গতিতে শুরু করুন।
            </p>
          </div>

          <a
            href={ORDER_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-gold-royal px-6 py-4 text-center font-hind-siliguri text-lg font-bold text-charcoal shadow-lg transition-colors hover:bg-gold-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow sm:w-auto sm:min-w-[22rem]"
          >
            WhatsApp-এ অর্ডার করুন — ৳{bundlePriceBn}
          </a>
          <p className="mt-3 font-noto-bengali text-xs text-ink-on-dark-muted">
            বোতামে চাপ দিলেই টাকা কাটবে না — আগে WhatsApp-এ কথা হবে, তারপর আপনার সিদ্ধান্ত।
          </p>
        </section>
      </div>
    </div>
  );
}
