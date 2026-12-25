/**
 * হোয়াটসঅ্যাপ অর্ডার ব্যবস্থা (সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬)।
 *
 * আপাতত কঠিন গেটওয়ে নয়: অর্ডার হোয়াটসঅ্যাপ বিজনেসে, টাকা নিজস্ব
 * বিকাশ/নগদে, প্যাকেজ হোয়াটসঅ্যাপেই পাঠানো হবে। হোয়াটসঅ্যাপ বিজনেস নম্বর
 * +8801341635152 (lib/config.ts); বিকাশ/নগদ আগের নম্বরেই থাকবে।
 * গেটওয়ে/ব্যাকএন্ড ভবিষ্যতের জন্য রাখা আছে (docs/order-backend-setup.md)।
 */

import { WHATSAPP_NUMBER, toIntlBdPhone } from "@/lib/config";

function waUrl(message: string): string {
  return `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(message)}`;
}

export const ORDER_WHATSAPP_MESSAGE =
  "আসসালামু আলাইকুম। আমি ধোঁয়া-মুক্ত পথের সম্পূর্ণ প্যাকেজ (৳৩৬৯) নিতে চাই। পেমেন্টের নিয়মটা জানাবেন।";

export const GIFT_WHATSAPP_MESSAGE =
  "আসসালামু আলাইকুম। আমি প্রিয়জনের জন্য ধোঁয়া-মুক্ত পথের সম্পূর্ণ প্যাকেজটি (৳৩৬৯) উপহার দিতে চাই। পেমেন্টের নিয়মটা জানাবেন।";

export const QUESTION_WHATSAPP_MESSAGE =
  "আসসালামু আলাইকুম। কেনার আগে ধোঁয়া-মুক্ত পথ সম্পর্কে একটা প্রশ্ন আছে।";

export const ORDER_WHATSAPP_URL = waUrl(ORDER_WHATSAPP_MESSAGE);
export const GIFT_WHATSAPP_URL = waUrl(GIFT_WHATSAPP_MESSAGE);
export const QUESTION_WHATSAPP_URL = waUrl(QUESTION_WHATSAPP_MESSAGE);
