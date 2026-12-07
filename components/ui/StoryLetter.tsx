"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_LUXE } from "@/lib/motion";
import { LuxeDivider } from "./LuxeDivider";

interface StoryLetterProps {
  heading: string;
  paragraphs: readonly string[];
  signature: string;
  role: string;
  note?: string;
  className?: string;
}

/**
 * Editorial-styled letter presentation for FounderStory — the sacred
 * section in memory of Abdul Karim rahimahullah.
 *
 * Principles honoured (steering):
 *   5. The Founder's Story is Sacred — no CTAs live inside.
 *   4. Silence is Sacred — generous whitespace, slow reverent scroll reveals.
 *   6. Islamic Content is Holy — dignified ornaments only.
 */
export function StoryLetter({
  heading,
  paragraphs,
  signature,
  role,
  note,
  className,
}: StoryLetterProps) {
  const isRoleBengali = /[\u0980-\u09FF]/.test(role);

  return (
    <article
      className={cn(
        "max-w-[66ch] mx-auto text-left",
        className,
      )}
    >
      {/* Tiny Islamic ornament above heading */}
      <div
        aria-hidden="true"
        className="flex justify-center mb-4 text-gold-bronze text-2xl font-amiri leading-none select-none"
      >
        ۞
      </div>

      {/* Heading */}
      <h2
        className={cn(
          "text-center",
          "text-2xl md:text-[2rem] leading-snug",
          "font-hind-siliguri font-bold text-emerald-deep",
          "mb-2",
        )}
      >
        {heading}
      </h2>

      {/* Gold underline accent */}
      <div className="flex justify-center mb-8">
        <span className="inline-block h-[2px] w-16 bg-gradient-to-r from-gold-soft/60 via-gold-royal to-gold-soft/60 rounded-full" />
      </div>

      {/* Opening filigree divider */}
      <LuxeDivider tone="gold" size="sm" className="mt-2 mb-10" />

      {/* Story paragraphs — slow, reverent editorial scroll reveals */}
      <div className="space-y-6 text-base md:text-[1.0625rem] text-charcoal/90 leading-[1.85] font-noto-bengali">
        {paragraphs.map((paragraph, index) => {
          const isDiaryQuote = paragraph.includes("'");
          const isFirst = index === 0;
          return (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.85,
                delay: 0.04,
                ease: EASE_LUXE,
              }}
              className={cn(
                "whitespace-pre-line",
                isDiaryQuote &&
                  "italic text-charcoal pl-5 py-3.5 pr-4 rounded-r-lg border-l-4 border-gold-royal bg-gold-royal/[0.08]",
                isFirst && !isDiaryQuote && "luxe-dropcap",
              )}
            >
              {paragraph}
            </motion.p>
          );
        })}
      </div>

      {/* Closing filigree divider before signature */}
      <LuxeDivider tone="gold" size="sm" className="mt-12 mb-8" />

      {/* Signature block */}
      <motion.div
        className="text-right"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: EASE_LUXE }}
      >
        <p className="text-xl md:text-2xl font-hind-siliguri font-bold text-emerald-deep leading-snug">
          {signature}
        </p>
        <span
          className={cn(
            "block text-xs md:text-sm text-ink-muted mt-1.5 leading-[1.6]",
            isRoleBengali
              ? "font-noto-bengali tracking-normal"
              : "font-inter tracking-[0.16em] uppercase",
          )}
        >
          {role}
        </span>
      </motion.div>

      {/* Note with flanking dots */}
      {note && (
        <div className="mt-10 flex items-center justify-center gap-3 text-center">
          <span
            aria-hidden="true"
            className="w-1 h-1 rounded-full bg-gold-bronze/60 shrink-0"
          />
          <p className="text-base text-ink-muted leading-[1.75] max-w-lg font-noto-bengali">
            {note}
          </p>
          <span
            aria-hidden="true"
            className="w-1 h-1 rounded-full bg-gold-bronze/60 shrink-0"
          />
        </div>
      )}
    </article>
  );
}
