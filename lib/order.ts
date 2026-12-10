/**
 * Order submission logic.
 *
 * Delivery choice (ক্রেতার পছন্দ):
 * - "whatsapp": অর্ডারের বিবরণ সাজিয়ে wa.me লিংকে WhatsApp খোলা হয়।
 *   ইমেইল বাধ্যতামূলক নয়। বার্তাটি পাঠালেই অর্ডার সম্পূর্ণ — তাই
 *   সফল বার্তায় সৎভাবে "শেষ ধাপ: WhatsApp-এ বার্তাটি পাঠান" বলা হয়।
 * - "email" (default):
 *   1. If NEXT_PUBLIC_ORDER_WORKER_URL is set, POST the order as JSON to
 *      the Cloudflare Worker (15s timeout). Worker emails the order to
 *      the operator and returns {ok: true, id} — তখনই কেবল
 *      "অর্ডার গৃহীত হয়েছে" বলা যায়।
 *   2. If the Worker call fails OR no URL is configured, fall back to a
 *      mailto: link pre-filled with the order details. মেইলটি ক্রেতা
 *      নিজে পাঠান, তাই বার্তা হয় "শেষ ধাপ: মেইলটি পাঠান"।
 *
 * দুই পথেই call-link tracking code সংযুক্ত হয় ও reportTrackedOrder
 * ডাকা হয়; ক্রেতা তা দেখেন না।
 */

import { WHATSAPP_NUMBER, normalizeBdPhone, toIntlBdPhone } from "@/lib/config";
import { getTrackingCode, reportTrackedOrder } from "@/lib/tracking";

export type PaymentMethod = "bkash" | "nagad";
export type DeliveryMethod = "email" | "whatsapp";

export interface OrderData {
  name: string;
  /** WhatsApp ডেলিভারি বাছলে ইমেইল ঐচ্ছিক। */
  email?: string;
  phone: string;
  purpose: "self" | "gift";
  paymentMethod: PaymentMethod;
  deliveryMethod?: DeliveryMethod;
  trxId: string;
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
  /** Short call-link tracking code from the SMS link, if any. */
  trackingCode?: string;
}

export interface OrderResult {
  ok: boolean;
  /** Server-assigned order id, if a Worker was contacted. */
  id?: string;
  /** True when we fell back to mailto because the Worker was unavailable. */
  mailtoFallback: boolean;
  /** কোন পথে অর্ডার গেল — UI-র সৎ শিরোনামের জন্য। */
  channel: "worker" | "mailto" | "whatsapp";
  /**
   * mailto/WhatsApp পথে আবার খোলার লিংক (অটো-খোলা আটকে গেলে
   * ব্যানারের বাটন দিয়ে ক্রেতা নিজে খুলতে পারবেন)।
   */
  actionUrl?: string;
  /** Human-readable status in Bengali for UI display. */
  message: string;
}

const FALLBACK_ORDER_EMAIL = "niyyah369app@gmail.com";
const WORKER_TIMEOUT_MS = 15_000;

function paymentMethodLabel(m: PaymentMethod): string {
  return m === "bkash" ? "বিকাশ (bKash)" : "নগদ (Nagad)";
}

function buildEmailSubject(data: OrderData): string {
  return `New Order: ${data.purpose.toUpperCase()} - ${data.name}`;
}

function buildEmailBody(data: OrderData): string {
  let body = `ORDER DETAILS:\n-------------------\n`;
  body += `Name: ${data.name}\n`;
  if (data.email) body += `Email: ${data.email}\n`;
  body += `Phone: ${data.phone}\n`;
  body += `Purpose: ${data.purpose}\n`;
  body += `Payment Method: ${paymentMethodLabel(data.paymentMethod)}\n`;
  body += `Delivery Method: ${data.deliveryMethod ?? "email"}\n`;
  body += `Transaction ID: ${data.trxId}\n`;
  if (data.trackingCode) body += `Tracking Code: ${data.trackingCode}\n`;
  body += `\n`;

  if (data.purpose === "gift") {
    body += `GIFT DETAILS:\n-------------------\n`;
    body += `Recipient Name: ${data.recipientName ?? ""}\n`;
    body += `Recipient Email: ${data.recipientEmail ?? ""}\n`;
    body += `Message: ${data.message || "None"}\n\n`;
  }

  body += `Please verify the transaction and send the download links.\n`;
  return body;
}

