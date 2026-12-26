import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowLeft, Headphones, Smartphone, ShieldCheck, RotateCcw } from "lucide-react";
import { BookPreviewReader } from "@/components/book/BookPreviewReader";
import { BOOK_PREVIEW_META } from "@/content";
import { BUNDLE_PRICE } from "@/lib/config";
import { orderWhatsAppUrl, giftWhatsAppUrl, questionWhatsAppUrl } from "@/lib/whatsapp";
import { PaymentNumbers } from "@/components/commerce/PaymentNumbers";
import { DELIVERY_LINE, GATE_LINE, REFUND_LINE } from "@/lib/site-copy";

const FREE_AUDIOS = [
  { src: "/audio/book-preview/ch_00.mp3", title: "১. শুরুর কথা, গল্প ও জরুরি সতর্কতা" },
  { src: "/audio/book-preview/ch_01.mp3", title: "২. অধ্যায় ১ — নেশার খাঁচা ও ছয়টি মিথ্যা অজুহাত" },
  { src: "/audio/book-preview/ch_02.mp3", title: "৩. অধ্যায় ২ — খুশির সুইচ নষ্ট হওয়ার গল্প" },
  { src: "/audio/book-preview/ch_03.mp3", title: "৪. অধ্যায় ৩ — আপনি কোন ধাপে আছেন?" },
  { src: "/audio/book-preview/sos_3min_guide.mp3", title: "৫. SOS — ৩ মিনিটের জরুরি উদ্ধার" },
] as const;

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
    <div className="relative bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-cream-deep)_100%)] min-h-screen pt-24 md:pt-28 pb-20 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back link + Hero Strip */}
        <div className="mb-8 flex flex-col gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] py-1.5 text-emerald-deep hover:text-gold-bronze transition-colors font-noto-bengali text-[17px] self-start"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>মূল পেজে ফিরে যান</span>
          </Link>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-deep via-emerald-night to-emerald-abyss text-ink-on-dark p-6 sm:p-8 md:p-10 border border-gold-royal/35 shadow-luxe-lg relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 luxe-noise pointer-events-none"
            />
            <div className="relative z-10 space-y-6">
              <div className="max-w-3xl space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white-pure/10 border border-gold-royal/40 text-gold-glow text-sm font-bold font-hind-siliguri">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  আপনার ফ্রি গাইড · কিনতে বাধ্য নন
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold font-hind-siliguri leading-[1.3] text-ink-on-dark">
                  আপনার ফ্রি গাইড
                </h1>
                <p className="font-hind-siliguri text-lg text-gold-glow leading-[1.6]">
                  {BOOK_PREVIEW_META.title} — {BOOK_PREVIEW_META.subtitle}
                </p>
                {/* ৩ লাইন ভূমিকা — কতটুকু ফ্রি, টাকা/লগইন নয় */}
                <div className="space-y-2 text-[17px] md:text-lg text-ink-on-dark font-noto-bengali leading-[1.75]">
                  <p>বইয়ের পরিচিতি, অধ্যায় ১–৩ আর ৩ মিনিটের SOS গাইড — পুরোটাই ফ্রি।</p>
                  <p>সাথে ৫টি বাংলা অডিও এখনই শুনতে পারবেন।</p>
                  <p>টাকা লাগবে না, লগইনও নয়। ভালো লাগলে তবেই সম্পূর্ণ প্যাকেজের সিদ্ধান্ত নিন।</p>
                </div>
                <div className="grid gap-2 sm:grid-cols-2" aria-label="ফ্রি গাইড বনাম সম্পূর্ণ প্যাকেজ">
                  <p className="rounded-xl bg-white-pure/[0.08] px-4 py-3 font-noto-bengali text-[15px] leading-[1.7]">
                    <strong className="font-hind-siliguri text-gold-glow">ফ্রি গাইডে:</strong> বইয়ের শুরু, অধ্যায় ১–৩ ও ৫টি অডিও।
                  </p>
                  <p className="rounded-xl border border-gold-royal/50 bg-white-pure/[0.1] px-4 py-3 font-noto-bengali text-[15px] leading-[1.7]">
                    <strong className="font-hind-siliguri text-gold-glow">সম্পূর্ণ প্যাকেজে:</strong> পুরো বই, ৪১ দিনের ডায়েরি, ৩৫টি অডিও ও তিন অ্যাপ — সবসহ একবারই ৳{bundlePriceBn}।
                  </p>
                </div>
                <p className="text-sm text-ink-on-dark-muted font-noto-bengali leading-[1.7]">
                  বই ও অডিও সব ফোনে চলবে; অ্যাপ ৩টি শুধু Android-এ।
                </p>
              </div>

              {/* ৫টি ফ্রি অডিও একসঙ্গে দৃশ্যমান তালিকায় — ট্যাবে লুকানো নয় */}
              <div className="max-w-xl space-y-2.5">
                <p className="flex items-center gap-2 font-hind-siliguri text-lg font-bold text-gold-glow">
                  <Headphones className="w-6 h-6 flex-none" aria-hidden="true" />
                  ৫টি অডিও শুনুন — ফ্রি
                </p>
                <ul className="space-y-2.5">
                  {FREE_AUDIOS.map((a) => (
                    <li key={a.src} className="rounded-xl bg-white-pure/[0.06] px-3.5 py-3">
                      <p className="mb-2 font-noto-bengali text-[15px] font-semibold leading-[1.6] text-ink-on-dark">
                        {a.title}
                      </p>
                      <audio
                        controls
                        preload="none"
                        src={a.src}
                        aria-label={`ফ্রি অডিও: ${a.title}`}
                        className="h-11 w-full rounded-lg bg-gold-royal"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#free-guide-reader"
                  className="inline-flex items-center justify-center min-h-[60px] px-8 py-4 rounded-xl border-2 border-gold-royal/60 text-gold-glow font-bold text-lg text-center font-hind-siliguri hover:bg-white-pure/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                >
                  পড়া শুরু করুন ↓
                </a>
                <Link
                  href={giftWhatsAppUrl("বই")}
                  data-place="বই-উপহার"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[48px] px-4 py-2 text-gold-glow font-hind-siliguri text-[15px] underline underline-offset-4 hover:text-white-pure transition-colors"
                >
                  প্রিয়জনকে উপহার দিন
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ছোট জয় — পড়া শুরুর আগেই একটা শ্বাস */}
        <section aria-label="ছোট জয়: শ্বাসের অনুশীলন" className="mb-8 rounded-3xl border border-gold-bronze/30 bg-cream-parchment p-5 sm:p-6">
          <p className="font-hind-siliguri text-sm font-bold text-gold-bronze">আগে একটা ছোট জয়</p>
          <h2 className="mt-1 font-hind-siliguri text-xl font-bold text-emerald-deep sm:text-2xl">টান উঠলে প্রথমে শ্বাস — ৪ · ৪ · ৫</h2>
          <p className="mt-2 font-noto-bengali text-base leading-[1.7] text-ink-muted">
            ৪ সেকেন্ড শ্বাস নিন, ৪ সেকেন্ড ধরে রাখুন, ৫ সেকেন্ডে ছাড়ুন। তিনবার করুন।
            এটাই বইয়ের SOS শ্বাসের শুরু — ফ্রি গাইডে পুরো ৩ মিনিটের পথ আছে। তিনবার শেষ? এটাই আজকের ছোট জয়। অস্বস্তি লাগলে থামুন, স্বাভাবিক শ্বাস নিন।
          </p>
          <ol className="mt-4 flex flex-wrap gap-2 font-noto-bengali text-sm font-semibold text-emerald-deep">
            <li className="rounded-full bg-white-pure/70 px-3 py-1.5">১ · শ্বাস</li>
            <li className="rounded-full bg-white-pure/70 px-3 py-1.5">২ · ফ্রি পড়া ও শোনা</li>
            <li className="rounded-full bg-white-pure/70 px-3 py-1.5">৩ · ভালো লাগলে অর্ডার</li>
          </ol>
        </section>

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
            সম্পূর্ণ প্যাকেজ — সবসহ একবারই ৳{bundlePriceBn}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white-pure/[0.06] p-4">
              <h3 className="font-hind-siliguri text-lg font-bold text-gold-glow">ফ্রি গাইডে যা পেলেন</h3>
              <ul className="mt-2 space-y-1.5 font-noto-bengali text-base leading-[1.7]">
                <li>✓ বইয়ের শুরু ও অধ্যায় ১–৩</li>
                <li>✓ ৫টি অডিও ও SOS গাইড</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-gold-royal/50 bg-white-pure/[0.1] p-4">
              <h3 className="font-hind-siliguri text-lg font-bold text-gold-glow">সম্পূর্ণ প্যাকেজে যা আরও পাবেন</h3>
              <ul className="mt-2 space-y-1.5 font-noto-bengali text-base leading-[1.7]">
                <li>✓ পুরো বই (১৩ অধ্যায়) + ৪১ দিনের ডায়েরি</li>
                <li>✓ ৩৫টি অডিও + প্রিন্টেবল PDF</li>
                <li>✓ তিন অ্যাপ — মুহূর্ত ব্রেথ, ৩৬৯, পদক্ষেপ (শুধু Android)</li>
              </ul>
            </div>
          </div>
          <p className="mt-3 font-noto-bengali text-sm text-ink-on-dark-muted">
            বই ও অডিও iPhone ও কম্পিউটারেও চলবে; অ্যাপ শুধু Android-এ।
          </p>

          <ol className="mt-6 grid gap-3 font-noto-bengali text-base leading-[1.7] md:grid-cols-3">
            <li className="rounded-2xl bg-white-pure/[0.06] p-4">
              <strong className="font-hind-siliguri text-gold-glow">১. আগে WhatsApp-এ বার্তা</strong>
              <br />নিচের বোতামের তৈরি বার্তাটা পাঠালেই হবে।
            </li>
            <li className="rounded-2xl bg-white-pure/[0.06] p-4">
              <strong className="font-hind-siliguri text-gold-glow">২. তারপর পেমেন্ট নম্বরে টাকা</strong>
              <br />বিকাশ/নগদে ৳৩৬৯। পেমেন্ট নম্বর নিচেই দেওয়া আছে; পাঠানোর আগে হিসাবের নাম <strong>সজল ইসলাম</strong> মিলিয়ে নিন। WhatsApp নম্বরে টাকা নয়।
            </li>
            <li className="rounded-2xl bg-white-pure/[0.06] p-4">
              <strong className="font-hind-siliguri text-gold-glow">৩. প্রমাণ, যাচাই, ডেলিভারি</strong>
              <br />TrxID অথবা স্ক্রিনশট যেকোনো একটা পাঠালেই যাচাই, তারপর ডেলিভারি — {DELIVERY_LINE}।
            </li>
          </ol>

          <div className="mt-6">
            <PaymentNumbers dark />
            <p className="mt-3 font-noto-bengali text-sm leading-[1.7] text-ink-on-dark-muted">
              পাঠাবেন ৳৩৬৯। Send Money চার্জ থাকলে আলাদা — মোটটা আপনার
              অ্যাপেই দেখাবে। ফেরতে চার্জসহ পুরো টাকা ফেরত। টাকা পাঠানোর পর
              TrxID অথবা স্ক্রিনশট, যেকোনো একটা WhatsApp-এ পাঠান। TrxID পাঠালে
              এভাবে লিখতে পারেন:{" "}
              <strong>পেমেন্ট করেছি। মাধ্যম: বিকাশ/নগদ। TrxID: ______। সময়: ______।</strong>
            </p>
          </div>

          <div className="mt-6 grid gap-3 font-noto-bengali text-sm leading-[1.7] sm:grid-cols-3">
            <p className="flex gap-2">
              <RotateCcw className="mt-1 h-4 w-4 flex-none text-gold-glow" aria-hidden="true" />
              {REFUND_LINE}। আবেদন WhatsApp-এও করা যাবে।
            </p>
            <p className="flex gap-2">
              <ShieldCheck className="mt-1 h-4 w-4 flex-none text-gold-glow" aria-hidden="true" />
              আপনার PIN বা OTP কখনো চাওয়া হবে না। কেউ চাইলে টাকা পাঠাবেন না।
            </p>
            <p className="flex gap-2">
              <Smartphone className="mt-1 h-4 w-4 flex-none text-gold-glow" aria-hidden="true" />
              আজ প্রস্তুতি, পরের সকাল দিন ১ — নিজের গতিতে শুরু করুন।
            </p>
          </div>

          <p className="mt-7 font-noto-bengali text-sm leading-[1.7] text-ink-on-dark-muted">
            {GATE_LINE}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={orderWhatsAppUrl("বই")}
              data-place="বই-শেষ-অর্ডার"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-gold-royal px-6 py-4 text-center font-hind-siliguri text-lg font-bold text-charcoal shadow-lg transition-colors hover:bg-gold-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow sm:w-auto sm:min-w-[22rem]"
            >
              WhatsApp-এ অর্ডার করুন — ৳{bundlePriceBn}
            </a>
            <a
              href={questionWhatsAppUrl("বই")}
              data-place="বই-শেষ-প্রশ্ন"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border-2 border-gold-royal/60 px-6 py-4 text-center font-hind-siliguri text-lg font-bold text-gold-glow transition-colors hover:bg-white-pure/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow sm:w-auto"
            >
              আগে প্রশ্ন করুন
            </a>
          </div>
          <p className="mt-4 font-noto-bengali text-sm leading-[1.7] text-ink-on-dark-muted">
            একবারের পেমেন্ট — মাসিক চার্জ নেই। একবার কিনলে প্যাকেজ আপনার কাছেই থাকবে। ছাপানো বই/কুরিয়ার নয়; পুরো প্যাকেজ ডিজিটাল, WhatsApp-এই পাবেন।
          </p>
          <p className="mt-2 font-noto-bengali text-sm text-ink-on-dark-muted">
            বোতামে চাপ দিলেই টাকা কাটবে না — আগে WhatsApp-এ কথা হবে, তারপর আপনার সিদ্ধান্ত। প্রশ্ন করলেই কিনতে হবে না। আপনার পরিচয় গোপন থাকবে।
          </p>
        </section>
      </div>
    </div>
  );
}
