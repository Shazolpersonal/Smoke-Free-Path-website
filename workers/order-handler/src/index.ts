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
 *
 * Vars (wrangler.toml):
 *   ALLOWED_ORIGINS  — array of origins permitted by CORS
 *   FROM_EMAIL       — RFC 5322 From header
 */

interface Env {
  RESEND_API_KEY: string;
  ORDER_EMAIL: string;
  ALLOWED_ORIGINS: string[];
  FROM_EMAIL: string;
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
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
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
  <p style="color:#666;margin-top:24px">Verify the bKash/Nagad transaction and reply within 6 hours with the Google Drive bundle link (3 APKs + Offline Book HTML PWA + 163 MB Audiobook + Printable PDF).</p>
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
