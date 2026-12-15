/**
 * UddoktaPay পরীক্ষার পথ — ক্লায়েন্ট দিকের প্রস্তুতি (১৫ ডিসেম্বর ২০২৬)।
 *
 * এখনো checkout/gift পেজে বসানো হয়নি: নিবন্ধন, API চাবি ও সজলের
 * অনুমোদন ছাড়া চালু হবে না। বসানোর জায়গা ও ধাপ: docs/uddoktapay-setup.md
 *
 * নীতি অটুট:
 * - API চাবি কখনো ব্রাউজারে নয়; চাবি শুধু order Worker-এর secret-এ।
 * - টাকার পরিমাণ ক্লায়েন্ট ঠিক করে না — Worker সার্ভার থেকে ৩৬৯ বসায়।
 * - ব্রাউজারের "সফল" পেজ দেখে ডেলিভারি নয়; Worker সার্ভার থেকে
 *   UddoktaPay-এর verify-payment ডেকে COMPLETED + পরিমাণ মিললেই
 *   টাকা পাওয়া গেছে ধরা হবে।
 */

import { ORDER_WORKER_URL, normalizeBdPhone } from "@/lib/config";
import { getTrackingCode } from "@/lib/tracking";

export interface UddoktaPayCheckoutInput {
  name: string;
  /** UddoktaPay-তে ইমেইল বাধ্যতামূলক — checkout-এ তখন ইমেইল আবশ্যক করতে হবে। */
  email: string;
  phone: string;
  purpose: "self" | "gift";
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
}

export type UddoktaPayCheckoutResult =
  | { ok: true; paymentUrl: string; orderId: string }
  | {
      ok: false;
      /** not_configured = চাবি/Worker বসেনি, এখনকার ম্যানুয়াল পথই চলবে। */
      reason: "not_configured" | "rejected" | "network";
      message: string;
    };

const TIMEOUT_MS = 15_000;

/**
 * Worker-কে দিয়ে UddoktaPay পেমেন্ট তৈরি করিয়ে payment_url আনে।
 * সফল হলে কলার `window.location.assign(paymentUrl)` করবেন।
 * ব্যর্থ হলে এখনকার সেন্ড-মানি পথ দেখানো হবে — অর্ডার হারাবে না।
 */
export async function createUddoktaPayCheckout(
  input: UddoktaPayCheckoutInput
): Promise<UddoktaPayCheckoutResult> {
  if (!ORDER_WORKER_URL) {
    return {
      ok: false,
      reason: "not_configured",
      message: "অটোমেট পেমেন্ট এখনো চালু হয়নি।",
    };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(
      `${ORDER_WORKER_URL.replace(/\/$/, "")}/payments/uddoktapay/create`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: input.name.trim(),
          email: input.email.trim(),
          phone: normalizeBdPhone(input.phone),
          purpose: input.purpose,
          recipientName: input.recipientName?.trim() || undefined,
          recipientEmail: input.recipientEmail?.trim() || undefined,
          message: input.message?.trim() || undefined,
          trackingCode: getTrackingCode(),
        }),
        signal: controller.signal,
      }
    );
    const json = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      paymentUrl?: string;
      orderId?: string;
      error?: string;
    };
    if (res.ok && json.ok && json.paymentUrl && json.orderId) {
      // শুধু https পেমেন্ট পেজেই পাঠানো হবে।
      if (!json.paymentUrl.startsWith("https://")) {
        return {
          ok: false,
          reason: "rejected",
          message: "পেমেন্ট পেজের ঠিকানা ঠিক নয়। আবার চেষ্টা করুন।",
        };
      }
      return { ok: true, paymentUrl: json.paymentUrl, orderId: json.orderId };
    }
    if (res.status === 503 || json.error === "payment_not_configured") {
      return {
        ok: false,
        reason: "not_configured",
        message: "অটোমেট পেমেন্ট এখনো চালু হয়নি।",
      };
    }
    return {
      ok: false,
      reason: "rejected",
      message: "পেমেন্ট শুরু করা যায়নি। তথ্য মিলিয়ে আবার চেষ্টা করুন।",
    };
  } catch {
    return {
      ok: false,
      reason: "network",
      message: "নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।",
    };
  } finally {
    clearTimeout(timer);
  }
}
