import {
  BKASH_NUMBER,
  NAGAD_NUMBER,
  PAYMENT_ACCOUNT_NAME,
  formatBdPhoneDisplay,
} from "@/lib/config";
import { giftWhatsAppUrl, orderWhatsAppUrl } from "@/lib/whatsapp";
import { CopyNumberButton } from "@/components/ui/CopyNumberButton";

/**
 * হোয়াটসঅ্যাপ অর্ডার পেজ (সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬):
 * বার্তা → বিকাশ/নগদে টাকা → স্ক্রিনশট/লেনদেনের নম্বর →
 * যাচাইয়ের পর হোয়াটসঅ্যাপেই ডাউনলোড লিংক। অটোমেট ডেলিভারির দাবি নেই।
 * ডেলিভারির সময় (সজলের সিদ্ধান্ত): সকাল ৯টা–রাত ১১টা, যাচাইয়ের পর ১ ঘণ্টার মধ্যে; বাইরে হলে পরদিন সকাল ৯টার পর।
 */
export function WhatsAppOrder({ variant }: { variant: "self" | "gift" }) {
  const isGift = variant === "gift";
  const waUrl = isGift ? giftWhatsAppUrl("অর্ডার-কার্ড") : orderWhatsAppUrl("অর্ডার-কার্ড");
  const steps = [
    {
      title: "হোয়াটসঅ্যাপে বার্তা পাঠান",
      body: isGift
        ? "নিচের বোতামে চাপ দিলেই তৈরি বার্তাসহ হোয়াটসঅ্যাপ খুলবে। বার্তাটি পাঠিয়ে দিন, প্রিয়জনের নামটাও লিখে দিতে পারেন।"
        : "নিচের বোতামে চাপ দিলেই তৈরি বার্তাসহ হোয়াটসঅ্যাপ খুলবে। বার্তাটি পাঠিয়ে দিন।",
    },
    {
      title: "বিকাশ বা নগদে ৩৬৯ টাকা পাঠান",
      body: "নিচের নম্বরে সেন্ড মানি করুন। পাঠানোর আগে অ্যাকাউন্টের নাম মিলিয়ে নিন।",
    },
    {
      title: "স্ক্রিনশট বা লেনদেনের নম্বর পাঠান",
      body: "টাকা পাঠানোর পর স্ক্রিনশট অথবা লেনদেনের নম্বর (TrxID) একই হোয়াটসঅ্যাপে পাঠান।",
    },
    {
      title: "যাচাইয়ের পর হোয়াটসঅ্যাপেই লিংক পাবেন",
      body: isGift
        ? "টাকা মিলিয়ে দেখার পর ডাউনলোড লিংক আপনার হোয়াটসঅ্যাপে পাঠানো হবে — সেখান থেকে প্রিয়জনকে পাঠিয়ে দেবেন।"
        : "টাকা মিলিয়ে দেখার পর ডাউনলোড লিংক এই হোয়াটসঅ্যাপেই পাঠানো হবে।",
    },
  ];
  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white-pure rounded-3xl shadow-luxe-lg overflow-hidden border border-gold-royal/25">
        <div className="bg-[linear-gradient(135deg,var(--color-emerald-abyss)_0%,var(--color-emerald-night)_100%)] text-ink-on-dark p-8 md:p-12 text-center relative border-b border-gold-royal/25">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-hind-siliguri text-ink-on-dark leading-snug">
            {isGift ? "প্রিয়জনকে উপহার দিন" : "হোয়াটসঅ্যাপে অর্ডার করুন"}
          </h1>
          <p className="text-base md:text-lg text-ink-on-dark-muted font-noto-bengali leading-relaxed max-w-xl mx-auto">
            ৩টি অ্যাপ, ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, অডিওবুক (৩৫টি অডিও) ও PDF —
            একত্রে একবারই ৩৬৯ টাকা।
          </p>
          <p className="mt-3 text-sm text-ink-on-dark-muted font-noto-bengali">
            অ্যাপ ৩টি শুধু Android-এ চলে। বই ও অডিও iPhone ও কম্পিউটারেও চলবে।
          </p>
        </div>

        <div className="p-6 sm:p-8 md:p-12">
          <div className="mb-8 rounded-2xl border border-emerald-deep/15 bg-cream-parchment/70 p-5 md:p-6">
            <p className="text-base font-bold text-emerald-deep font-hind-siliguri leading-[1.65] mb-3">
              এই ৳৩৬৯ বান্ডেলে যা যা পাচ্ছেন (একবার পেমেন্ট, সারাজীবনের অ্যাক্সেস):
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-base text-charcoal/90 font-noto-bengali leading-relaxed">
              <li>✅ ৩টি Android অ্যাপ (মুহূর্ত ব্রেথ, ৩৬৯ ধোঁয়া-মুক্ত পথ, পদক্ষেপ ধোঁয়া-মুক্ত পথ)</li>
              <li>✅ ১৩টি অধ্যায়ের অফলাইন ইন্টারঅ্যাক্টিভ বই (HTML PWA)</li>
              <li>✅ ৩৫টি বাংলা অডিও ট্র্যাক (অডিওবুক + শ্বাস, SOS ও ধরনভিত্তিক ৩টি ছোট ট্র্যাক)</li>
              <li>✅ প্রিন্টেবল PDF + ৪১ দিনের ৩-৬-৯ ডায়েরি ও ওয়ার্কবুক</li>
            </ul>
          </div>

          <ol className="space-y-4 mb-8">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-4 rounded-2xl border border-emerald-deep/15 bg-white-pure p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-white-pure font-hind-siliguri font-bold">
                  {["১", "২", "৩", "৪"][i]}
                </span>
                <span>
                  <strong className="block text-base font-bold text-emerald-deep font-hind-siliguri">
                    {s.title}
                  </strong>
                  <span className="text-base text-charcoal/90 font-noto-bengali leading-relaxed">
                    {s.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-emerald-deep px-6 py-4 text-center text-lg font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright active:scale-[0.99]"
          >
            হোয়াটসঅ্যাপে বার্তা পাঠান — ৳৩৬৯
          </a>

          <div className="mt-8 rounded-2xl border border-gold-royal/30 bg-cream-parchment/70 p-5 md:p-6">
            <p className="text-base font-bold text-emerald-deep font-hind-siliguri mb-2">
              টাকা পাঠানোর নম্বর
            </p>
            <p className="text-base text-charcoal/90 font-noto-bengali leading-relaxed mb-4">
              মোট <strong>৩৬৯ টাকা</strong> পাঠান। সেন্ড মানি চার্জ আপনার
              হিসাব অনুযায়ী আলাদা হতে পারে (সাধারণত ০, ৫ বা ১০ টাকা) —
              চার্জসহ মোট আপনার অ্যাপেই দেখাবে, পাঠানোর আগে মিলিয়ে নিন।
              অ্যাকাউন্টের নাম: <strong>{PAYMENT_ACCOUNT_NAME}</strong>
            </p>
            <div className="space-y-3">
              {[
                { label: "বিকাশ (bKash)", number: BKASH_NUMBER },
                { label: "নগদ (Nagad)", number: NAGAD_NUMBER },
              ].map((p) => (
                <div
                  key={p.label}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white-pure border border-emerald-deep/15 px-4 py-3"
                >
                  <span className="font-noto-bengali text-charcoal">
                    {p.label}:{" "}
                    <strong className="font-hind-siliguri text-lg">
                      {formatBdPhoneDisplay(p.number)}
                    </strong>
                  </span>
                  <CopyNumberButton number={p.number} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-charcoal/80 font-noto-bengali leading-relaxed">
              ভুল নম্বরে পাঠাবেন না — নম্বর ও নাম দুটোই মিলিয়ে তারপর পাঠান।
            </p>
          </div>

          {/* ডেলিভারির সময়: সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬ */}
          <p className="mt-6 rounded-xl border border-emerald-deep/15 bg-emerald-deep/5 px-4 py-3 text-center text-sm sm:text-base font-noto-bengali text-charcoal/90 leading-relaxed">
            ডেলিভারির সময়: সকাল ৯টা–রাত ১১টার মধ্যে টাকা যাচাই হলে ১ ঘণ্টার মধ্যে ডেলিভারি; এই সময়ের বাইরে অর্ডার হলে পরদিন সকাল ৯টার পর। টাকা মিলিয়ে দেখার পর লিংক
            হোয়াটসঅ্যাপেই পাঠানো হবে।
          </p>

          <p className="mt-6 text-center text-sm sm:text-base font-noto-bengali text-charcoal/90 leading-relaxed">
            পুরো ৪১ দিন মেনে চলেও কাজ না হলে প্রমাণ ছাড়া শুধু ৩টি কারণ লিখে
            পাঠান—চার্জসহ পুরো টাকা ফেরত।
          </p>
          <p className="mt-3 text-center text-sm font-noto-bengali text-charcoal/80 leading-relaxed">
            আজ প্রস্তুতির দিন, পরের সকালই দিন ১ — ইনশাআল্লাহ।
          </p>
        </div>
      </div>
    </div>
  );
}
