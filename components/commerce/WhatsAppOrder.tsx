import { PAYMENT_ACCOUNT_NAME } from "@/lib/config";
import { giftWhatsAppUrl, orderWhatsAppUrl, questionWhatsAppUrl } from "@/lib/whatsapp";
import { DELIVERY_LINE, GATE_LINE, REFUND_LINE } from "@/lib/site-copy";
import { PaymentNumbers } from "@/components/commerce/PaymentNumbers";

/**
 * হোয়াটসঅ্যাপ অর্ডার পেজ (সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬):
 * আগে বার্তা → পেমেন্ট নম্বরে টাকা → TrxID অথবা স্ক্রিনশট যেকোনো একটা →
 * যাচাইয়ের পর হোয়াটসঅ্যাপেই ডাউনলোড লিংক। অটোমেট ডেলিভারির দাবি নেই।
 * ডেলিভারি: সকাল ৯টা–রাত ১১টা, টাকা যাচাইয়ের পর ১ ঘণ্টার মধ্যে WhatsApp-এ।
 */
export function WhatsAppOrder({ variant }: { variant: "self" | "gift" }) {
  const isGift = variant === "gift";
  const waUrl = isGift ? giftWhatsAppUrl("অর্ডার-কার্ড") : orderWhatsAppUrl("অর্ডার-কার্ড");
  const steps = [
    {
      title: "আগে WhatsApp-এ বার্তা",
      body: isGift
        ? "নিচের বোতামে চাপ দিলেই তৈরি বার্তাসহ হোয়াটসঅ্যাপ খুলবে। বার্তাটি পাঠিয়ে দিন, প্রিয়জনের নামটাও লিখে দিতে পারেন।"
        : "নিচের বোতামে চাপ দিলেই তৈরি বার্তাসহ হোয়াটসঅ্যাপ খুলবে। বার্তাটি পাঠিয়ে দিন।",
    },
    {
      title: "তারপর পেমেন্ট নম্বরে টাকা",
      body: "বিকাশ বা নগদে ৩৬৯ টাকা নিচের পেমেন্ট নম্বরে সেন্ড মানি করুন। পাঠানোর আগে অ্যাকাউন্টের নাম মিলিয়ে নিন। WhatsApp নম্বরে টাকা নয়।",
    },
    {
      title: "TrxID অথবা স্ক্রিনশট, যেকোনো একটা পাঠান",
      body: "টাকা পাঠানোর পর TrxID অথবা স্ক্রিনশট, যেকোনো একটা একই WhatsApp-এ পাঠালেই যাচাই হবে।",
    },
    {
      title: "তারপর ডেলিভারি",
      body: isGift
        ? `ডেলিভারি — ${DELIVERY_LINE}। সেখান থেকে প্রিয়জনকে পাঠিয়ে দেবেন।`
        : `ডেলিভারি — ${DELIVERY_LINE}।`,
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
              এই ৳৩৬৯ বান্ডেলে যা যা পাচ্ছেন (একবার পেমেন্ট — একবার কিনলে প্যাকেজ আপনার কাছেই থাকবে):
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

          <p className="mb-4 text-center text-sm font-noto-bengali text-charcoal/80 leading-relaxed">
            {GATE_LINE}
          </p>
          <a
            href={waUrl}
            data-place={isGift ? "উপহার-অর্ডার" : "অর্ডার-কার্ড-অর্ডার"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-emerald-deep px-6 py-4 text-center text-lg font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright active:scale-[0.99]"
          >
            WhatsApp-এ অর্ডার করুন — ৳৩৬৯
          </a>

          <a
            href={questionWhatsAppUrl("অর্ডার-কার্ড")}
            data-place={isGift ? "উপহার-প্রশ্ন" : "অর্ডার-কার্ড-প্রশ্ন"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-2xl border-2 border-emerald-deep/40 px-6 py-3 text-center text-base font-bold font-hind-siliguri text-emerald-deep transition-colors hover:bg-emerald-deep/5"
          >
            আগে প্রশ্ন করুন — কিনতে বাধ্য নন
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
            <PaymentNumbers />
            <p className="mt-4 text-sm text-charcoal/80 font-noto-bengali leading-relaxed">
              ভুল নম্বরে পাঠাবেন না — নম্বর ও নাম দুটোই মিলিয়ে তারপর পাঠান।
              টাকা পাঠানোর পর TrxID অথবা স্ক্রিনশট, যেকোনো একটা WhatsApp-এ
              পাঠান। TrxID পাঠালে এভাবে লিখতে পারেন:{" "}
              <strong>পেমেন্ট করেছি। মাধ্যম: বিকাশ/নগদ। TrxID: ______। সময়: ______।</strong>
            </p>
          </div>

          {/* ডেলিভারির সময়: সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬ */}
          <p className="mt-6 rounded-xl border border-emerald-deep/15 bg-emerald-deep/5 px-4 py-3 text-center text-sm sm:text-base font-noto-bengali text-charcoal/90 leading-relaxed">
            ডেলিভারি — {DELIVERY_LINE}। এই সময়ের বাইরে বার্তা রেখে যান, সকালে উত্তর পাবেন।
          </p>

          <p className="mt-6 text-center text-sm sm:text-base font-noto-bengali text-charcoal/90 leading-relaxed">
            {REFUND_LINE}। আবেদন WhatsApp-এও করা যাবে।
          </p>
          <p className="mt-3 text-center text-sm font-noto-bengali text-charcoal/80 leading-relaxed">
            আজ প্রস্তুতির দিন, পরের সকালই দিন ১ — ইনশাআল্লাহ।
          </p>
        </div>
      </div>
    </div>
  );
}
