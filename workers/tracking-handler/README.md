# Call-link tracking handler

Records per short SMS code (e.g. `/1234`): first link-open time, order
time/phone/purpose/trx, and payment-confirmed flag.

- Live: https://sfp-tracking.themuhurtoofficial.workers.dev
- Admin page: https://sfp-tracking.themuhurtoofficial.workers.dev/admin
  (enter the admin token; token is NOT in git — ask the owner)
- Code format: 2-6 digits, or 4-6 letters/digits. Recommended for the
  call system: start at 1000 and count up (1000, 1001, ...).
- The website side is `functions/_middleware.ts` (click + 30-day
  cookie + redirect home) and `lib/tracking.ts` / `lib/order.ts`
  (order reporting). See `docs/TRACKING.md`.
