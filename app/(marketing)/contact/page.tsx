import type { Metadata } from "next";
import { Mail, MessageCircle, Package } from "lucide-react";
import Link from "next/link";
import { ORDER_EMAIL, SUPPORT_EMAIL, WHATSAPP_NUMBER, HELPLINE_NUMBER, HELPLINE_DISPLAY, HELPLINE_HOURS, toIntlBdPhone } from "@/lib/config";

export const metadata: Metadata = {
  title: "যোগাযোগ | ধোঁয়া-মুক্ত পথ",
  description:
    "যেকোনো প্রয়োজনে আমার সাথে যোগাযোগ করুন। WhatsApp-এ দ্রুত উত্তর পাবেন, ইমেইলে বিস্তারিত কথা বলতে পারবেন।",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "যোগাযোগ | ধোঁয়া-মুক্ত পথ",
    description: "যেকোনো প্রশ্নে আমাকে WhatsApp বা ইমেইল করুন।",
    url: "/contact/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};


export default function ContactPage() {
  // একমাত্র উৎস lib/config.ts — নম্বর/ইমেইল বদলালে সব জায়গায় বদলাবে।
  const whatsapp = toIntlBdPhone(WHATSAPP_NUMBER);
  const supportEmail = SUPPORT_EMAIL;
  const orderEmail = ORDER_EMAIL;

  // Pre-filled WhatsApp greeting in Bengali (URL-encoded)
  const whatsappGreeting = encodeURIComponent(
    "আসসালামু আলাইকুম। আমার একটা প্রশ্ন রয়েছে ধোঁয়া-মুক্ত পথ অ্যাপ সম্পর্কে।"
  );
  const waHref = `https://wa.me/${whatsapp}?text=${whatsappGreeting}`;

  const ldJson = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "যোগাযোগ | ধোঁয়া-মুক্ত পথ",
    contactOption: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: `+${whatsapp}`,
        email: supportEmail,
        availableLanguage: ["bn", "en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "orders",
        email: orderEmail,
      },
    ],
  };

  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      {/* 🛡️ Sentinel: Sanitize JSON by escaping < to prevent XSS via dangerouslySetInnerHTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ldJson).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-deep mb-5 font-hind-siliguri leading-snug">
            যোগাযোগ
          </h1>
          <p className="text-lg md:text-xl text-ink-muted font-noto-bengali leading-[1.75] max-w-2xl mx-auto">
            আমি সাহায্য করতে এখানে আছি। যেকোনো প্রশ্ন বা সমস্যায় নির্দ্বিধায় আমাকে জানান।
            <br />
            সাধারণত ২৪ ঘণ্টার মধ্যেই আমি উত্তর দিয়ে থাকি।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {/* WhatsApp Card */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white-pure p-8 rounded-3xl border border-[#0F7A6E]/25 hover:border-[#0F7A6E] shadow-luxe-md hover:shadow-luxe-lg transition-all group text-center block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A6E]"
            aria-label={`WhatsApp: +${whatsapp}`}
          >
            <div className="w-16 h-16 bg-[#0F7A6E]/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-[#0F7A6E]" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-charcoal mb-2 font-hind-siliguri">
              WhatsApp
            </h2>
            <p className="text-base text-ink-muted font-noto-bengali mb-2">
              দ্রুততম উত্তরের জন্য
            </p>
            <p className="text-sm text-ink-muted font-inter tabular-nums tracking-tight">
              +{whatsapp}
            </p>
          </a>

          {/* Email Card */}
          <a
            href={`mailto:${supportEmail}`}
            className="bg-white-pure p-8 rounded-3xl border border-emerald-deep/20 hover:border-emerald-deep shadow-luxe-md hover:shadow-luxe-lg transition-all group text-center block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-deep"
            aria-label={`ইমেইল: ${supportEmail}`}
          >
            <div className="w-16 h-16 bg-emerald-deep/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8 text-emerald-deep" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-charcoal mb-2 font-hind-siliguri">
              ইমেইল
            </h2>
            <p className="text-base text-ink-muted font-noto-bengali mb-2">
              বিস্তারিত কথা বলতে
            </p>
            <p className="text-sm text-ink-muted font-inter break-all">{supportEmail}</p>
          </a>

          {/* Order-tracking card */}
          <div className="bg-white-pure p-8 rounded-3xl border border-gold-royal/30 shadow-luxe-md text-center">
            <div className="w-16 h-16 bg-gold-royal/12 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-8 h-8 text-gold-bronze" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-charcoal mb-2 font-hind-siliguri">
              অর্ডারের পর যা হবে
            </h2>
            <p className="text-base text-ink-muted font-noto-bengali leading-relaxed">
              অর্ডার পৌঁছালে আমি নিজে WhatsApp-এ প্রাপ্তির খবর জানিয়ে দেবো। পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে (ইমেইল দিয়ে থাকলে)। না পেলে WhatsApp করুন।
            </p>
          </div>
        </div>

        <p className="mb-14 text-center text-base text-ink-muted font-noto-bengali leading-relaxed">
          মনের কথা বলার হেল্পলাইন:{" "}
          <a
            href={`tel:${HELPLINE_NUMBER}`}
            className="font-bold text-emerald-deep underline hover:text-emerald-bright"
          >
            {HELPLINE_DISPLAY}
          </a>{" "}
          ({HELPLINE_HOURS})
        </p>

        <div className="text-center">
          <p className="text-base text-ink-muted font-noto-bengali">
            সাধারণ প্রশ্নের উত্তরের জন্য আগে{" "}
            <Link
              href="/faq"
              className="inline-flex items-center min-h-[44px] py-1 text-emerald-deep font-bold hover:underline"
            >
              সাধারণ জিজ্ঞাসা পেজ
            </Link>{" "}
            দেখে নিতে পারেন।
          </p>
          <div className="mt-8">
            <Link
              href="/checkout"
              className="inline-flex items-center justify-center gap-2 min-h-[52px] bg-emerald-deep text-white-pure font-bold px-8 py-4 rounded-xl shadow-luxe-md hover:bg-emerald-bright hover:shadow-luxe-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 font-hind-siliguri text-base md:text-lg"
            >
              সব ঠিক থাকলে ৳৩৬৯-এ অর্ডার করুন
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
