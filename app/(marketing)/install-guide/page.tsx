import type { Metadata } from "next";
import {
  WHATSAPP_NUMBER,
  SUPPORT_EMAIL,
  toIntlBdPhone,
} from "@/lib/config";
import { InstallGuideTabs } from "@/components/sections/InstallGuideTabs";

export const metadata: Metadata = {
  title: "ইনস্টল ও ব্যবহার গাইড | ধোঁয়া-মুক্ত পথ",
  description:
    "কীভাবে ৩টি Android অ্যাপ ইনস্টল করবেন এবং অফলাইন ইন্টারঅ্যাক্টিভ বই, অডিওবুক (৩২টি অডিও) ও PDF ব্যবহার করবেন তার বিস্তারিত গাইড।",
  alternates: { canonical: "/install-guide/" },
  openGraph: {
    title: "ইনস্টল ও ব্যবহার গাইড | ধোঁয়া-মুক্ত পথ",
    description: "কীভাবে ৩টি Android অ্যাপ ইনস্টল করবেন এবং অফলাইন বই, অডিওবুক ও PDF ব্যবহার করবেন তার সহজ গাইড।",
    url: "/install-guide/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

const WA_SUPPORT_HREF = `https://wa.me/${toIntlBdPhone(
  WHATSAPP_NUMBER,
)}?text=${encodeURIComponent(
  "আসসালামু আলাইকুম। আমি অ্যাপ ও বই সেটআপ করতে সাহায্য চাই।",
)}`;

export default function InstallGuidePage() {
  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-deep mb-5 font-hind-siliguri text-center leading-snug">
          কীভাবে ইনস্টল ও ব্যবহার করবেন?
        </h1>

        <p className="text-lg md:text-xl text-ink-muted text-center mb-6 font-noto-bengali max-w-2xl mx-auto leading-[1.75]">
          চিন্তা করবেন না — Android অ্যাপ ইনস্টল করা এবং অফলাইন বই, অডিওবুক ও PDF ব্যবহার করা খুবই সহজ!
        </p>

        <div className="max-w-xl mx-auto mb-12 rounded-2xl bg-white-pure border border-emerald-deep/15 px-6 py-4 text-center shadow-luxe-sm font-noto-bengali text-base md:text-lg text-charcoal space-y-1">
          <p className="font-semibold text-emerald-deep">
            অ্যাপ ৩টি শুধু Android-এ চলে।
          </p>
          <p>বই ও অডিও iPhone ও কম্পিউটারেও চলে।</p>
        </div>

        <InstallGuideTabs />

        <div className="mt-16 max-w-4xl mx-auto text-center bg-white-pure p-8 md:p-12 rounded-3xl border border-emerald-deep/15 shadow-luxe-md">
          <h3 className="text-2xl font-bold text-emerald-deep mb-4 font-hind-siliguri">
            এখনও সমস্যা হচ্ছে?
          </h3>
          <p className="text-base md:text-lg text-ink-muted mb-8 font-noto-bengali leading-relaxed max-w-xl mx-auto">
            কোনো চিন্তা নেই, প্রতিটি ধাপে আমরা সাহায্য করতে প্রস্তুত।
          </p>
          <a
            href={WA_SUPPORT_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] bg-[#0F7A6E] text-white-pure font-bold px-8 py-4 rounded-xl shadow-luxe-md hover:bg-[#0B5F56] transition-colors font-hind-siliguri text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-2"
            aria-label="WhatsApp-এ সাহায্য চান — পূর্ব-পূরণকৃত মেসেজসহ"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp-এ মেসেজ দিন
          </a>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 text-base text-ink-muted font-noto-bengali leading-relaxed">
            <span>অথবা ইমেইল করুন:</span>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center justify-center min-h-[44px] px-1.5 text-emerald-deep font-semibold font-inter hover:underline break-words max-w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-deep"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
