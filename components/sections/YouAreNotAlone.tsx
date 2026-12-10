"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { WHATSAPP_NUMBER, toIntlBdPhone } from "@/lib/config";
import { EASE_LUXE, staggerContainer } from "@/lib/motion";

// বাইরের container reveal আছে বলে ভেতরের stagger হালকা (ছোট y)
const fadeUpSmall = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// fallback লাইন — copy দল চূড়ান্ত করলে content থেকে আসবে
const AUTHOR_BRIDGE_LINE =
  "আমি সজল ইসলাম। বাবাকে বাঁচাতে পারিনি — তাই এই পথটা বানিয়েছি।";
const WHATSAPP_LINK_LABEL = "কেনার আগে WhatsApp-এ কথা বলুন";

export function YouAreNotAlone() {
  const { youAreNotAlone } = HOME_SECTIONS;
  const whatsappHref = `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, ধোঁয়া-মুক্ত পথ সম্পর্কে জানতে চাই।",
  )}`;

  return (
    <SectionWrapper
      id="you-are-not-alone"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,#F5F1E5_100%)] !py-10 md:!py-16 scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise-light pointer-events-none"
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto space-y-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-emerald-deep text-center font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
          {youAreNotAlone.heading}
        </h2>

        {/* 3 Thoughts */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={staggerContainer(0.07, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {youAreNotAlone.thoughts.map((thought, idx) => (
            <motion.div
              key={idx}
              variants={fadeUpSmall}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="rounded-2xl bg-white-pure border border-emerald-deep/10 shadow-luxe-sm p-5 flex items-center justify-center text-center"
            >
              <p className="text-base sm:text-lg text-charcoal/85 font-noto-bengali leading-[1.7]">
                {thought}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* 1 Stat + বাবার লাইন + লেখকের সেতু-লাইন */}
        <div className="rounded-2xl bg-white-pure border border-emerald-deep/10 shadow-luxe-sm p-5 sm:p-6 text-center space-y-3">
          <p className="text-base sm:text-lg font-semibold text-gold-bronze font-hind-siliguri leading-[1.6]">
            {youAreNotAlone.stat}{" "}
            <span className="text-xs sm:text-sm font-normal text-ink-muted font-noto-bengali">
              ({youAreNotAlone.statSource})
            </span>
          </p>

          <p className="text-base text-charcoal/85 font-noto-bengali leading-[1.75] max-w-[60ch] mx-auto">
            {youAreNotAlone.fatherTeaser}
          </p>

          <p className="text-base sm:text-lg font-semibold text-emerald-deep font-hind-siliguri leading-[1.65] max-w-[60ch] mx-auto">
            {AUTHOR_BRIDGE_LINE}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link
              href={youAreNotAlone.storyLink.href}
              className="inline-flex items-center min-h-[44px] px-2 py-1.5 text-sm sm:text-base font-semibold text-emerald-deep hover:text-gold-bronze underline underline-offset-4 transition-colors font-hind-siliguri"
            >
              {youAreNotAlone.storyLink.label}
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-2 py-1.5 text-sm sm:text-base font-semibold text-emerald-deep hover:text-gold-bronze underline underline-offset-4 transition-colors font-hind-siliguri"
            >
              {WHATSAPP_LINK_LABEL}
            </a>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
