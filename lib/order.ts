/**
 * Order submission logic.
 *
 * অর্ডার জমা মানেই সার্ভারে পৌঁছানো — ডেলিভারির মাধ্যম যাই হোক
 * (ইমেইল বা WhatsApp), আগে order Worker-এ POST করা হয়। WhatsApp
 * শুধু ডাউনলোড লিংক পাওয়ার মাধ্যম, অর্ডার পাঠানোর মাধ্যম নয়;
 * তাই "শেষ ধাপ: WhatsApp-এ বার্তাটি পাঠান" ধরনের ফাঁদ আর নেই।
 *
 * 1. NEXT_PUBLIC_ORDER_WORKER_URL সেট থাকলে সব ডেলিভারি মাধ্যমেই
 *    Worker-এ JSON POST (15s timeout)। Worker অর্ডারটি অপারেটরের
 *    ইমেইলে পাঠিয়ে {ok: true, id} ফেরত দিলেই কেবল
 *    "অর্ডার পৌঁছেছে" বলা হয় — তখনই ফর্ম লক ও খসড়া মোছা যাবে।
 * 2. Worker না থাকলে/ব্যর্থ হলে অর্ডার গৃহীত হয়নি — সৎভাবে তা
 *    জানিয়ে দুটি বিকল্প দেওয়া হয়: WhatsApp-এ অর্ডারের বিবরণ
 *    পাঠানো অথবা সাজানো মেইল পাঠানো। কোনোটাই অটো-খোলা হয় না;
 *    ক্রেতা নিজে বাটনে চাপ দেন, ফর্ম ও খসড়া অক্ষত থাকে যাতে
 *    আবার চেষ্টাও করা যায়।
 *
 * দুই পথেই call-link tracking code সংযুক্ত হয় ও reportTrackedOrder
 * ডাকা হয়; ক্রেতা তা দেখেন না। ব্যর্থ পথেও report রাখা হয়েছে
 * যাতে tracking code থাকলে ফোন/TrxID admin-এ থেকে যায় এবং
 * ক্রেতা বিকল্প পথে না গেলেও অর্ডারটি উদ্ধার করা যায়।
 */

import {
  ORDER_WORKER_URL,
  WHATSAPP_NUMBER,
  normalizeBdPhone,
  toIntlBdPhone,
} from "@/lib/config";
import { getTrackingCode, reportTrackedOrder } from "@/lib/tracking";

export type PaymentMethod = "bkash" | "nagad";
export type DeliveryMethod = "email" | "whatsapp";

export interface OrderData {
  name: string;
  /** ইমেইল ঐচ্ছিক — ডেলিভারি WhatsApp ও ইমেইল দুটোতেই (ইমেইল দিলে)। */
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
  /** True only when the order actually reached the server (Worker). */
  ok: boolean;
  /** Server-assigned order id, when the Worker accepted the order. */
  id?: string;
  /** "worker" = সার্ভারে পৌঁছেছে; "fallback" = পৌঁছায়নি, বিকল্প পথ দরকার। */
  channel: "worker" | "fallback";
  /** Fallback: সাজানো মেইল খোলার লিংক (ক্রেতা নিজে পাঠাবেন)। */
  mailtoUrl?: string;
  /** Fallback: অর্ডারের বিবরণসহ WhatsApp লিংক (ক্রেতা নিজে পাঠাবেন)। */
  whatsappUrl?: string;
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
  body += `Delivery: WhatsApp${data.email ? " + buyer email" : ""}${
    data.purpose === "gift" && data.recipientEmail ? " + recipient email" : ""
  } (send to all listed)\n`;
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
    "আসসালামু আলাইকুম। ওয়েবসাইট থেকে ধোঁয়া-মুক্ত পথের অর্ডার জমা দিতে সমস্যা হয়েছে, তাই অর্ডারের বিবরণ এখানে পাঠাচ্ছি।",
    "",
    `নাম: ${data.name}`,
    `মোবাইল: ${data.phone}`,
    `উদ্দেশ্য: ${data.purpose === "gift" ? "উপহার হিসেবে" : "নিজের জন্য"}`,
    data.purpose === "gift"
      ? `ডেলিভারি: আমার WhatsApp-এ${data.recipientEmail ? " ও প্রাপকের ইমেইলে" : ""}${data.email ? " ও আমার ইমেইলে" : ""}`
      : `ডেলিভারি: WhatsApp${data.email ? " ও ইমেইল দুটোতেই" : "-এ"}`,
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
    "পেমেন্ট যাচাই করে ডাউনলোড লিংক পাঠাবেন, অনুগ্রহ করে।"
  );
  return lines.join("\n");
}

