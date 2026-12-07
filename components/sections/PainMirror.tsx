"use client";

import { motion } from "framer-motion";
import { SectionWrapper, LuxeBackground, SpotlightCard } from "@/components/ui";
import { copyBn } from "@/content";
import { EASE_LUXE, fadeUp, staggerContainer } from "@/lib/motion";

// Per-thought metadata: emoji, category label, Bengali index, subtle tint
const THOUGHT_META = [
  { emoji: "🌅", category: "বিলম্ব",      index: "১", tint: "from-amber-300/25 to-transparent" },
  { emoji: "🚬", category: "অস্বীকার",   index: "২", tint: "from-orange-300/25 to-transparent" },
  { emoji: "💔", category: "আত্ম-সন্দেহ", index: "৩", tint: "from-rose-300/25 to-transparent" },
  { emoji: "❓", category: "ভয়",         index: "৪", tint: "from-sky-300/25 to-transparent" },
  { emoji: "👨‍👩‍👧", category: "লজ্জা",  index: "৫", tint: "from-violet-300/25 to-transparent" },
  { emoji: "🤲", category: "অনুশোচনা",  index: "৬", tint: "from-emerald-300/25 to-transparent" },
];

export function PainMirror() {
  return (
    <SectionWrapper
      id="pain-mirror"
      bgVariant="transparent"
      background={<LuxeBackground variant="pain" />}
      className="relative overflow-hidden pb-8 md:pb-12"
    >
      {/* Kicker / Eyebrow */}
      <motion.p
        className="relative z-10 text-center text-sm font-semibold text-gold-glow font-hind-siliguri tracking-normal mt-2 mb-4"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: EASE_LUXE }}
      >
        ● নিজের সাথে সৎ থাকুন ●
      </motion.p>

      {/* Section Heading */}
      <motion.h2
        className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-bold text-white-pure text-center mb-5 font-hind-siliguri leading-[1.25]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.75, ease: EASE_LUXE }}
      >
        {copyBn.painMirror.heading}
      </motion.h2>

      {/* Social proof / reassurance */}
      <motion.p
        className="relative z-10 text-center text-base md:text-lg text-ink-on-dark-muted font-noto-bengali mb-12 md:mb-16 max-w-[60ch] mx-auto leading-[1.75]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE_LUXE }}
      >
        {copyBn.painMirror.socialProof}
      </motion.p>

      {/* Floating Thought Cards */}
      <motion.div
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-10 md:mb-12"
        variants={staggerContainer(0.1, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {copyBn.painMirror.thoughts.map((thought, index) => {
          const meta = THOUGHT_META[index] ?? THOUGHT_META[0];
          // Strip leading "💭 " from canonical copy and keep only the quote
          const cleanThought = thought.replace(/^💭\s*/, "");

          return (
            <motion.div
              key={index}
              variants={fadeUp}
              transition={{ duration: 0.6, ease: EASE_LUXE }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <SpotlightCard
                spotlightColor="rgba(212, 160, 23, 0.20)"
                className={[
                  "h-full group p-6 md:p-7 rounded-2xl",
                  "luxe-glass",
                  "transition-[border-color,box-shadow] duration-500",
                  "hover:border-gold-royal/45",
                  "hover:shadow-[0_20px_40px_rgba(6,24,18,0.6),0_0_28px_rgba(212,160,23,0.16)]",
                ].join(" ")}
              >
                {/* Soft category tint glow */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${meta.tint} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Gold corner accent */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-10 h-px bg-gradient-to-r from-gold-royal/70 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-10 w-px bg-gradient-to-b from-gold-royal/70 to-transparent"
                />

                {/* Bengali numeral badge */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 flex items-center justify-center w-7 h-7 rounded-full bg-gold-royal/15 border border-gold-royal/40 text-gold-glow text-xs font-bold font-hind-siliguri"
                >
                  {meta.index}
                </span>

                {/* Header row: emoji + category tag */}
                <div className="relative flex items-center gap-3 mb-3">
                  <span className="text-2xl md:text-3xl leading-none" aria-hidden="true">
                    {meta.emoji}
                  </span>
                  <span className="text-xs font-semibold text-ink-on-dark-muted font-hind-siliguri tracking-normal">
                    {meta.category}
                  </span>
                </div>

                {/* Thought quote */}
                <p className="relative text-lg md:text-xl text-ink-on-dark font-noto-bengali leading-[1.75] italic">
                  {cleanThought}
                </p>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Closing Line — gold gradient with down-arrow cue */}
      <motion.div
        className="relative z-10 flex flex-col items-center px-4 pb-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE_LUXE }}
      >
        <h3 className="text-xl sm:text-2xl md:text-3xl text-center font-bold font-hind-siliguri max-w-3xl mx-auto leading-[1.4] text-gold-gradient text-balance">
          {copyBn.painMirror.closing}
        </h3>

        {/* Down-arrow cue to next section */}
        <motion.span
          aria-hidden="true"
          className="mt-4 md:mt-5 mb-0 text-gold-royal/70 text-2xl"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          ↓
        </motion.span>
      </motion.div>
    </SectionWrapper>
  );
}