function buildMailtoUrl(data: OrderData): string {
  const to =
    process.env.NEXT_PUBLIC_ORDER_EMAIL ||
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL ||
    FALLBACK_ORDER_EMAIL;
  const subject = encodeURIComponent(buildEmailSubject(data));
  const body = encodeURIComponent(buildEmailBody(data));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

function buildWhatsAppMessage(data: OrderData): string {
  const lines: string[] = [
    "আসসালামু আলাইকুম। ধোঁয়া-মুক্ত পথ অর্ডার করতে চাই।",
    "",
    `নাম: ${data.name}`,
    `মোবাইল: ${data.phone}`,
    `উদ্দেশ্য: ${data.purpose === "gift" ? "উপহার হিসেবে" : "নিজের জন্য"}`,
    `পরিমাণ: ৳৩৬৯`,
    `পেমেন্ট মাধ্যম: ${paymentMethodLabel(data.paymentMethod)}`,
    `TrxID: ${data.trxId}`,
  ];
  if (data.email) lines.push(`ইমেইল: ${data.email}`);
  if (data.purpose === "gift") {
    lines.push("", "প্রাপকের তথ্য:");
    if (data.recipientName) lines.push(`প্রাপকের নাম: ${data.recipientName}`);
    if (data.recipientEmail) lines.push(`প্রাপকের ইমেইল: ${data.recipientEmail}`);
    if (data.message) lines.push(`বার্তা: ${data.message}`);
  }
  if (data.trackingCode) lines.push(`Tracking Code: ${data.trackingCode}`);
  lines.push(
    "",
    "পেমেন্ট যাচাই করে এই WhatsApp নম্বরেই ডাউনলোড লিংক পাঠাবেন, অনুগ্রহ করে।"
  );
  return lines.join("\n");
}

function buildWhatsAppUrl(data: OrderData): string {
  const intl = toIntlBdPhone(WHATSAPP_NUMBER);
  return `https://wa.me/${intl}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;
}

export async function submitOrder(input: OrderData): Promise<OrderResult> {
  // Attach the call-link tracking code automatically; the customer
  // never sees or types it.
  const data: OrderData = {
    ...input,
    phone: normalizeBdPhone(input.phone),
    email: input.email?.trim() || undefined,
    recipientEmail: input.recipientEmail?.trim() || undefined,
    trxId: input.trxId.trim().toUpperCase(),
    deliveryMethod: input.deliveryMethod ?? "email",
    trackingCode: getTrackingCode(),
  };

  // Path W: WhatsApp ডেলিভারি — সাজানো বার্তা নিয়ে WhatsApp খোলা হয়।
  // ক্রেতা বার্তাটি পাঠালেই অর্ডার সম্পূর্ণ, তাই বার্তায় তা সৎভাবে বলা হয়।
  if (data.deliveryMethod === "whatsapp") {
    const actionUrl = buildWhatsAppUrl(data);
    // ক্লিকের user-activation থাকতেই নতুন ট্যাবে খোলার চেষ্টা;
    // আটকে গেলে ব্যানারের বাটন (actionUrl) দিয়ে খোলা যাবে।
    window.open(actionUrl, "_blank", "noopener,noreferrer");
    void reportTrackedOrder(data);
    return {
      ok: true,
      mailtoFallback: false,
      channel: "whatsapp",
      actionUrl,
      message:
        "শেষ ধাপ: WhatsApp-এ সাজানো বার্তাটি পাঠান। WhatsApp না খুললে নিচের বাটনে চাপ দিন। বার্তা পাঠালেই অর্ডার সম্পূর্ণ হবে — পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে এই WhatsApp নম্বরেই ডাউনলোড লিংক পাবেন।",
    };
  }

  const workerUrl = process.env.NEXT_PUBLIC_ORDER_WORKER_URL;

  // Path A: Worker is configured — POST JSON (15 সেকেন্ড timeout সহ)।
  if (workerUrl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WORKER_TIMEOUT_MS);
    try {
      const res = await fetch(`${workerUrl.replace(/\/$/, "")}/orders`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });

      if (res.ok) {
        void reportTrackedOrder(data);
        const json = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          id?: string;
        };
        return {
          ok: true,
          id: json.id,
          mailtoFallback: false,
          channel: "worker",
          message:
            "ধন্যবাদ! আপনার অর্ডার গৃহীত হয়েছে। পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ইমেইলে ডাউনলোড লিংক পাবেন।",
        };
      }
      // Non-2xx → fall through to mailto fallback, but log for diagnostics.
      console.warn("[order] worker responded non-ok, falling back to mailto", {
        status: res.status,
      });
    } catch (err) {
      console.warn("[order] worker fetch failed, falling back to mailto", err);
    } finally {
      clearTimeout(timer);
    }
  }

  // Path B: no Worker configured OR Worker failed — mailto fallback.
  // মেইলটি ক্রেতা নিজে পাঠান; পাঠানোর আগে অর্ডার গৃহীত হয়নি।
  const actionUrl = buildMailtoUrl(data);
  window.location.href = actionUrl;
  void reportTrackedOrder(data);
  return {
    ok: true,
    mailtoFallback: true,
    channel: "mailto",
    actionUrl,
    message:
      "শেষ ধাপ: মেইলটি পাঠান। মেইল অ্যাপে সাজানো মেইলটি খুলেছে — “Send/পাঠান” চাপলেই অর্ডার সম্পূর্ণ হবে। মেইল অ্যাপ না খুললে নিচের বাটনে চাপ দিন। পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ইমেইলে ডাউনলোড লিংক পাবেন।",
  };
}
