/**
 * ধোঁয়া-মুক্ত পথ :: order-handler Worker
 *
 * POST /orders
 *   body: OrderData JSON (see ../lib/order.ts for the shape on the client)
 *   returns: { ok: true, id: string }  on success
 *            { ok: false, error }       on validation / send failure
 *
 * GET /health  →  200 "ok"  (cheap ping endpoint for monitoring)
 *
 * Secrets (wrangler secret put):
 *   RESEND_API_KEY   — from resend.com dashboard
 *   ORDER_EMAIL      — destination Gmail (niyyah369app@gmail.com)
 *   UDDOKTAPAY_API_KEY — UddoktaPay dashboard থেকে (বসানো না থাকলে
 *                        পেমেন্টের পথ 503 দেবে, ম্যানুয়াল পথই চলবে)
 *
 * UddoktaPay পরীক্ষার পথ (১৫ ডিসেম্বর ২০২৬, এখনো চালু নয়):
 *   POST /payments/uddoktapay/create  — পেমেন্ট তৈরি, payment_url ফেরত
 *   POST /payments/uddoktapay/verify  — invoice_id সার্ভার থেকে যাচাই
 *   POST /payments/uddoktapay/webhook — খবর এলেও বিশ্বাস নয়, আবার যাচাই
 * নীতি: সার্ভার-যাচাই (COMPLETED + ৩৬৯ টাকা + order_id মিল) ছাড়া
 * ডেলিভারি নয়। বসানোর ধাপ: docs/uddoktapay-setup.md (মূল রিপোতে)।
 *
 * Vars (wrangler.toml):
 *   ALLOWED_ORIGINS  — array of origins permitted by CORS
 *   FROM_EMAIL       — RFC 5322 From header
 */

import {
  adminPageHtml,
  createOrder,
  handleAdminOrders,
  handleAdminRefund,
  handleDownload,
  handleGatewayPlaceholder,
  handleOrderCreate,
  handleOrderStatus,
  handleRenewLink,
  markOrderFailed,
  markOrderPaid,
  storageConfigured,
  type BackendEnv,
} from "./backend.js";

interface Env extends BackendEnv {
  RESEND_API_KEY: string;
  ORDER_EMAIL: string;
  ALLOWED_ORIGINS: string[];
  FROM_EMAIL: string;
  /** UddoktaPay — secret; না থাকলে পেমেন্টের পথ বন্ধ (503)। */
  UDDOKTAPAY_API_KEY?: string;
  /** যেমন https://pay.example.com — UddoktaPay ইনস্টলের ঠিকানা (var)। */
  UDDOKTAPAY_BASE_URL?: string;
}

interface OrderData {
  name: string;
  /** WhatsApp ডেলিভারি বাছলে ইমেইল নাও থাকতে পারে। */
  email?: string;
  phone: string;
  purpose: "self" | "gift";
  paymentMethod?: "bkash" | "nagad";
  deliveryMethod?: "email" | "whatsapp";
  trxId: string;
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
  trackingCode?: string;
}

/** very small validator — no external deps */
function validateOrder(o: unknown): OrderData | string {
  if (!o || typeof o !== "object") return "Body must be a JSON object";
  const d = o as Record<string, unknown>;
  const required: Array<keyof OrderData> = [
    "name",
    "phone",
    "purpose",
    "trxId",
  ];
  for (const k of required) {
    if (typeof d[k] !== "string" || (d[k] as string).length === 0) {
      return `Field '${k}' is required`;
    }
    // 🛡️ Sentinel: Enforce max length on required strings (DoS prevention)
    if ((d[k] as string).length > 255) {
      return `Field '${k}' exceeds maximum length of 255`;
    }
  }
  if (d.purpose !== "self" && d.purpose !== "gift") {
    return "purpose must be 'self' or 'gift'";
  }
  if (
    d.paymentMethod !== undefined &&
    d.paymentMethod !== "bkash" &&
    d.paymentMethod !== "nagad"
  ) {
    return "paymentMethod must be 'bkash' or 'nagad'";
  }
  if (
    d.deliveryMethod !== undefined &&
    d.deliveryMethod !== "email" &&
    d.deliveryMethod !== "whatsapp"
  ) {
    return "deliveryMethod must be 'email' or 'whatsapp'";
  }
  // ইমেইল ডেলিভারিতে ইমেইল বাধ্যতামূলক; WhatsApp ডেলিভারিতে ঐচ্ছিক।
  if (d.deliveryMethod !== "whatsapp") {
    if (typeof d.email !== "string" || d.email.length === 0) {
      return "Field 'email' is required";
    }
    if (d.email.length > 255) {
      return "Field 'email' exceeds maximum length of 255";
    }
  }
  if (!/^01[3-9]\d{8}$/.test(d.phone as string)) {
    return "phone must be a valid BD mobile (01[3-9]XXXXXXXX)";
  }
  if (
    d.email !== undefined &&
    (typeof d.email !== "string" ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email))
  ) {
    return "email is not valid";
  }
  if ((d.purpose as string) === "gift") {
    if (!d.recipientName) {
      return "gift orders need recipientName";
    }
    if (d.deliveryMethod !== "whatsapp" && !d.recipientEmail) {
      return "gift orders need recipientEmail for email delivery";
    }
  }

  // 🛡️ Sentinel: Enforce types and bounds on optional fields
  const optional: Array<keyof OrderData> = ["recipientName", "recipientEmail", "message", "trackingCode", "email"];
  for (const k of optional) {
    if (d[k] !== undefined) {
      if (typeof d[k] !== "string") return `Field '${k}' must be a string if provided`;
      if ((d[k] as string).length > 2000) return `Field '${k}' exceeds maximum length`;
    }
  }
  return d as unknown as OrderData;
}

