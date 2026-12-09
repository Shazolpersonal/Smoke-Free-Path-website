/**
 * Call-link tracking code (the short code in an SMS link like /1234).
 *
 * The Pages middleware (functions/_middleware.ts) catches /<code>,
 * records the first click, stores the code in the `sfp_ref` cookie for
 * 30 days and redirects to the homepage. This module reads that cookie
 * (with a localStorage backup) so an order placed days later still
 * carries the code. Nothing is shown to the customer.
 */

import { TRACKING_WORKER_URL } from "@/lib/config";

export const TRACKING_COOKIE = "sfp_ref";
const STORAGE_KEY = "sfp_ref";
/** 2-6 digits (call tokens) or 4-6 letters/digits. Never a phone number. */
export const TRACKING_CODE_RE = /^(?:[0-9]{2,6}|[A-Za-z0-9]{4,6})$/;

export function getTrackingCode(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    // A ?ref=<code> link also works, and refreshes the stored code.
    const fromUrl = new URLSearchParams(window.location.search).get("ref");
    if (fromUrl && TRACKING_CODE_RE.test(fromUrl)) {
      window.localStorage.setItem(STORAGE_KEY, fromUrl);
      return fromUrl;
    }
    const cookie = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${TRACKING_COOKIE}=`));
    const fromCookie = cookie
      ? decodeURIComponent(cookie.slice(TRACKING_COOKIE.length + 1))
      : undefined;
    if (fromCookie && TRACKING_CODE_RE.test(fromCookie)) {
      window.localStorage.setItem(STORAGE_KEY, fromCookie);
      return fromCookie;
    }
    const fromStorage = window.localStorage.getItem(STORAGE_KEY) ?? undefined;
    return fromStorage && TRACKING_CODE_RE.test(fromStorage)
      ? fromStorage
      : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Tell the tracking handler an order was placed with this code.
 * Best-effort only: a tracking failure must never block an order.
 */
export async function reportTrackedOrder(data: {
  phone: string;
  purpose: "self" | "gift";
  trxId: string;
}): Promise<void> {
  const code = getTrackingCode();
  if (!code) return;
  try {
    await fetch(`${TRACKING_WORKER_URL}/order`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code, ...data }),
      keepalive: true,
    });
  } catch {
    // Ignore: the order itself goes through the order worker / email.
  }
}
