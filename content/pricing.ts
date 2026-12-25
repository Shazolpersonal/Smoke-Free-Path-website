/**
 * Pricing — মানের একমাত্র উৎস lib/config.ts।
 * পুরোনো ৯৬৩/প্রথম ১,৮০০ আর ব্যবহার হয় না (সজল, ১৫ ডিসেম্বর ২০২৬)।
 */

import { BUNDLE_PRICE } from "@/lib/config";

export const pricing = {
  launch: BUNDLE_PRICE,
  currency: "৳",
  promiseDays: 41,
} as const;

export type Pricing = typeof pricing;