function corsHeaders(origin: string | null, allowed: string[]) {
  const ok = origin
    ? allowed.some((a) => {
        if (origin === a) return true;
        try {
          const aUrl = new URL(a);
          const oUrl = new URL(origin);
          // Only allow preview branches for .pages.dev hostnames that are explicitly allowed
          if (aUrl.hostname.endsWith(".pages.dev")) {
            return (
              oUrl.hostname.endsWith("." + aUrl.hostname) &&
              oUrl.protocol === aUrl.protocol
            );
          }
        } catch {
          // Ignore invalid URLs
        }
        return false;
      })
    : false;
  return {
    "Access-Control-Allow-Origin": ok ? origin! : allowed[0] ?? "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };
}

function buildEmailHtml(d: OrderData, id: string): string {
  const escape = (s: string) =>
    s.replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[c] as string)
    );

  const giftBlock =
    d.purpose === "gift"
      ? `
    <tr><td><strong>Gift for:</strong></td><td>${escape(d.recipientName || "")}</td></tr>
    <tr><td><strong>Recipient email:</strong></td><td>${escape(d.recipientEmail || "—")}</td></tr>
    <tr><td><strong>Message:</strong></td><td>${escape(d.message || "—")}</td></tr>`
      : "";

  return `<!doctype html>
<html><body style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto;padding:24px">
  <h1 style="color:#0B3B36">New Order :: ধোঁয়া-মুক্ত পথ</h1>
  <p>Order id: <code>${id}</code></p>
  <table cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%;border:1px solid #ddd">
    <tr><td><strong>Name:</strong></td><td>${escape(d.name)}</td></tr>
    ${d.email ? `<tr><td><strong>Email:</strong></td><td><a href="mailto:${escape(d.email)}">${escape(d.email)}</a></td></tr>` : ""}
    <tr><td><strong>Phone:</strong></td><td><a href="tel:+88${escape(d.phone)}">${escape(d.phone)}</a></td></tr>
    <tr><td><strong>Purpose:</strong></td><td>${d.purpose}</td></tr>
    <tr><td><strong>Payment Method:</strong></td><td>${d.paymentMethod === "bkash" ? "বিকাশ (bKash)" : d.paymentMethod === "nagad" ? "নগদ (Nagad)" : "—"}</td></tr>
    <tr><td><strong>Delivery Method:</strong></td><td>${d.deliveryMethod === "whatsapp" ? "WhatsApp" : "Email"}</td></tr>
    <tr><td><strong>Transaction ID:</strong></td><td>${escape(d.trxId)}</td></tr>
    ${d.trackingCode ? `<tr><td><strong>Tracking Code:</strong></td><td>${escape(d.trackingCode)}</td></tr>` : ""}
    ${giftBlock}
  </table>
  <p style="color:#666;margin-top:24px">Verify the bKash/Nagad transaction and reply within 6 hours with the bundle link (3 APKs + Offline Book HTML PWA + 35-track Audiobook + Printable PDF).</p>
</body></html>`;
}

