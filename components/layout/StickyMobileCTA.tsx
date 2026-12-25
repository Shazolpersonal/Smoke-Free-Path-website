"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { pricing } from "@/content";
import { EASE_LUXE } from "@/lib/motion";
import { ORDER_WHATSAPP_URL } from "@/lib/whatsapp";

/**
 * StickyMobileCTA — মোবাইলে নিচে আটকে থাকা শান্ত অর্ডার বার।
 *
 * - শুধু মোবাইলে (lg-এর নিচে); ডেস্কটপে সম্পূর্ণ লুকানো।
 * - হিরো পার হওয়ার পরেই দেখা যায়; দাম/শেষ CTA অংশ পর্দায় এলে লুকিয়ে যায়।
 * - countdown বা চাপের ভাষা নেই — শুধু দাম আর অর্ডার বাটন।
 * - /checkout/ ও /gift/ পেজে নিজে থেকেই লুকিয়ে যায়।
 * - safe-area padding আছে, reduced-motion সম্মান করে।
 * - z-30: অডিও MiniPlayer (z-40) চালু থাকলে সেটাই উপরে থাকবে।
 *
 * সমন্বয়কের জন্য: app/layout.tsx-এ Footer-এর পরে বসালে নিচের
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
  // হিরো আছে এমন পেজে (হোম) শুরুতে লুকানো; হিরো ছাড়া পেজে সরাসরি দেখা যায়।
  // pathname-সহ রাখা, যাতে পেজ বদলালে আগের পেজের অবস্থা না টেকে।
  const [barState, setBarState] = useState<{
    path: string;
    pastHero: boolean;
    hideZoneVisible: boolean;
  }>({ path: "", pastHero: false, hideZoneVisible: false });

  const [bookScrolled, setBookScrolled] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");

    const heroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // হিরো পর্দার ওপরে চলে গেলেই বার আসবে; হিরোতে ফিরলে লুকাবে।
          const past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          setBarState((prev) => ({
            path: pathname,
            pastHero: past,
            hideZoneVisible: prev.path === pathname ? prev.hideZoneVisible : false,
          }));
        }
      },
      { threshold: 0 },
    );
    if (hero) heroObserver.observe(hero);

    // /book/-এ পড়া শুরুর আগে বার নয় — কিছুটা স্ক্রলের পর আসবে।
    const onScroll = () => setBookScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // দাম / শেষ CTA অংশ দেখা গেলে বার লুকানো — সেখানে নিজের বাটনই আছে।
    const hideZones = ["price-comparison", "final-cta", "order-card"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visibleZones = new Set<string>();
    const zoneObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleZones.add(entry.target.id);
          else visibleZones.delete(entry.target.id);
        }
        const hide = visibleZones.size > 0;
        setBarState((prev) => ({
          path: pathname,
          pastHero: prev.path === pathname ? prev.pastHero : false,
          hideZoneVisible: hide,
        }));
      },
      { threshold: 0.1 },
    );
    hideZones.forEach((el) => zoneObserver.observe(el));

    return () => {
      heroObserver.disconnect();
      zoneObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const isHome = cleanPath === "/";
  const isBook = cleanPath === "/book";
  const current = barState.path === pathname ? barState : null;
  const visible =
    (!isHome || (current?.pastHero ?? false)) &&
    (!isBook || bookScrolled) &&
    !(current?.hideZoneVisible ?? false);

  if (
    cleanPath === "/checkout" ||
    cleanPath.startsWith("/checkout/") ||
    cleanPath === "/gift" ||
    cleanPath.startsWith("/gift/")
  ) {
    return null;
  }

  const priceText = `৳${toBn(pricing.launch)}`;
  const limitText = isBook ? "প্রিভিউ ফ্রি · সম্পূর্ণ প্যাকেজ" : "সম্পূর্ণ প্যাকেজ · একবারই";

  return (
    <>
      {/* পেজের শেষে জায়গা রাখা, যাতে বার ফুটারের লেখা ঢেকে না ফেলে */}
      <div aria-hidden="true" className="h-[calc(108px+env(safe-area-inset-bottom))] lg:hidden" />

      <AnimatePresence>
        {visible && (
      <motion.div
        key="sticky-cta"
        role="region"
        aria-label="অর্ডার করুন"
        className="fixed inset-x-0 bottom-0 z-30 lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.45, ease: EASE_LUXE }
        }
      >
        <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-2xl border border-gold-royal/35 bg-emerald-abyss/95 px-4 py-3 shadow-[0_16px_40px_rgba(6,24,18,0.55)] backdrop-blur-md">
          <div className="min-w-0 leading-tight">
            <p className="font-hind-siliguri text-lg sm:text-xl font-bold tabular-nums text-gold-glow">
              {priceText}
            </p>
            <p className="truncate font-noto-bengali text-sm text-ink-on-dark-muted">
              {limitText}
            </p>
          </div>

          {isHome && (
            <Link
              href="/book/"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-gold-royal/60 px-4 py-3 font-hind-siliguri text-sm font-bold text-gold-glow transition-colors hover:bg-gold-royal/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal"
            >
              ফ্রি গাইড
            </Link>
          )}
          <Link
            href={ORDER_WHATSAPP_URL}
            aria-label={`${priceText} দিয়ে অর্ডার করুন`}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-gold-royal/60 bg-[linear-gradient(135deg,var(--color-gold-glow)_0%,var(--color-gold-royal)_55%,var(--color-gold-soft)_100%)] px-6 py-3 font-hind-siliguri text-base font-bold text-charcoal shadow-gold-glow-soft transition-transform duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
          >
            {isBook ? "WhatsApp অর্ডার" : "অর্ডার করুন"}
          </Link>
        </div>
      </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default StickyMobileCTA;
