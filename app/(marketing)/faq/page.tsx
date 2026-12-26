import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { faqItems } from "@/content";
import { WHATSAPP_NUMBER, toIntlBdPhone } from "@/lib/config";
import { orderWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "সাধারণ জিজ্ঞাসা (FAQ) | ধোঁয়া-মুক্ত পথ",
  description:
    "অ্যাপ ইনস্টল, পেমেন্ট, প্রাইভেসি, ৪১-দিন প্রতিশ্রুতি, iPhone সাপোর্ট — সবচেয়ে গুরুত্বপূর্ণ প্রশ্নগুলোর উত্তর এক জায়গায়।",
  alternates: { canonical: "/faq/" },
  openGraph: {
    title: "সাধারণ জিজ্ঞাসা | ধোঁয়া-মুক্ত পথ",
    description:
      "অ্যাপ, পেমেন্ট, ৪১-দিন প্রতিশ্রুতি — সব প্রশ্নের উত্তর।",
    url: "/faq/",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
    type: "website",
    locale: "bn_BD",
  },
};

// Category labels in Bengali, displayed in the order users most likely care about.
const CATEGORY_ORDER = [
  "pricing",
  "delivery",
  "technical",
  "privacy",
  "refund",
  "gift",
  "trust",
  "general",
] as const;

const CATEGORY_META: Record<
  (typeof CATEGORY_ORDER)[number],
  { label: string; emoji: string }
> = {
  pricing: { label: "মূল্য ও পেমেন্ট", emoji: "💰" },
  delivery: { label: "ডেলিভারি", emoji: "📦" },
  technical: { label: "টেকনিক্যাল সহায়তা", emoji: "📱" },
  privacy: { label: "গোপনীয়তা", emoji: "🔒" },
  refund: { label: "৪১-দিন প্রতিশ্রুতি", emoji: "⚖️" },
  gift: { label: "উপহার", emoji: "🎁" },
  trust: { label: "বিশ্বাস ও পরিচয়", emoji: "🤝" },
  general: { label: "সাধারণ", emoji: "💬" },
};

export default function FAQPage() {
  // Group FAQ items by category, preserving original order within each group.
  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    meta: CATEGORY_META[cat],
    items: faqItems.filter((item) => item.category === cat),
  })).filter((g) => g.items.length > 0);

  // FAQPage structured data so Google can render rich FAQ snippets.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {/* 🛡️ Sentinel: Sanitize JSON by escaping < to prevent XSS via dangerouslySetInnerHTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
        {/* Page hero */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-emerald-deep font-semibold mb-3 font-hind-siliguri text-base">
            সাহায্য কেন্দ্র
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-5 font-hind-siliguri leading-snug">
            সাধারণ জিজ্ঞাসা
          </h1>
          <p className="text-lg md:text-xl text-ink-muted font-noto-bengali leading-[1.75] max-w-2xl mx-auto">
            অ্যাপ, পেমেন্ট ও প্রাইভেসি নিয়ে সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নগুলোর স্পষ্ট, সরল উত্তর।
            আপনার প্রশ্ন এখানে না পেলে নিশ্চিন্তে আমার সাথে যোগাযোগ করুন।
          </p>
        </div>

        {/* Category quick-jump */}
        <nav
          aria-label="বিভাগ নির্বাচন"
          className="max-w-4xl mx-auto mb-12 flex flex-wrap justify-center gap-2.5"
        >
          {grouped.map((g) => (
            <a
              key={g.category}
              href={`#${g.category}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white-pure border border-emerald-deep/15 text-sm md:text-base font-medium text-charcoal hover:border-emerald-deep hover:text-emerald-deep shadow-luxe-sm transition-colors font-hind-siliguri"
            >
              <span aria-hidden="true">{g.meta.emoji}</span>
              {g.meta.label}
              <span className="text-ink-muted">({g.items.length})</span>
            </a>
          ))}
        </nav>

        {/* Grouped sections */}
        <div className="max-w-3xl mx-auto space-y-14">
          {grouped.map((g) => (
            <section
              key={g.category}
              id={g.category}
              aria-labelledby={`${g.category}-heading`}
              className="scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-6">
                <span
                  aria-hidden="true"
                  className="text-3xl"
                >
                  {g.meta.emoji}
                </span>
                <h2
                  id={`${g.category}-heading`}
                  className="text-2xl md:text-3xl font-bold text-emerald-deep font-hind-siliguri"
                >
                  {g.meta.label}
                </h2>
              </div>
              <FAQAccordion items={g.items} />
            </section>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="max-w-3xl mx-auto mt-16">
          <div className="bg-[linear-gradient(135deg,var(--color-emerald-abyss)_0%,var(--color-emerald-deep)_100%)] text-ink-on-dark rounded-3xl p-8 md:p-12 text-center shadow-luxe-lg border border-gold-royal/25">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 font-hind-siliguri text-ink-on-dark">
              আপনার প্রশ্নের উত্তর খুঁজে পাননি?
            </h2>
            <p className="text-ink-on-dark-muted mb-7 font-noto-bengali text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              নিশ্চিন্তে WhatsApp-এ যোগাযোগ করুন। সকাল ৯টা–রাত ১১টায় দ্রুত উত্তর পাবেন; রাত ১১টার পর বার্তা রেখে যান, সকালে উত্তর পাবেন।
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={`https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}`}
                data-place="জিজ্ঞাসা-প্রশ্ন"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-gold-royal text-charcoal font-bold px-8 py-4 rounded-xl shadow-gold-glow-soft hover:bg-gold-soft hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 font-hind-siliguri text-base md:text-lg"
              >
                WhatsApp-এ কথা বলুন
                <span aria-hidden="true">→</span>
              </a>
              <Link
                href={orderWhatsAppUrl("জিজ্ঞাসা")}
                data-place="জিজ্ঞাসা-অর্ডার"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] border-2 border-ink-on-dark/30 text-ink-on-dark font-bold px-8 py-4 rounded-xl hover:border-ink-on-dark/60 active:scale-[0.98] transition-all duration-300 font-hind-siliguri text-base md:text-lg"
              >
                WhatsApp-এ অর্ডার করুন — ৳৩৬৯
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
