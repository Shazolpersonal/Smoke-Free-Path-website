/**
 * Runtime-safe config reader.
 *
 * All values here are `NEXT_PUBLIC_*` environment variables inlined at
 * build time by Next.js. They therefore need hard-coded fallbacks that
 * match production reality, so the UI stays usable even if the
 * deployment forgets to set a variable.
 *
 * IMPORTANT: never put private secrets in this file — everything here
 * ships to the browser.
 */

/** Raw 11-digit BD mobile as stored in BKash/Nagad apps. */
export const BKASH_NUMBER: string =
  process.env.NEXT_PUBLIC_BKASH_NUMBER || "01977752579";

export const NAGAD_NUMBER: string =
  process.env.NEXT_PUBLIC_NAGAD_NUMBER || "01977752579";

export const WHATSAPP_NUMBER: string =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "01977752579";

/**
 * মনের কথা বলার হেল্পলাইন — একমাত্র উৎস এখানে।
 * content/book-preview.ts-এর মার্কডাউনেও একই নম্বর লেখা আছে;
 * ফুটার ও যোগাযোগ পাতা এখান থেকে নেয়, যাতে প্রিভিউ ছাঁটা
 * হলেও হেল্পলাইন সাইট থেকে না হারায়।
 */
export const HELPLINE_NUMBER: string = "09612119911";
export const HELPLINE_DISPLAY: string = "০৯৬১২-১১৯৯১১";
export const HELPLINE_HOURS: string = "প্রতিদিন বিকেল ৩টা–রাত ৩টা";

/** বিকাশ/নগদ অ্যাকাউন্টের নাম — পেমেন্টের আগে ক্রেতা মিলিয়ে নেবেন। */
export const PAYMENT_ACCOUNT_NAME: string = "সজল ইসলাম";

export const SUPPORT_EMAIL: string =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "niyyah369app@gmail.com";

export const ORDER_EMAIL: string =
  process.env.NEXT_PUBLIC_ORDER_EMAIL ||
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL ||
  "niyyah369app@gmail.com";

export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://smoke-free-path.pages.dev"
).replace(/\/$/, "");

/**
 * দামও env থেকে পড়া হয় না (CUSTOMER_LIMIT-এর মতোই): পুরনো env মান
 * থাকলে সাইট নীরবে ভুল দাম দেখাত। দাম বদলাতে হলে কোড বদলাতে হবে —
 * সেটাই নিরাপদ। এটাই দামের একমাত্র উৎস; content/pricing.ts এখান
 * থেকেই নেয়।
 */
export const BUNDLE_PRICE: number = 369;
export const ORIGINAL_PRICE: number = 963;
/**
 * First-customer offer limit: first 1,800 people.
 * Deliberately NOT read from NEXT_PUBLIC_CUSTOMER_LIMIT: the production
 * Pages environment still carried the old value 963, which made /gift/
 * show "প্রথম ৯৬৩ জন" even though the copy said 1,800. (963 is the
 * regular price in taka, not a customer count.)
 */
export const CUSTOMER_LIMIT: number = 1800;

/**
 * Call-link tracking handler (see workers/tracking-handler/).
 * Records first click + order per short SMS code; admin view lives at
 * `${TRACKING_WORKER_URL}/admin` behind a token kept out of git.
 */
export const TRACKING_WORKER_URL: string = (
  process.env.NEXT_PUBLIC_TRACKING_WORKER_URL ||
  "https://sfp-tracking.themuhurtoofficial.workers.dev"
).replace(/\/$/, "");

export const ORDER_WORKER_URL: string | undefined =
  process.env.NEXT_PUBLIC_ORDER_WORKER_URL || undefined;

/**
 * মোবাইল নম্বরকে 01… রূপে আনা — validation-এর আগে ব্যবহার করুন।
 * বাংলা অঙ্ক (০১৭…), +880/880/00880 দিয়ে লেখা নম্বর ও ফাঁক/ড্যাশ
 * সবই ঠিক হয়ে 11 অঙ্কের 01… রূপে আসে। মেলাতে না পারলে শুধু
 * অঙ্কগুলো ফেরত যায়, যাতে validation সঠিক বার্তা দেখাতে পারে।
 */
export function normalizeBdPhone(input: string | undefined | null): string {
  if (!input) return "";
  const bnDigits = "০১২৩৪৫৬৭৮৯";
  const latin = input.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));
  let digits = latin.replace(/\D/g, "");
  if (digits.startsWith("00880")) digits = digits.slice(2);
  if (digits.startsWith("880") && digits.length === 13) {
    return "0" + digits.slice(3);
  }
  if (digits.length === 10 && digits.startsWith("1")) return "0" + digits;
  return digits;
}

/** Convert "01977752579" → "8801977752579" for wa.me / tel: links. */
export function toIntlBdPhone(n: string | undefined | null): string {
  if (!n) return "";
  const digits = normalizeBdPhone(n);
  if (digits.startsWith("0")) return "880" + digits.slice(1);
  return digits;
}

/** Localized display for a phone number (e.g. "01977-752579"). */
export function formatBdPhoneDisplay(n: string | undefined | null): string {
  if (!n) return "";
  const digits = n.replace(/\D/g, "");
  if (digits.length !== 11) return n ?? "";
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
