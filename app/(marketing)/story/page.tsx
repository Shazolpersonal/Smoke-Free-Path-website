import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { StoryLetter } from "@/components/ui/StoryLetter";
import { copyBn, STAT_SOURCES, TOP_5_STATS, VERIFIED_STATS } from "@/content";
import { orderWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "প্রায় প্রতিটি ঘরের গল্প ও তথ্য",
  description:
    "ঘরে থেকেও ঘরে নেই—প্রায় প্রতিটি ঘরের গল্প, আর বাংলাদেশের ধূমপান সংক্রান্ত যাচাইকৃত পরিসংখ্যান ও সূত্র। নামগুলো কাল্পনিক, ঘটনাগুলো চেনা।",
  alternates: { canonical: "/story/" },
  openGraph: {
    title: "প্রায় প্রতিটি ঘরের গল্প ও তথ্য",
    description: "ঘরে থেকেও ঘরে নেই—প্রায় প্রতিটি ঘরের গল্প, আর বাংলাদেশের ধূমপান সংক্রান্ত যাচাইকৃত পরিসংখ্যান ও সূত্র। নামগুলো কাল্পনিক, ঘটনাগুলো চেনা।",
    url: "/story/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function StoryPage() {
  const extraStats = VERIFIED_STATS.filter(
    (stat) => !TOP_5_STATS.some((top) => top.id === stat.id),
  );

  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-14">
        <div className="max-w-3xl mx-auto rounded-3xl bg-white-pure/90 backdrop-blur-sm border border-gold-royal/25 px-6 py-10 md:px-14 md:py-16 shadow-luxe-lg">
          <StoryLetter
            heading={copyBn.story.heading}
            paragraphs={copyBn.story.paragraphs}
            signature={copyBn.story.signature}
            role={copyBn.story.role}
            note={copyBn.story.note}
            className="font-noto-bengali"
          />
        </div>

        {/* Full Verified Statistics & Sources Section (static numbers, zero count-up) */}
        <section
          id="verified-stats"
          aria-labelledby="verified-stats-heading"
          className="space-y-8"
        >
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2
              id="verified-stats-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-deep font-hind-siliguri leading-[1.3]"
            >
              যাচাইকৃত তথ্য ও গবেষণা সূত্র
            </h2>
            <p className="text-base text-ink-muted font-noto-bengali leading-[1.75]">
              প্রতিটি পরিসংখ্যানের সাথে তার মূল গবেষণা সূত্র ও বছর দেওয়া হলো। ব্যক্তিগত খরচের হিসাব কোনো গবেষণা দাবি নয় — ক্যালকুলেটর মডেল মাত্র।
            </p>
          </div>

          {/* Top 5 Headline Verified Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TOP_5_STATS.map((stat, idx) => (
              <article
                key={stat.id}
                className={[
                  "rounded-2xl bg-white-pure border border-gold-royal/30 p-5 sm:p-6 shadow-luxe-sm flex flex-col justify-between gap-3",
                  idx === 0 ? "md:col-span-2" : "",
                ].join(" ")}
              >
                <div>
                  <span className="inline-block text-xs font-bold text-emerald-deep bg-emerald-deep/10 px-3 py-1 rounded-full font-hind-siliguri mb-2">
                    {stat.category}
                  </span>
                  <p className="text-2xl sm:text-3xl font-bold text-red-alert font-hind-siliguri tabular-nums mb-1.5">
                    {stat.number}
                  </p>
                  <p className="text-base text-charcoal/90 font-noto-bengali leading-[1.7]">
                    {stat.label}
                  </p>
                </div>

                <div className="pt-3 border-t border-emerald-deep/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-hind-siliguri text-ink-muted">
                  <span>
                    সূত্র: {stat.source} ({stat.year})
                  </span>
                  {stat.sourceUrl && (
                    <a
                      href={stat.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-deep font-bold hover:underline"
                    >
                      <span>মূল সূত্র</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Unified Single Cigarette Cost Model Callout */}
          <div className="rounded-2xl bg-emerald-deep/5 border border-emerald-deep/20 p-5 sm:p-6 space-y-2">
            <h3 className="text-lg font-bold text-emerald-deep font-hind-siliguri">
              সিগারেট খরচের হিসাব (হিসাব করে দেখুন)
            </h3>
            <p className="text-base text-charcoal/90 font-noto-bengali leading-[1.75]">
              ১ প্যাকেট = ২০ শলাকা, ৳১২৪/দিন, বছরে ৳৪৫,২৬০ (সরকারি দামে) / ৳৫১,১০০ (খুচরা, প্রতি শলাকা ৳৭)।
            </p>
          </div>

          {/* Remaining Verified Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extraStats.map((stat) => (
              <article
                key={stat.id}
                className="rounded-2xl bg-white-pure border border-emerald-deep/15 p-5 shadow-luxe-sm flex flex-col justify-between gap-2.5"
              >
                <div>
                  <span className="inline-block text-xs font-bold text-gold-bronze bg-gold-royal/15 px-2.5 py-0.5 rounded-full font-hind-siliguri mb-1.5">
                    {stat.category}
                  </span>
                  <p className="text-xl font-bold text-emerald-deep font-hind-siliguri tabular-nums mb-1">
                    {stat.number}
                  </p>
                  <p className="text-sm sm:text-base text-charcoal/90 font-noto-bengali leading-[1.68]">
                    {stat.label}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-emerald-deep/10 flex flex-wrap items-center justify-between gap-2 text-xs font-hind-siliguri text-ink-muted">
                  <span>
                    সূত্র: {stat.source} ({stat.year})
                  </span>
                  {stat.sourceUrl && (
                    <a
                      href={stat.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-deep font-bold hover:underline"
                    >
                      <span>সূত্র দেখুন</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Primary Sources List */}
          <div className="rounded-2xl bg-cream-parchment/80 border border-gold-royal/25 p-5 sm:p-6">
            <h3 className="text-lg font-bold text-emerald-deep font-hind-siliguri mb-3">
              প্রাথমিক গবেষণা ও সরকারি সূত্র তালিকা
            </h3>
            <ul className="space-y-2 text-sm sm:text-base font-noto-bengali text-charcoal/90">
              {STAT_SOURCES.map((src) => (
                <li key={src.id} className="flex flex-wrap items-center gap-x-2">
                  <span>• {src.name} ({src.year})</span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-deep font-bold hover:underline font-hind-siliguri text-sm"
                  >
                    <span>লিংক</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="text-center">
          <CTAButton
            href={orderWhatsAppUrl("গল্প")}
            dataPlace="গল্প-অর্ডার"
            variant="luxe"
            size="lg"
            className="w-full sm:w-auto font-hind-siliguri"
          >
            আজই শুরু করুন — ৳৩৬৯
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
