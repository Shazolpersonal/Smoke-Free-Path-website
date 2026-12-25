import {
  BKASH_NUMBER,
  PAYMENT_ACCOUNT_NAME,
  WHATSAPP_NUMBER,
  formatBdPhoneDisplay,
} from "@/lib/config";
import { CopyNumberButton } from "@/components/ui/CopyNumberButton";

/**
 * দুই নম্বরের ভূমিকা আলাদা বাক্সে (সজলের সিদ্ধান্ত, ২৬ ডিসেম্বর ২০২৬):
 * পেমেন্ট নম্বর প্রকাশ্য, সব পেজে একই নির্দেশনা।
 * বার্তার নম্বরে টাকা নয়, টাকার নম্বরে মেসেজ নয়।
 */
export function PaymentNumbers({ dark = false }: { dark?: boolean }) {
  const box = dark
    ? "rounded-2xl bg-white-pure/[0.06] p-4"
    : "rounded-2xl border border-emerald-deep/15 bg-white-pure p-4";
  const title = dark
    ? "font-hind-siliguri text-base font-bold text-gold-glow"
    : "font-hind-siliguri text-base font-bold text-emerald-deep";
  const body = dark
    ? "mt-1 font-noto-bengali text-[15px] leading-[1.7] text-ink-on-dark"
    : "mt-1 font-noto-bengali text-[15px] leading-[1.7] text-charcoal/90";
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className={box}>
        <p className={title}>💬 বার্তার নম্বর (শুধু WhatsApp)</p>
        <p className={body}>
          <strong className="font-hind-siliguri text-lg">
            {formatBdPhoneDisplay(WHATSAPP_NUMBER)}
          </strong>{" "}
          — এই নম্বরে টাকা পাঠাবেন না।
        </p>
        <div className="mt-2">
          <CopyNumberButton number={WHATSAPP_NUMBER} />
        </div>
      </div>
      <div className={box}>
        <p className={title}>💸 টাকার নম্বর (শুধু বিকাশ/নগদ Send Money)</p>
        <p className={body}>
          <strong className="font-hind-siliguri text-lg">
            {formatBdPhoneDisplay(BKASH_NUMBER)}
          </strong>{" "}
          — বিকাশ ও নগদে একই নম্বর, এই নম্বরে মেসেজ নয়। নাম:{" "}
          <strong>{PAYMENT_ACCOUNT_NAME}</strong>। নাম না মিললে পাঠাবেন না।
        </p>
        <div className="mt-2">
          <CopyNumberButton number={BKASH_NUMBER} />
        </div>
      </div>
    </div>
  );
}
