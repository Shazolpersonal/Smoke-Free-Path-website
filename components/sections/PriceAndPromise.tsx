"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CTAButton,
  LuxeBackground,
  SectionWrapper,
} from "@/components/ui";
import { HOME_SECTIONS } from "@/content";
import { EASE_LUXE } from "@/lib/motion";
import { questionWhatsAppUrl } from "@/lib/whatsapp";
import { PaymentNumbers } from "@/components/commerce/PaymentNumbers";
import { DELIVERY_LINE, GATE_LINE } from "@/lib/site-copy";

/**
 * PriceAndPromise — streamlined Section 5.
 * Keeps `id="price-comparison"` so AudioMount.tsx scroll & completion highlight work.
 * Static price display (zero count-up animation).
 * ৳৩৬৯ এই অংশে একবারই বড় করে; বিস্তারিত হিসাব <details> ভাঁজে।
 */
export function PriceAndPromise() {
  const { priceAndPromise } = HOME_SECTIONS;

  return (
    <SectionWrapper
      id="price-comparison"
      bgVariant="transparent"
      background={<LuxeBackground variant="price-dark" />}
      className="relative overflow-hidden !py-10 md:!py-16 scroll-mt-20"
    >
      <motion.div
        className="relative z-10 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: EASE_LUXE }}
      >
        <h2 className="text-[1.75rem] sm:text-3xl md:text-4xl font-bold text-left mb-6 font-hind-siliguri text-white-pure leading-[1.4] sm:leading-[1.28]">
          {priceAndPromise.heading}
        </h2>

        <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl text-left border border-gold-royal/20 bg-[linear-gradient(135deg,rgba(212,160,23,0.10)_0%,rgba(15,81,50,0.22)_55%,rgba(212,160,23,0.08)_100%)] shadow-[0_24px_48px_rgba(6,24,18,0.5)]">
          <div className="relative z-10 space-y-4">
            <p className="text-[2rem] sm:text-4xl font-bold text-gold-gradient font-hind-siliguri tabular-nums leading-[1.35]">
              {priceAndPromise.priceLine}
            </p>

            <div className="space-y-2 text-[17px] text-ink-on-dark font-noto-bengali leading-[1.7] max-w-[58ch]">
              <p>{priceAndPromise.annualCostLine}</p>
              <details className="text-sm text-ink-on-dark-muted">
                <summary className="min-h-[44px] flex items-center cursor-pointer font-semibold text-gold-glow font-hind-siliguri">
                  {priceAndPromise.hiddenCostSummary}
                </summary>
                <ul className="list-disc pl-5 space-y-1 pb-1">
                  {priceAndPromise.hiddenCostSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
                <p>{priceAndPromise.hiddenCostLine}</p>
              </details>
            </div>

            <div className="pt-4 border-t border-white-pure/10 space-y-2 text-[17px] font-noto-bengali leading-[1.7]">
              <p className="text-ink-on-dark">
                {priceAndPromise.refundLine} আবেদন WhatsApp-এও করা যাবে।{" "}
                <Link
                  href={priceAndPromise.refundLink.href}
                  className="font-semibold text-gold-glow underline underline-offset-4 hover:text-white-pure font-hind-siliguri"
                >
                  {priceAndPromise.refundLink.label}
                </Link>
              </p>
              <p className="text-[17px] text-gold-glow/90">
                {priceAndPromise.deliveryLine}
              </p>
            </div>

            <ol className="space-y-2 border-t border-white-pure/10 pt-4 font-noto-bengali text-[15px] leading-[1.7] text-ink-on-dark">
              <li><strong className="font-hind-siliguri text-gold-glow">১. আগে WhatsApp-এ বার্তা</strong> — তৈরি বার্তাটা পাঠালেই হবে।</li>
              <li><strong className="font-hind-siliguri text-gold-glow">২. তারপর পেমেন্ট নম্বরে টাকা</strong> — বিকাশ/নগদে ৳৩৬৯। — পেমেন্ট নম্বর নিচেই দেওয়া আছে। পাঠানোর আগে অ্যাকাউন্টের নাম <strong>সজল ইসলাম</strong> মিলিয়ে নিন। WhatsApp নম্বরে টাকা পাঠাবেন না।</li>
              <li><strong className="font-hind-siliguri text-gold-glow">৩. প্রমাণ, যাচাই, ডেলিভারি</strong> — TrxID অথবা স্ক্রিনশট যেকোনো একটা পাঠালেই যাচাই, তারপর ডেলিভারি — {DELIVERY_LINE}। রাত ১১টার পর বার্তা রেখে যান, সকালে উত্তর পাবেন।</li>
            </ol>

            <PaymentNumbers dark />
            <p className="font-noto-bengali text-sm leading-[1.7] text-ink-on-dark-muted">
              পাঠাবেন ৳৩৬৯। Send Money চার্জ থাকলে আলাদা — মোটটা আপনার
              অ্যাপেই দেখাবে। ফেরতে চার্জসহ পুরো টাকা ফেরত। টাকা পাঠানোর পর
              TrxID অথবা স্ক্রিনশট, যেকোনো একটা WhatsApp-এ পাঠান। TrxID পাঠালে
              এভাবে লিখতে পারেন:{" "}
              <strong>পেমেন্ট করেছি। মাধ্যম: বিকাশ/নগদ। TrxID: ______। সময়: ______।</strong>
            </p>

            <div className="flex pt-2">
              <CTAButton
                variant="luxe"
                href={HOME_SECTIONS.hero.primaryCta.href}
                size="lg"
                noShimmer
                dataPlace="দাম-কার্ড-অর্ডার"
                className="w-full sm:w-auto"
              >
                {priceAndPromise.orderCtaLabel}
              </CTAButton>
            </div>
            <p className="font-noto-bengali text-sm leading-[1.6] text-ink-on-dark-muted">
              {GATE_LINE} বোতামে চাপ দিলেই টাকা কাটবে না —
              সিদ্ধান্ত আপনার। আপনার পরিচয় গোপন থাকবে। PIN/OTP কখনো চাওয়া হবে না।
            </p>
            <a
              href={questionWhatsAppUrl("দাম-কার্ড")}
              data-place="দাম-কার্ড-প্রশ্ন"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-hind-siliguri text-[15px] font-semibold text-gold-glow underline underline-offset-4 hover:text-white-pure"
            >
              কিনতে হবে না — আগে প্রশ্ন করুন →
            </a>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
