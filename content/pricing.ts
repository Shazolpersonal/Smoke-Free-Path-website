/**
 * Pricing Configuration
 * Launch pricing: ৳369 (regular ৳963) for the first 1,800 customers.
 */

export const pricing = {
  // Original price (before discount)
  original: 963,

  // Launch price (discounted)
  launch: 369,

  // Customer limit for launch pricing
  customerLimit: 1800,

  // Currency symbol
  currency: "৳",

  // Discount percentage (calculated)
  discount: Math.round((1 - 369 / 963) * 100), // 62%

  // Days in the promise period
  promiseDays: 41,
} as const;

export type Pricing = typeof pricing;