async function sendViaResend(env: Env, d: OrderData, id: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.FROM_EMAIL,
      to: env.ORDER_EMAIL,
      ...(d.email ? { reply_to: d.email } : {}),
      subject: `New Order: ${d.purpose.toUpperCase()} - ${d.name}`,
      html: buildEmailHtml(d, id),
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend error ${res.status}: ${body}`);
  }
}


// ---------------------------------------------------------------------------
// UddoktaPay পরীক্ষার পথ — চাবি ছাড়া নিরাপদ প্রস্তুতি।
// API নথি (১৫ ডিসেম্বর ২০২৬-এ পড়া):
//   তৈরি:  POST {base}/api/checkout-v2   (full_name, email, amount,
//          metadata, redirect_url, return_type, cancel_url, webhook_url)
//          -> { status: true, payment_url }
//   যাচাই: POST {base}/api/verify-payment { invoice_id }
//          -> { status: "COMPLETED"|"PENDING"|"ERROR", amount, metadata, ... }
// দুটোতেই header: RT-UDDOKTAPAY-API-KEY (শুধু এই Worker-এর secret-এ)।
// ---------------------------------------------------------------------------

/** দামের একমাত্র উৎস lib/config.ts-এর BUNDLE_PRICE-এর সঙ্গে মিলিয়ে রাখুন। */
const BUNDLE_PRICE_BDT = 369;

interface PaymentCreateInput {
  name: string;
  email: string;
  phone: string;
  purpose: "self" | "gift";
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
  trackingCode?: string;
}

function validatePaymentCreate(o: unknown): PaymentCreateInput | string {
  if (!o || typeof o !== "object") return "Body must be a JSON object";
  const d = o as Record<string, unknown>;
  for (const k of ["name", "email", "phone"] as const) {
    if (typeof d[k] !== "string" || (d[k] as string).length === 0) {
      return `Field '${k}' is required`;
    }
    if ((d[k] as string).length > 255) return `Field '${k}' is too long`;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email as string)) {
    return "email is not valid";
  }
  if (!/^01[3-9]\d{8}$/.test(d.phone as string)) {
    return "phone must be a valid BD mobile (01[3-9]XXXXXXXX)";
  }
  if (d.purpose !== "self" && d.purpose !== "gift") {
    return "purpose must be 'self' or 'gift'";
  }
  for (const k of ["recipientName", "recipientEmail", "message", "trackingCode"] as const) {
    if (d[k] !== undefined && (typeof d[k] !== "string" || (d[k] as string).length > 2000)) {
      return `Field '${k}' must be a short string if provided`;
    }
  }
  return d as unknown as PaymentCreateInput;
}

function uddoktaPayConfigured(env: Env): boolean {
  return Boolean(env.UDDOKTAPAY_API_KEY && env.UDDOKTAPAY_BASE_URL);
}

async function uddoktaPayPost(
  env: Env,
  path: string,
  body: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const base = (env.UDDOKTAPAY_BASE_URL ?? "").replace(/\/$/, "");
  const res = await fetch(`${base}${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      "RT-UDDOKTAPAY-API-KEY": env.UDDOKTAPAY_API_KEY ?? "",
    },
    body: JSON.stringify(body),
  });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    throw new Error(`UddoktaPay ${path} failed: ${res.status}`);
  }
  return json;
}

/**
 * সার্ভার-যাচাই: invoice_id দিয়ে UddoktaPay-কে সরাসরি জিজ্ঞেস করা।
 * COMPLETED + পরিমাণ ৩৬৯ + metadata-তে order_id — তিনটাই মিললেই
 * টাকা পাওয়া গেছে। ব্রাউজার/webhook-এর কথায় কখনো ডেলিভারি নয়।
 */
async function verifyUddoktaPayPayment(
  env: Env,
  invoiceId: string
): Promise<
  | { verified: true; orderId: string; paymentMethod?: string; transactionId?: string }
  | { verified: false; status: string; orderId: string }
> {
  const data = await uddoktaPayPost(env, "/api/verify-payment", {
    invoice_id: invoiceId,
  });
  const status = typeof data.status === "string" ? data.status : "ERROR";
  const amount = Number.parseFloat(String(data.amount ?? ""));
  const metadata = (data.metadata ?? {}) as Record<string, unknown>;
  const orderId =
    typeof metadata.order_id === "string" ? metadata.order_id : "";
  if (status !== "COMPLETED" || amount !== BUNDLE_PRICE_BDT || !orderId) {
    return { verified: false, status, orderId };
  }
  return {
    verified: true,
    orderId,
    paymentMethod:
      typeof data.payment_method === "string" ? data.payment_method : undefined,
    transactionId:
      typeof data.transaction_id === "string" ? data.transaction_id : undefined,
  };
}

