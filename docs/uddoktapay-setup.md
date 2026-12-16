# UddoktaPay পরীক্ষার পথ — বসানোর নির্দেশনা

> **ভবিষ্যতের জন্য (সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬):** আপাতত গেটওয়ে নয়, অর্ডার হোয়াটসঅ্যাপে। এই নির্দেশনা পরে কাজে লাগবে।


১৫ ডিসেম্বর ২০২৬ · কোড-প্রস্তুতি শেষ, **চালু নয়**। নিবন্ধন, খরচ বা চাবি
বসানো হয়নি। সজলের স্পষ্ট অনুমোদনের পরেই নিচের ধাপগুলো হবে।

## এখন যা তৈরি আছে

- `lib/payment.ts` — ক্লায়েন্ট সাহায্যকারী `createUddoktaPayCheckout()`।
  checkout/gift পেজে এখনো বসানো হয়নি (জায়গা চিহ্নিত আছে ওই ফাইলে)।
- `workers/order-handler/src/index.ts` — তিনটি পথ:
  - `POST /payments/uddoktapay/create` — সার্ভার থেকে ৩৬৯ টাকার পেমেন্ট
    তৈরি করে `payment_url` দেয়। ক্লায়েন্টের পাঠানো দাম নেওয়া হয় না।
  - `POST /payments/uddoktapay/verify` — `invoice_id` দিয়ে সার্ভার থেকে
    UddoktaPay-এর `verify-payment` ডেকে যাচাই করে।
  - `POST /payments/uddoktapay/webhook` — খবরের শরীর বিশ্বাস না করে
    আবার সার্ভার-যাচাই করে।
- চাবি/ঠিকানা না থাকলে তিনটি পথই `503 payment_not_configured` দেয় —
  এখনকার সেন্ড-মানি + TrxID পথ আগের মতোই চলবে, কিছু ভাঙবে না।

নীতি অটুট: **সার্ভার-যাচাই ছাড়া ডেলিভারি নয়** — যাচাইয়ে
`COMPLETED` + পরিমাণ ঠিক ৩৬৯ + metadata-তে `order_id` মিললেই টাকা
পাওয়া গেছে ধরা হবে। ব্রাউজারের সফল পেজ বা webhook-এর কথায় নয়।

API নথি (১৫ ডিসেম্বর ২০২৬-এ পড়া):
- তৈরি: `POST {base}/api/checkout-v2`, header `RT-UDDOKTAPAY-API-KEY`,
  বাধ্যতামূলক `full_name, email, amount, metadata, redirect_url, cancel_url`
  — https://uddoktapay.readme.io/reference/create-charge-api-guideline
- যাচাই: `POST {base}/api/verify-payment` `{invoice_id}` →
  `status: COMPLETED | PENDING | ERROR`, `amount`, `metadata`
  — https://uddoktapay.readme.io/reference/verify-payment-api-guideline

## চালু করতে যা লাগবে (সজলের অনুমোদনের পর)

1. **UddoktaPay হিসাব** (ফ্রি/সস্তা প্ল্যানে পরীক্ষা) ও নিজের বিকাশ/নগদ
   হিসাব যুক্ত করা। মনে রাখা: এটি লাইসেন্সপ্রাপ্ত পেমেন্ট প্রতিষ্ঠান নয়,
   সফটওয়্যার — টাকা নিজের হিসাবেই আসে, কার্ড চলবে না, ব্যক্তিগত
   হিসাবের সীমা প্রযোজ্য। স্থায়ী পথ পরে আসল গেটওয়ে (ধাপ ৩ প্রতিবেদন)।
2. **Worker-এ চাবি ও ঠিকানা** (কোডে কখনো নয়):
   ```bash
   cd workers/order-handler
   npx wrangler secret put UDDOKTAPAY_API_KEY   # ড্যাশবোর্ডের চাবি
   ```
   `wrangler.toml`-এর `[vars]`-এ যোগ: `UDDOKTAPAY_BASE_URL`
   (যেমন `https://pay.example.com`) ও `SITE_URL`। তারপর Worker deploy।
3. **ডেলিভারির ব্যাকএন্ড তৈরি** (`src/backend.ts`, mock পরীক্ষায়
   ২৯/২৯ পাস): অর্ডার সংরক্ষণ (KV), একবারই লিংক/ইমেইল
   (idempotency), ৭ দিনের মেয়াদি লিংক, নতুন লিংক, ফেরতে লিংক বন্ধ,
   সজলের তালিকা। বাকি শুধু হিসাব বাঁধা: KV namespace, R2-তে জিপ,
   Resend চাবি — ধাপ `docs/order-backend-setup.md`-এ।
4. **checkout/gift পেজে বসানো**: ইমেইল তখন বাধ্যতামূলক করতে হবে
   (UddoktaPay-তে ইমেইল বাধ্যতামূলক)। বোতাম চাপলে
   `createUddoktaPayCheckout()` → `paymentUrl`-এ পাঠানো; ব্যর্থ হলে
   এখনকার সেন্ড-মানি পথ দেখানো। TrxID-র ঘর তখন যাবে।
   thank-you পেজে `invoice_id` query পড়ে Worker-এর `/verify`
   ডাকতে হবে; যাচাই না হলে ডাউনলোড নয়, অবস্থা দেখানোর পেজ।
5. **নিজের নম্বরে ছোট পরীক্ষা**: টাকা দেওয়া → যাচাই → ডেলিভারি →
   ফেরত (UddoktaPay পথে ফেরত হাতে সেন্ড মানি) — পুরো পথ চললে
   তবেই ক্রেতার জন্য খোলা।

## সতর্কতা

- ব্যক্তিগত নম্বর/চাবি এই রিপোতে বসানো হয়নি, বসানো যাবে না।
  `NEXT_PUBLIC_` নামে কোনো চাবি নয় — তা ব্রাউজারে যায়।
- পরীক্ষার পরিমাণ ছোট রাখা; বিক্রি বাড়লে মার্চেন্ট/গেটওয়েতে যাওয়া।
- দাম বদলালে `lib/config.ts`-এর `BUNDLE_PRICE` ও Worker-এর
  `BUNDLE_PRICE_BDT` দুটোই বদলাতে হবে।
