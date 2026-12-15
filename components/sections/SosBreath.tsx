"use client";

/**
 * SOS ৪-৪-৫ শ্বাসের ছোট অভিজ্ঞতা — হোমপেজে, নিজে চাপ দিলে শুরু।
 * অটো-শুরু নয়, অডিও নেই। পূর্ণ SOS গাইড পদক্ষেপ ধোঁয়া-মুক্ত পথ
 * অ্যাপে ও বইয়ের ফ্রি প্রিভিউতে। এটি চিকিৎসা নয়, শান্ত হওয়ার
 * একটি সাধারণ শ্বাসের অনুশীলন।
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui";
import { EASE_LUXE } from "@/lib/motion";
import { ORDER_WHATSAPP_URL } from "@/lib/whatsapp";

const PHASES = [
  { label: "শ্বাস নিন", seconds: 4, scale: 1.25 },
  { label: "ধরে রাখুন", seconds: 4, scale: 1.25 },
  { label: "শ্বাস ছাড়ুন", seconds: 5, scale: 0.92 },
] as const;

export function SosBreath() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [cycles, setCycles] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!running) return;
    timer.current = setTimeout(() => {
      setPhase((p) => {
        const next = (p + 1) % PHASES.length;
        if (next === 0) setCycles((c) => c + 1);
        return next;
      });
    }, PHASES[phase].seconds * 1000);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [running, phase]);

  const stop = () => {
    setRunning(false);
    setPhase(0);
    setCycles(0);
  };

  const current = PHASES[phase];

  return (
    <SectionWrapper
      id="sos-breath"
      bgVariant="transparent"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-emerald-deep)_0%,#123B2E_100%)] !py-10 md:!py-16 scroll-mt-20"
    >
      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-white-pure font-hind-siliguri leading-[1.4] sm:leading-[1.28]">
          টান উঠলে প্রথমে শ্বাস
        </h2>
        <p className="text-base sm:text-lg text-ink-on-dark-muted font-noto-bengali leading-[1.65]">
          ৪ সেকেন্ড শ্বাস নিন, ৪ সেকেন্ড ধরে রাখুন, ৫ সেকেন্ডে ছাড়ুন।
          বৃত্তের সঙ্গে তাল মিলিয়ে কয়েকবার করুন — এটাই বইয়ের SOS শ্বাস (৪-৪-৫)।
        </p>

        <div className="flex items-center justify-center py-4" aria-hidden="true">
          <motion.div
            className="h-36 w-36 sm:h-44 sm:w-44 rounded-full border border-gold-royal/40 bg-gold-royal/10 flex items-center justify-center"
            animate={
              running && !reduceMotion
                ? { scale: current.scale }
                : { scale: 1 }
            }
            transition={{
              duration: running ? current.seconds : 0.6,
              // শ্বাসের তালে easeInOut — শুরু-শেষ দুই দিকেই নরম
              ease: running ? "easeInOut" : EASE_LUXE,
            }}
          >
            <span className="text-base sm:text-lg font-semibold text-gold-glow font-hind-siliguri">
              {running ? current.label : "৪-৪-৫"}
            </span>
          </motion.div>
        </div>

        <p aria-live="polite" className="text-base text-ink-on-dark font-noto-bengali">
          {running
            ? `${current.label} — ${current.seconds} সেকেন্ড${cycles > 0 ? ` · ${cycles} বার শেষ` : ""}`
            : "প্রস্তুত হলে শুরু করুন।"}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {running ? (
            <button
              type="button"
              onClick={stop}
              className="min-h-[48px] px-6 py-3 rounded-full bg-white-pure text-emerald-deep font-bold font-hind-siliguri focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal"
            >
              থামুন
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRunning(true)}
              className="min-h-[48px] px-6 py-3 rounded-full bg-gold-royal text-emerald-abyss font-bold font-hind-siliguri focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white-pure"
            >
              শ্বাস শুরু করুন
            </button>
          )}
          <Link
            href="/book#sos"
            className="min-h-[48px] inline-flex items-center px-6 py-3 rounded-full border border-gold-royal/40 text-ink-on-dark font-semibold font-hind-siliguri"
          >
            পূর্ণ SOS গাইড ফ্রি পড়ুন
          </Link>
        </div>

        <p className="text-sm text-ink-on-dark-muted font-noto-bengali leading-relaxed">
          এটি চিকিৎসা নয় — টানের মুহূর্তে শান্ত হওয়ার অনুশীলন। পূর্ণ SOS
          ব্যবস্থা পদক্ষেপ ধোঁয়া-মুক্ত পথ অ্যাপে আছে।
        </p>

        <p>
          <Link
            href={ORDER_WHATSAPP_URL}
            className="inline-flex items-center min-h-[44px] text-sm sm:text-base font-semibold text-ink-on-dark-muted hover:text-gold-glow underline underline-offset-4 decoration-ink-on-dark-muted/40 transition-colors font-hind-siliguri"
          >
            পরের ধাপ: ৳৩৬৯ দিয়ে সম্পূর্ণ পথটা নিন →
          </Link>
        </p>
      </div>
    </SectionWrapper>
  );
}