async function handlePaymentCreate(
  req: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  if (!uddoktaPayConfigured(env)) {
    return Response.json(
      { ok: false, error: "payment_not_configured" },
      { status: 503, headers: cors }
    );
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400, headers: cors });
  }
  const input = validatePaymentCreate(body);
  if (typeof input === "string") {
    return Response.json({ ok: false, error: input }, { status: 400, headers: cors });
  }
  if (!storageConfigured(env)) {
    // সংরক্ষণ ছাড়া টাকা নিলে অর্ডার হারাতে পারে — তাই আগে বন্ধ।
    return Response.json(
      { ok: false, error: "storage_not_configured" },
      { status: 503, headers: cors }
    );
  }
  const site = (env.SITE_URL ?? "https://smoke-free-path.pages.dev").replace(/\/$/, "");
  const order = await createOrder(env, input, BUNDLE_PRICE_BDT);
  const orderId = order.id;
  try {
    const data = await uddoktaPayPost(env, "/api/checkout-v2", {
      full_name: input.name,
      email: input.email,
      // পরিমাণ সার্ভার ঠিক করে — ক্লায়েন্টের পাঠানো দাম কখনো নয়।
      amount: String(BUNDLE_PRICE_BDT),
      metadata: {
        order_id: orderId,
        purpose: input.purpose,
        phone: input.phone,
        ...(input.recipientName ? { recipient_name: input.recipientName } : {}),
        ...(input.recipientEmail ? { recipient_email: input.recipientEmail } : {}),
        ...(input.trackingCode ? { tracking_code: input.trackingCode } : {}),
      },
      // সফল হলে invoice_id query-তে আসবে; thank-you পেজ তা Worker-এর
      // /verify-এ পাঠাবে, ডেলিভারি যাচাইয়ের পরেই (docs দেখুন)।
      redirect_url: `${site}/thank-you/`,
      return_type: "GET",
      cancel_url: `${site}/${input.purpose === "gift" ? "gift" : "checkout"}/`,
      webhook_url: `${new URL(req.url).origin}/payments/uddoktapay/webhook`,
    });
    const paymentUrl =
      typeof data.payment_url === "string" ? data.payment_url : "";
    if (data.status !== true || !paymentUrl.startsWith("https://")) {
      console.error("[uddoktapay] create did not return a payment_url");
      await markOrderFailed(env, orderId, "payment_create_failed");
      return Response.json({ ok: false, error: "payment_create_failed" }, { status: 502, headers: cors });
    }
    return Response.json({ ok: true, paymentUrl, orderId }, { headers: cors });
  } catch (err) {
    console.error("[uddoktapay] create failed:", err);
    return Response.json({ ok: false, error: "payment_create_failed" }, { status: 502, headers: cors });
  }
}

async function handlePaymentVerify(
  req: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  if (!uddoktaPayConfigured(env)) {
    return Response.json(
      { ok: false, error: "payment_not_configured" },
      { status: 503, headers: cors }
    );
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400, headers: cors });
  }
  const invoiceId = (body as Record<string, unknown>)?.invoice_id;
  if (typeof invoiceId !== "string" || invoiceId.length === 0 || invoiceId.length > 255) {
    return Response.json({ ok: false, error: "invoice_id is required" }, { status: 400, headers: cors });
  }
  try {
    const result = await verifyUddoktaPayPayment(env, invoiceId);
    if (!result.verified) {
      if (result.status === "ERROR" && result.orderId) {
        await markOrderFailed(env, result.orderId, "verify_error");
      }
      return Response.json(
        { ok: true, verified: false, status: result.status },
        { headers: cors }
      );
    }
    const paid = await markOrderPaid(env, result.orderId, {
      provider: "uddoktapay",
      invoiceId,
      transactionId: result.transactionId,
      paymentMethod: result.paymentMethod,
    });
    if (!paid.ok) {
      return Response.json({ ok: false, error: paid.error }, { status: 409, headers: cors });
    }
    return Response.json(
      {
        ok: true,
        verified: true,
        orderId: result.orderId,
        alreadyPaid: paid.alreadyPaid,
        delivery: paid.alreadyPaid ? "already_sent" : "link_issued",
      },
      { headers: cors }
    );
  } catch (err) {
    console.error("[uddoktapay] verify failed:", err);
    return Response.json({ ok: false, error: "payment_verify_failed" }, { status: 502, headers: cors });
  }
}

