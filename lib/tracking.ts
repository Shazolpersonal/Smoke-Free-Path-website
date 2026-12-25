/**
 * Call-link tracking code (the short code in an SMS link like /1234).
 *
 * The Pages middleware (functions/_middleware.ts) catches /<code>,
 * records the first click, stores the code in the `sfp_ref` cookie for
 * 30 days and redirects to the homepage. This module reads that cookie
 * (with a localStorage backup, also expiring after 30 days) so an order
 * placed days later still carries the code. Nothing is shown to the
 * customer.
 */

import { TRACKING_WORKER_URL } from "@/lib/config";

export const TRACKING_COOKIE = "sfp_ref";
const STORAGE_KEY = "sfp_ref";
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
/** 2-6 digits (call tokens) or 4-6 letters/digits. Never a phone number. */
export const TRACKING_CODE_RE = /^(?:[0-9]{2,6}|[A-Za-z0-9]{4,6})$/;

function storeCode(code: string): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ code, exp: Date.now() + THIRTY_DAYS_MS })
    );
  } catch {
    // Storage unavailable; the cookie still carries the code.
  }
}

function readStoredCode(): string | undefined {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { code?: unknown; exp?: unknown };
    if (
      typeof parsed.code === "string" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now() &&
      TRACKING_CODE_RE.test(parsed.code)
    ) {
      return parsed.code;
    }
    // Expired or legacy (no expiry) value: drop it, as promised (30 days).
    window.localStorage.removeItem(STORAGE_KEY);
    return undefined;
  } catch {
    return undefined;
  }
}

export function getTrackingCode(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    // A ?ref=<code> link also works, and refreshes the stored code.
    const fromUrl = new URLSearchParams(window.location.search).get("ref");
    if (fromUrl && TRACKING_CODE_RE.test(fromUrl)) {
      storeCode(fromUrl);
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
      storeCode(fromCookie);
      return fromCookie;
    }
    return readStoredCode();
  } catch {
    return undefined;
  }
}

/**
 * Tell the tracking handler an order was placed with this code.
 * Best-effort only, with a short timeout: a tracking failure or hang
 * must never block or delay an order. Callers should not await this
 * before opening WhatsApp/mail.
 */
export async function reportTrackedOrder(data: {
  phone: string;
  purpose: "self" | "gift";
  trxId: string;
}): Promise<void> {
  const code = getTrackingCode();
  if (!code) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    await fetch(`${TRACKING_WORKER_URL}/order`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      // শুধু দরকারি তিনটি তথ্য — নাম/ইমেইল পাঠানো হয় না।
      body: JSON.stringify({
        code,
        phone: data.phone,
        purpose: data.purpose,
        trxId: data.trxId,
      }),
      keepalive: true,
      signal: controller.signal,
    });
  } catch {
    // Ignore: the order itself goes through WhatsApp / worker / email.
  } finally {
    clearTimeout(timer);
  }
}

/**
 * ফ্রি বোতাম / WhatsApp বোতামে চাপ গোনা। ব্যক্তিগত তথ্য নয় —
 * শুধু ঘটনা, জায়গা, আর থাকলে কল-লিংক টোকেন। ব্যর্থ হলে নীরব।
 */
export function reportButtonEvent(
  event: "free_click" | "wa_click",
  place: string
): void {
  try {
    const code = getTrackingCode();
    fetch(`${TRACKING_WORKER_URL}/event`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ event, place, ...(code ? { code } : {}) }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // মাপ ব্যর্থ হলেও পথ আটকাবে না।
  }
}
