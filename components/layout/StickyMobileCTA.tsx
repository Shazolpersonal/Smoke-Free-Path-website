"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { pricing } from "@/content";
import { EASE_LUXE } from "@/lib/motion";

/**
 * StickyMobileCTA — মোবাইলে নিচে আটকে থাকা শান্ত অর্ডার বার।
 *
 * - শুধু মোবাইলে (lg-এর নিচে); ডেস্কটপে সম্পূর্ণ লুকানো।
 * - countdown বা চাপের ভাষা নেই — শুধু দাম আর অর্ডার বাটন।
 * - /checkout/ ও /gift/ পেজে নিজে থেকেই লুকিয়ে যায়।
 * - safe-area padding আছে, reduced-motion সম্মান করে।
 * - z-30: অডিও MiniPlayer (z-40) চালু থাকলে সেটাই উপরে থাকবে।
 *
 * সমন্বয়কের জন্য: app/layout.tsx-এ Footer-এর পরে বসালে নিচের
 * spacer-টা ফুটারের শেষ অংশ ঢাকা পড়া থেকে বাঁচাবে।
 */

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

function toBn(value: number, withComma = false): string {
  const text = withComma ? value.toLocaleString("en-US") : String(value);
  return text.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function StickyMobileCTA() {
  const pathname = usePathname() ?? "";
  const shouldReduceMotion = useReducedMotion();

  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  if (
    cleanPath === "/checkout" ||
    cleanPath.startsWith("/checkout/") ||
    cleanPath === "/gift" ||
    cleanPath.startsWith("/gift/")
  ) {
    return null;
  }

  const priceText = `৳${toBn(pricing.launch)}`;
  const limitText = `প্রথম ${toBn(pricing.customerLimit, true)} জনের জন্য`;

  return (
    <>
      {/* পেজের শেষে জায়গা রাখা, যাতে বার ফুটারের লেখা ঢেকে না ফেলে */}
      <div aria-hidden="true" className="h-[92px] lg:hidden" />

      <motion.div
        role="region"
        aria-label="অর্ডার করুন"
        className="fixed inset-x-0 bottom-0 z-30 lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: 0.35, ease: EASE_LUXE }
        }
      >
        <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-2xl border border-gold-royal/35 bg-emerald-abyss/95 px-4 py-3 shadow-[0_16px_40px_rgba(6,24,18,0.55)] backdrop-blur-md">
          <div className="min-w-0 leading-tight">
            <p className="font-hind-siliguri text-2xl font-bold tabular-nums text-gold-gradient">
              {priceText}
            </p>
            <p className="truncate font-noto-bengali text-xs text-ink-on-dark-muted">
              {limitText}
            </p>
          </div>

          <Link
            href="/checkout/"
            aria-label={`${priceText} দিয়ে অর্ডার করুন`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-gold-royal/60 bg-[linear-gradient(135deg,var(--color-gold-glow)_0%,var(--color-gold-royal)_55%,var(--color-gold-soft)_100%)] px-6 py-3 font-hind-siliguri text-base font-bold text-charcoal shadow-gold-glow-soft transition-transform duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
          >
            অর্ডার করুন
          </Link>
        </div>
      </motion.div>
    </>
  );
}

export default StickyMobileCTA;
