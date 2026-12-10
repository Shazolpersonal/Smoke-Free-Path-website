/**
 * Pricing — মানের একমাত্র উৎস lib/config.ts।
 * এখানে শুধু পুরনো import পথের জন্য সাজিয়ে দেওয়া হয়, যাতে
 * হোমে এক দাম আর checkout-এ আরেক দাম কখনো না দেখায়।
 */

import { BUNDLE_PRICE, CUSTOMER_LIMIT, ORIGINAL_PRICE } from "@/lib/config";

export const pricing = {
  original: ORIGINAL_PRICE,
  launch: BUNDLE_PRICE,
  customerLimit: CUSTOMER_LIMIT,
  currency: "৳",
  discount: Math.round((1 - BUNDLE_PRICE / ORIGINAL_PRICE) * 100),
  promiseDays: 41,
} as const;

export type Pricing = typeof pricing;
