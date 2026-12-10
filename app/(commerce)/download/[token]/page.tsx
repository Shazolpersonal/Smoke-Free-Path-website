import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ডাউনলোড | ধোঁয়া-মুক্ত পথ",
  description:
    "অর্ডার সফল হলে ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে (ইমেইল দিয়ে থাকলে), সাধারণত ৬ ঘণ্টার মধ্যে।",
  alternates: { canonical: "/download/inbox/" },
  openGraph: {
    title: "ডাউনলোড | ধোঁয়া-মুক্ত পথ",
    description:
      "অর্ডার সফল হলে ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে (ইমেইল দিয়ে থাকলে)।",
    url: "/download/inbox/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
  robots: {
    index: false,
    follow: false,
  },
};

// Token-gated downloads are currently manual: the operator receives an
// order email (via Cloudflare Worker → Resend), verifies the bKash/Nagad
// transaction, and emails the customer a Google Drive APK bundle link.
//
// This route exists only so incoming magic-link emails that use
// `/download/<token>` don't 404. It renders a single "come back later"
// landing screen with clear next steps. The `token` param is not
// validated — validation happens out-of-band by the operator.
export function generateStaticParams() {
  return [{ token: "inbox" }];
}

export default function DownloadPage() {
  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white-pure rounded-3xl shadow-luxe-lg border border-gold-royal/25 overflow-hidden">
        {/* Header band */}
        <div className="bg-[linear-gradient(135deg,var(--color-emerald-abyss)_0%,var(--color-emerald-deep)_100%)] text-ink-on-dark p-8 sm:p-10 md:p-12 text-center border-b border-gold-royal/25">
          <div className="w-16 h-16 mx-auto mb-6 bg-white-pure/12 rounded-full flex items-center justify-center border border-gold-royal/30">
            <svg
              className="w-8 h-8 text-gold-glow"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-hind-siliguri text-ink-on-dark leading-snug">
            অর্ডার পৌঁছেছে, আলহামদুলিল্লাহ
          </h1>
          <p className="text-base md:text-lg text-ink-on-dark-muted font-noto-bengali leading-relaxed">
            প্রাপ্তির খবর আমি নিজে আপনার WhatsApp-এ জানিয়ে দেব। ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে (ইমেইল দিয়ে থাকলে)।
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 md:p-12 space-y-8">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-emerald-deep mb-5 font-hind-siliguri">
              কীভাবে আপনার অ্যাপ ও বইগুলো পাবেন?
            </h2>
            <ol className="space-y-4 font-noto-bengali text-base leading-[1.75] text-charcoal/90">
              <li className="flex gap-4">
                <span className="flex-none w-8 h-8 rounded-full bg-emerald-deep/10 text-emerald-deep font-bold font-hind-siliguri flex items-center justify-center text-sm">
                  ১
                </span>
                <span>
                  অর্ডার পৌঁছালে <strong>আমি নিজে আপনার WhatsApp-এ</strong> প্রাপ্তির খবর জানিয়ে দেব।
                </span>
              </li>
              <li className="flex gap-4">
                <span className="flex-none w-8 h-8 rounded-full bg-emerald-deep/10 text-emerald-deep font-bold font-hind-siliguri flex items-center justify-center text-sm">
                  ২
                </span>
                  <span>
                    আমি আপনার বিকাশ বা নগদ লেনদেন যাচাই করে নিই —{" "}
                    <strong>পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ডাউনলোড লিংক যাবে।</strong>
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-none w-8 h-8 rounded-full bg-emerald-deep/10 text-emerald-deep font-bold font-hind-siliguri flex items-center justify-center text-sm">
                    ৩
                  </span>
                  <span>
                    যাচাই সম্পন্ন হলে আপনার WhatsApp ও ইমেইলে (দিলে) ৩টি Android APK এবং ১৩টি অধ্যায়ের সম্পূর্ণ অফলাইন ইন্টারঅ্যাক্টিভ বই (HTML PWA + ৩২টি অডিও + প্রিন্টেবল PDF)-এর{" "}
                    <strong>Google Drive ডাউনলোড লিংক</strong> পাঠানো হবে।
                  </span>
              </li>
              <li className="flex gap-4">
                <span className="flex-none w-8 h-8 rounded-full bg-gold-royal/15 text-gold-bronze font-bold font-hind-siliguri flex items-center justify-center text-sm">
                  ৪
                </span>
                <span>
                  অ্যাপগুলো ইনস্টল করুন এবং যেকোনো ডিভাইসে অফলাইন বইটি খুলে যাত্রা শুরু করুন।{" "}
                  <Link
                    href="/install-guide"
                    className="text-emerald-deep font-bold underline hover:text-gold-bronze"
                  >
                    ইনস্টল ও বই ব্যবহার গাইড দেখুন →
                  </Link>
                </span>
              </li>
            </ol>
          </div>

          <div className="rounded-2xl bg-cream-parchment border border-gold-royal/30 p-6">
            <h3 className="font-bold text-lg text-charcoal mb-3 font-hind-siliguri">
              ⏰ ৬ ঘণ্টা পেরিয়ে গেছে? লিংক পাননি?
            </h3>
            <ul className="text-base text-charcoal/90 space-y-2 font-noto-bengali leading-relaxed">
              <li>
                ১. ইমেইল দিয়ে থাকলে <strong>স্প্যাম বা প্রমোশনস ফোল্ডার</strong> দেখে নিন
              </li>
              <li>
                ২. অর্ডারের সময় সঠিক WhatsApp নম্বর দিয়েছেন কিনা যাচাই করে নিন
              </li>
              <li>
                ৩. তবুও না পেলে আমাকে{" "}
                <Link href="/contact" className="text-emerald-deep font-bold underline hover:text-gold-bronze">
                  WhatsApp বা ইমেইলে
                </Link>{" "}
                জানান — দ্রুত সমাধান করে দেবো
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center min-h-[48px] text-center rounded-xl border-2 border-emerald-deep/20 px-6 py-3 font-bold text-base text-charcoal hover:border-emerald-deep hover:text-emerald-deep transition-colors font-hind-siliguri"
            >
              হোমে ফিরে যান
            </Link>
            <Link
              href="/contact"
              className="flex-1 inline-flex items-center justify-center min-h-[48px] text-center rounded-xl bg-emerald-deep px-6 py-3 font-bold text-base text-white-pure shadow-luxe-md hover:bg-emerald-bright hover:shadow-luxe-lg hover:-translate-y-0.5 transition-all font-hind-siliguri"
            >
              সাহায্য দরকার?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