async function handlePaymentWebhook(
  req: Request,
  env: Env,
  cors: Record<string, string>
): Promise<Response> {
  // Webhook-এর শরীর বিশ্বাস করা হয় না: শুধু invoice_id নিয়ে সার্ভার
  // থেকে আবার যাচাই। চাবি না থাকলে কিছুই করা হয় না।
  if (!uddoktaPayConfigured(env)) {
    return Response.json({ ok: false, error: "payment_not_configured" }, { status: 503, headers: cors });
  }
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const invoiceId =
    typeof body.invoice_id === "string" ? body.invoice_id : "";
  if (!invoiceId) {
    return Response.json({ ok: false, error: "invoice_id is required" }, { status: 400, headers: cors });
  }
  try {
    const result = await verifyUddoktaPayPayment(env, invoiceId);
    if (!result.verified) {
      if (result.status === "ERROR" && result.orderId) {
        await markOrderFailed(env, result.orderId, "webhook_verify_error");
      }
      return Response.json(
        { ok: true, verified: false, status: result.status },
        { headers: cors }
      );
    }
    const paid = await markOrderPaid(env, result.orderId, {
      provider: "uddoktapay",
      invoiceId,
      transactionId: result.transactionId,
      paymentMethod: result.paymentMethod,
    });
    if (!paid.ok) {
      return Response.json({ ok: false, error: paid.error }, { status: 409, headers: cors });
    }
    return Response.json(
      {
        ok: true,
        verified: true,
        orderId: result.orderId,
        alreadyPaid: paid.alreadyPaid,
        delivery: paid.alreadyPaid ? "already_sent" : "link_issued",
      },
      { headers: cors }
    );
  } catch (err) {
    console.error("[uddoktapay] webhook verify failed:", err);
    return Response.json({ ok: false, error: "payment_verify_failed" }, { status: 502, headers: cors });
  }
}

const handler = {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const origin = req.headers.get("origin");
    const allowed = env.ALLOWED_ORIGINS ?? [];
    const cors = corsHeaders(origin, allowed);

    if (req.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === "/health" && req.method === "GET") {
      return new Response("ok", { headers: cors });
    }

    if (req.method === "POST" && url.pathname === "/payments/uddoktapay/create") {
      return handlePaymentCreate(req, env, cors);
    }
    if (req.method === "POST" && url.pathname === "/payments/uddoktapay/verify") {
      return handlePaymentVerify(req, env, cors);
    }
    if (req.method === "POST" && url.pathname === "/payments/uddoktapay/webhook") {
      return handlePaymentWebhook(req, env, cors);
    }
    // আসল গেটওয়ের জায়গা — হিসাব/চাবি এলে যাচাই বসবে, ততদিন 503।
    if (req.method === "POST" && url.pathname === "/payments/aamarpay/webhook") {
      return handleGatewayPlaceholder("aamarpay", cors);
    }
    if (req.method === "POST" && url.pathname === "/payments/bkash/webhook") {
      return handleGatewayPlaceholder("bkash", cors);
    }
    // অর্ডার ব্যাকএন্ড
    if (req.method === "POST" && url.pathname === "/api/orders/create") {
      return handleOrderCreate(req, env, cors, BUNDLE_PRICE_BDT);
    }
    if (req.method === "POST" && url.pathname === "/api/orders/status") {
      return handleOrderStatus(req, env, cors);
    }
    if (req.method === "POST" && url.pathname === "/api/orders/renew-link") {
      return handleRenewLink(req, env, cors);
    }
    if (req.method === "GET" && url.pathname.startsWith("/download/")) {
      return handleDownload(url.pathname.slice("/download/".length), env);
    }
    if (req.method === "GET" && url.pathname === "/admin") {
      return adminPageHtml();
    }
    if (req.method === "GET" && url.pathname === "/admin/orders") {
      return handleAdminOrders(req, env, cors);
    }
    const refundMatch = url.pathname.match(/^\/admin\/orders\/([^/]+)\/refund$/);
    if (req.method === "POST" && refundMatch) {
      return handleAdminRefund(req, env, cors, decodeURIComponent(refundMatch[1]));
    }

    if (url.pathname !== "/orders" || req.method !== "POST") {
      return Response.json({ ok: false, error: "Not Found" }, { status: 404, headers: cors });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return Response.json(
        { ok: false, error: "Invalid JSON body" },
        { status: 400, headers: cors }
      );
    }

    const result = validateOrder(body);
    if (typeof result === "string") {
      return Response.json(
        { ok: false, error: result },
        { status: 400, headers: cors }
      );
    }

    const id = `ord_${crypto.randomUUID()}`;

    try {
      await sendViaResend(env, result, id);
    } catch (err) {
      // 🛡️ Sentinel: Do not leak error details (like API keys/messages) to client
      console.error("[sendViaResend Error]:", err);
      return Response.json(
        {
          ok: false,
          error: "email_send_failed",
          detail: "Internal error while processing email.",
          id, // client still knows the id in case operator queries logs
        },
        { status: 502, headers: cors }
      );
    }

    return Response.json({ ok: true, id }, { headers: cors });
  },
};

export default handler;