function buildWhatsAppUrl(data: OrderData): string {
  const intl = toIntlBdPhone(WHATSAPP_NUMBER);
  return `https://wa.me/${intl}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;
}

/** সার্ভারে পৌঁছানোর পরের সৎ বার্তা — প্রাপ্তির খবর + যাচাইয়ের পর ডেলিভারি। */
function successMessage(data: OrderData): string {
  const receipt =
    "সজল নিজে আপনার WhatsApp-এ অর্ডারের প্রাপ্তির খবর জানিয়ে দেবেন।";
  if (data.purpose === "gift") {
    const extra = data.recipientEmail
      ? " প্রাপকের ইমেইলেও সরাসরি যাবে।"
      : data.email
        ? " আপনার ইমেইলেও যাবে।"
        : "";
    return `ধন্যবাদ! উপহারের অর্ডার পৌঁছেছে। ${receipt} পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে আপনার WhatsApp-এ ডাউনলোড লিংক পাবেন — সেখান থেকে প্রিয়জনকে পাঠিয়ে দেবেন।${extra}`;
  }
  const extra = data.email
    ? " ইমেইলেও যাবে — ইনবক্সে না পেলে স্প্যাম ফোল্ডার দেখে নেবেন।"
    : "";
  return `ধন্যবাদ! আপনার অর্ডার পৌঁছেছে। ${receipt} পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে এই WhatsApp নম্বরে ডাউনলোড লিংক পাবেন।${extra}`;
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
    deliveryMethod: input.deliveryMethod ?? "whatsapp",
    trackingCode: getTrackingCode(),
  };

  // Path A: Worker configured — ডেলিভারির মাধ্যম যাই হোক, আগে
  // সার্ভারে জমা (15 সেকেন্ড timeout সহ)।
  if (ORDER_WORKER_URL) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WORKER_TIMEOUT_MS);
    try {
      const res = await fetch(
        `${ORDER_WORKER_URL.replace(/\/$/, "")}/orders`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(data),
          signal: controller.signal,
        }
      );
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
      };
      if (res.ok && json.ok !== false) {
        void reportTrackedOrder(data);
        return {
          ok: true,
          id: json.id,
          channel: "worker",
          message: successMessage(data),
        };
      }
      // Non-2xx / ok:false → honest fallback below, log for diagnostics.
      console.warn("[order] worker did not accept order, offering fallback", {
        status: res.status,
      });
    } catch (err) {
      console.warn("[order] worker fetch failed, offering fallback", err);
    } finally {
      clearTimeout(timer);
    }
  }

  // Path B: no Worker configured OR Worker failed — অর্ডার এখনো
  // পৌঁছায়নি। অটো-খোলা নয়; দুটি বিকল্প বাটন দেখানো হয় এবং
  // ফর্ম/খসড়া অক্ষত থাকে, যাতে অর্ডার হারিয়ে না যায়।
  void reportTrackedOrder(data);
  return {
    ok: false,
    channel: "fallback",
    mailtoUrl: buildMailtoUrl(data),
    whatsappUrl: buildWhatsAppUrl(data),
    message:
      "দুঃখিত, অর্ডারটি সার্ভারে পৌঁছায়নি — আপনার লেখা তথ্য এই পেজেই সংরক্ষিত আছে, হারায়নি। অর্ডার হারিয়ে না যেতে নিচের যেকোনো একটি বাটনে অর্ডারের বিবরণ পাঠান (WhatsApp বা মেইল)। বিবরণ পৌঁছালে সজল নিজে আপনার WhatsApp-এ প্রাপ্তির খবর জানিয়ে দেবেন, আর পেমেন্ট যাচাইয়ের পর ডাউনলোড লিংক যাবে।",
  };
}
