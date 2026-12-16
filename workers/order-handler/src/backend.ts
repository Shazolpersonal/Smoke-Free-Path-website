/**
 * ধোঁয়া-মুক্ত পথ :: অর্ডার ব্যাকএন্ড (১৫ ডিসেম্বর ২০২৬)
 *
 * অবস্থা: ভবিষ্যতের জন্য রাখা (সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬:
 * আপাতত অর্ডার হোয়াটসঅ্যাপে)। কোড তৈরি ও mock যাচাই করা, লাইভ নয় —
 * আসল হিসাব/চাবি বসানো হয়নি। চালুর ধাপ: docs/order-backend-setup.md
 *
 * নীতি অটুট:
 * - সার্ভার-যাচাই ছাড়া ডেলিভারি নয় (যাচাই index.ts-এ, গেটওয়ের কাছে)।
 * - এক অর্ডারে দুবার টাকা মেলানো বা দুবার লিংক পাঠানো নয় (idempotent)।
 * - ডাউনলোড লিংকের আসল চিহ্ন (token) সংরক্ষণে থাকে না, থাকে তার hash;
 *   মেয়াদ সর্বোচ্চ ৭ দিন; ফেরতে লিংক সঙ্গে সঙ্গে বন্ধ।
 * - গ্রাহকের তথ্য শুধু অর্ডার/ডেলিভারির জন্য; সজলের তালিকা ADMIN_TOKEN
 *   ছাড়া খুলবে না, টোকেন বসানো না থাকলে তালিকাই বন্ধ (503)।
 *
 * সংরক্ষণ: Cloudflare KV binding `ORDERS_KV` (চালুর সময় বাঁধতে হবে)।
 * KV না থাকলে অর্ডার তৈরি 503 দেবে — টাকা নিয়ে অর্ডার হারানোর ঝুঁকি নয়।
 * শুধু পরীক্ষায় `ALLOW_MEMORY_STORE=true` দিলে মেমরিতে থাকে (লাইভে নয়)।
 */

export interface KvLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
  list(options: { prefix: string; limit?: number }): Promise<{
    keys: { name: string }[];
  }>;
}

export interface R2Like {
  get(key: string): Promise<{
    body: ReadableStream;
    httpMetadata?: { contentType?: string };
  } | null>;
}

export interface BackendEnv {
  ORDERS_KV?: KvLike;
  PACKAGE_BUCKET?: R2Like;
  /** R2-তে প্যাকেজ জিপের নাম, যেমন "dhoya-mukto-poth-bundle.zip" (var)। */
  PACKAGE_KEY?: string;
  /** সজলের তালিকার গোপন চাবি (secret)। না থাকলে তালিকা বন্ধ। */
  ADMIN_TOKEN?: string;
  /** শুধু পরীক্ষা: "true" হলে মেমরি-সংরক্ষণ। লাইভে কখনো নয়। */
  ALLOW_MEMORY_STORE?: string;
  /** শুধু পরীক্ষা: "true" হলে ডাউনলোডে নমুনা লেখা ফেরত। লাইভে নয়। */
  MOCK_DELIVERY?: string;
  RESEND_API_KEY?: string;
  FROM_EMAIL?: string;
  SITE_URL?: string;
  /** ডাউনলোড লিংকের গোড়া — Worker-এর নিজের ঠিকানা (var)। */
  DOWNLOAD_BASE_URL?: string;
}

export type OrderStatus = "pending" | "paid" | "failed" | "refunded";

export interface OrderRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  phone: string;
  email?: string;
  purpose: "self" | "gift";
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
  trackingCode?: string;
  package: string;
  amount: number;
  currency: "BDT";
  status: OrderStatus;
  paymentProvider?: "uddoktapay" | "aamarpay" | "bkash" | "manual";
  invoiceId?: string;
  transactionId?: string;
  paymentMethod?: string;
  paidAt?: string;
  refundedAt?: string;
  delivery: {
    linkTokenHash?: string;
    linkExpiresAt?: string;
    linkIssuedAt?: string;
    linkSentAt?: string;
    emailSentAt?: string;
    /** WhatsApp অটোমেট এখনো নয় — জায়গা চিহ্নিত, হাতে পাঠালে এখানে সময় বসবে। */
    whatsappSentAt?: string;
  };
  history: { at: string; event: string }[];
}

export const PACKAGE_ID = "dhoya-mukto-poth-bundle";
export const LINK_TTL_MS = 7 * 24 * 60 * 60 * 1000; // সর্বোচ্চ ৭ দিন

// --- সংরক্ষণ ---------------------------------------------------------------

const memoryStore = new Map<string, string>();

function kv(env: BackendEnv): KvLike | null {
  if (env.ORDERS_KV) return env.ORDERS_KV;
  if (env.ALLOW_MEMORY_STORE === "true") {
    return {
      async get(k) {
        return memoryStore.get(k) ?? null;
      },
      async put(k, v) {
        memoryStore.set(k, v);
      },
      async delete(k) {
        memoryStore.delete(k);
      },
      async list({ prefix, limit }) {
        const keys = [...memoryStore.keys()]
          .filter((k) => k.startsWith(prefix))
          .slice(0, limit ?? 1000)
          .map((name) => ({ name }));
        return { keys };
      },
    };
  }
  return null;
}

export function storageConfigured(env: BackendEnv): boolean {
  return kv(env) !== null;
}

async function saveOrder(env: BackendEnv, order: OrderRecord): Promise<void> {
  const store = kv(env);
  if (!store) throw new Error("storage_not_configured");
  order.updatedAt = new Date().toISOString();
  await store.put(`order:${order.id}`, JSON.stringify(order));
}

export async function getOrder(
  env: BackendEnv,
  id: string
): Promise<OrderRecord | null> {
  const store = kv(env);
  if (!store) return null;
  const raw = await store.get(`order:${id}`);
  return raw ? (JSON.parse(raw) as OrderRecord) : null;
}

function log(order: OrderRecord, event: string): void {
  order.history.push({ at: new Date().toISOString(), event });
}

// --- লিংক চিহ্ন --------------------------------------------------------------

function randomToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text)
  );
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** নতুন মেয়াদি লিংক; আগের লিংক থাকলে তা বাতিল হয়ে যায়। */
export async function issueDownloadLink(
  env: BackendEnv,
  order: OrderRecord
): Promise<{ url: string; expiresAt: string }> {
  const store = kv(env);
  if (!store) throw new Error("storage_not_configured");
  if (order.delivery.linkTokenHash) {
    await store.delete(`token:${order.delivery.linkTokenHash}`);
  }
  const token = randomToken();
  const hash = await sha256Hex(token);
  const expiresAt = new Date(Date.now() + LINK_TTL_MS).toISOString();
  order.delivery.linkTokenHash = hash;
  order.delivery.linkExpiresAt = expiresAt;
  order.delivery.linkIssuedAt = new Date().toISOString();
  await store.put(`token:${hash}`, order.id);
  await saveOrder(env, order);
  const site = (
    env.DOWNLOAD_BASE_URL ??
    env.SITE_URL ??
    "https://smoke-free-path.pages.dev"
  ).replace(/\/$/, "");
  // লিংক Worker-এর /download পথে আসে — DOWNLOAD_BASE_URL-এ Worker-এর
  // নিজের ঠিকানা বসাতে হবে (docs/order-backend-setup.md)।
  return { url: `${site}/download/${token}`, expiresAt };
}

export async function revokeDownloadLink(
  env: BackendEnv,
  order: OrderRecord
): Promise<void> {
  const store = kv(env);
  if (store && order.delivery.linkTokenHash) {
    await store.delete(`token:${order.delivery.linkTokenHash}`);
  }
  order.delivery.linkTokenHash = undefined;
  order.delivery.linkExpiresAt = undefined;
}

// --- ইমেইল ------------------------------------------------------------------

async function sendDeliveryEmail(
  env: BackendEnv,
  order: OrderRecord,
  linkUrl: string,
  expiresAt: string
): Promise<boolean> {
  const to = [order.email, order.recipientEmail].filter(
    (e): e is string => Boolean(e)
  );
  if (!env.RESEND_API_KEY || !env.FROM_EMAIL || to.length === 0) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.FROM_EMAIL,
      to,
      subject: "ধোঁয়া-মুক্ত পথ — আপনার ডাউনলোড লিংক",
      html: `<p>আসসালামু আলাইকুম ${escapeHtml(order.name)},</p>
<p>টাকা পাওয়া গেছে, আলহামদুলিল্লাহ। আপনার প্যাকেজ (বই + ৩৫টি অডিও + PDF + ৩টি অ্যাপ) এখান থেকে ডাউনলোড করুন:</p>
<p><a href="${linkUrl}">${linkUrl}</a></p>
<p>লিংকটি ${new Date(expiresAt).toLocaleString("bn-BD")} পর্যন্ত চলবে। মেয়াদ শেষ হলে ওয়েবসাইটে অর্ডার নম্বর ও মোবাইল নম্বর দিয়ে নতুন লিংক নিতে পারবেন। অর্ডার নম্বর: <code>${order.id}</code></p>
<p>আজ প্রস্তুতির দিন, পরের সকালই দিন ১ — ইনশাআল্লাহ।</p>`,
    }),
  });
  return res.ok;
}

function escapeHtml(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ] as string
  );
}

// --- মূল কাজ -----------------------------------------------------------------

export interface CreateOrderInput {
  name: string;
  phone: string;
  email?: string;
  purpose: "self" | "gift";
  recipientName?: string;
  recipientEmail?: string;
  message?: string;
  trackingCode?: string;
}

export function validateCreateOrder(
  o: unknown,
  emailRequired: boolean
): CreateOrderInput | string {
  if (!o || typeof o !== "object") return "Body must be a JSON object";
  const d = o as Record<string, unknown>;
  for (const k of ["name", "phone"] as const) {
    if (typeof d[k] !== "string" || (d[k] as string).trim().length < 2) {
      return `Field '${k}' is required`;
    }
    if ((d[k] as string).length > 255) return `Field '${k}' is too long`;
  }
  if (!/^01[3-9]\d{8}$/.test(d.phone as string)) {
    return "phone must be a valid BD mobile (01[3-9]XXXXXXXX)";
  }
  if (emailRequired && !d.email) return "Field 'email' is required";
  if (
    d.email !== undefined &&
    d.email !== "" &&
    (typeof d.email !== "string" ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email))
  ) {
    return "email is not valid";
  }
  if (d.purpose !== "self" && d.purpose !== "gift") {
    return "purpose must be 'self' or 'gift'";
  }
  for (const k of [
    "recipientName",
    "recipientEmail",
    "message",
    "trackingCode",
  ] as const) {
    if (
      d[k] !== undefined &&
      (typeof d[k] !== "string" || (d[k] as string).length > 2000)
    ) {
      return `Field '${k}' must be a short string if provided`;
    }
  }
  return {
    name: (d.name as string).trim(),
    phone: d.phone as string,
    email: (d.email as string) || undefined,
    purpose: d.purpose,
    recipientName: d.recipientName as string | undefined,
    recipientEmail: d.recipientEmail as string | undefined,
    message: d.message as string | undefined,
    trackingCode: d.trackingCode as string | undefined,
  };
}

export async function createOrder(
  env: BackendEnv,
  input: CreateOrderInput,
  amountBdt: number
): Promise<OrderRecord> {
  const now = new Date().toISOString();
  const order: OrderRecord = {
    id: `ord_${crypto.randomUUID()}`,
    createdAt: now,
    updatedAt: now,
    ...input,
    package: PACKAGE_ID,
    amount: amountBdt,
    currency: "BDT",
    status: "pending",
    delivery: {},
    history: [{ at: now, event: "order_created" }],
  };
  await saveOrder(env, order);
  return order;
}

/**
 * টাকা মিলেছে বলে চিহ্নিত করা — শুধু সার্ভার-যাচাই পাসের পর ডাকতে হবে।
 * আগে থেকেই paid হলে দ্বিতীয়বার লিংক/ইমেইল যাবে না (idempotent)।
 */
export async function markOrderPaid(
  env: BackendEnv,
  orderId: string,
  payment: {
    provider: OrderRecord["paymentProvider"];
    invoiceId?: string;
    transactionId?: string;
    paymentMethod?: string;
  }
): Promise<
  | { ok: true; alreadyPaid: boolean; order: OrderRecord; linkUrl?: string }
  | { ok: false; error: string }
> {
  const order = await getOrder(env, orderId);
  if (!order) return { ok: false, error: "order_not_found" };
  if (order.status === "paid") {
    return { ok: true, alreadyPaid: true, order };
  }
  if (order.status === "refunded") {
    return { ok: false, error: "order_refunded" };
  }
  order.status = "paid";
  order.paidAt = new Date().toISOString();
  order.paymentProvider = payment.provider;
  order.invoiceId = payment.invoiceId ?? order.invoiceId;
  order.transactionId = payment.transactionId;
  order.paymentMethod = payment.paymentMethod;
  log(order, "payment_verified");
  await saveOrder(env, order);

  const link = await issueDownloadLink(env, order);
  const emailed = await sendDeliveryEmail(env, order, link.url, link.expiresAt);
  order.delivery.linkSentAt = new Date().toISOString();
  if (emailed) order.delivery.emailSentAt = order.delivery.linkSentAt;
  log(order, emailed ? "link_emailed" : "link_issued_email_pending");
  // WhatsApp: অটোমেট পাঠানোর অনুমোদিত ব্যবস্থা চালু হলে এখানে বসবে;
  // ততদিন সজল হাতে পাঠাবেন, তালিকায় whatsappSentAt দেখা যাবে না।
  await saveOrder(env, order);
  return { ok: true, alreadyPaid: false, order, linkUrl: link.url };
}

export async function markOrderFailed(
  env: BackendEnv,
  orderId: string,
  reason: string
): Promise<void> {
  const order = await getOrder(env, orderId);
  if (!order || order.status === "paid" || order.status === "refunded") return;
  order.status = "failed";
  log(order, `payment_failed:${reason}`);
  await saveOrder(env, order);
}

export async function refundOrder(
  env: BackendEnv,
  orderId: string
): Promise<{ ok: boolean; error?: string; order?: OrderRecord }> {
  const order = await getOrder(env, orderId);
  if (!order) return { ok: false, error: "order_not_found" };
  if (order.status === "refunded") return { ok: true, order };
  await revokeDownloadLink(env, order);
  order.status = "refunded";
  order.refundedAt = new Date().toISOString();
  log(order, "refunded_link_revoked");
  await saveOrder(env, order);
  return { ok: true, order };
}

// --- HTTP হ্যান্ডলার ----------------------------------------------------------

type Cors = Record<string, string>;

function json(data: unknown, status: number, cors: Cors): Response {
  return Response.json(data, { status, headers: cors });
}

export async function handleOrderCreate(
  req: Request,
  env: BackendEnv,
  cors: Cors,
  amountBdt: number
): Promise<Response> {
  if (!storageConfigured(env)) {
    return json({ ok: false, error: "storage_not_configured" }, 503, cors);
  }
  const body = await req.json().catch(() => null);
  const input = validateCreateOrder(body, false);
  if (typeof input === "string") return json({ ok: false, error: input }, 400, cors);
  const order = await createOrder(env, input, amountBdt);
  return json(
    {
      ok: true,
      orderId: order.id,
      status: order.status,
      amount: order.amount,
      message:
        "অর্ডার তৈরি হয়েছে। টাকা দেওয়ার পর এই অর্ডার নম্বর ও মোবাইল নম্বর দিয়ে অবস্থা দেখতে পারবেন।",
    },
    201,
    cors
  );
}

/** গ্রাহক নিজে অবস্থা দেখবেন: অর্ডার নম্বর + নিজের মোবাইল নম্বর। */
export async function handleOrderStatus(
  req: Request,
  env: BackendEnv,
  cors: Cors
): Promise<Response> {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const orderId = body.orderId;
  const phone = body.phone;
  if (typeof orderId !== "string" || typeof phone !== "string") {
    return json({ ok: false, error: "orderId ও phone লাগবে" }, 400, cors);
  }
  const order = await getOrder(env, orderId);
  // নম্বর না মিললে অর্ডার আছে কিনা তাও বলা হবে না।
  if (!order || order.phone !== phone) {
    return json(
      {
        ok: false,
        error: "order_not_found",
        message:
          "অর্ডার পাওয়া যায়নি। অর্ডার নম্বর ও মোবাইল নম্বর মিলিয়ে আবার দেখুন; তবু না হলে WhatsApp-এ লিখুন।",
      },
      404,
      cors
    );
  }
  const base = {
    ok: true,
    orderId: order.id,
    status: order.status,
    amount: order.amount,
    createdAt: order.createdAt,
  };
  if (order.status === "paid") {
    const expired =
      !order.delivery.linkExpiresAt ||
      Date.parse(order.delivery.linkExpiresAt) < Date.now();
    return json(
      {
        ...base,
        message: expired
          ? "টাকা মিলেছে। ডাউনলোড লিংকের মেয়াদ শেষ — নতুন লিংক নিন।"
          : "টাকা মিলেছে। ডাউনলোড লিংক আপনার ইমেইলে পাঠানো হয়েছে; মেয়াদ শেষ হলে এখান থেকে নতুন লিংক নিতে পারবেন।",
        linkExpiresAt: order.delivery.linkExpiresAt,
        canRenewLink: true,
      },
      200,
      cors
    );
  }
  if (order.status === "refunded") {
    return json(
      { ...base, message: "এই অর্ডারের টাকা ফেরত দেওয়া হয়েছে, ডাউনলোড লিংক বন্ধ।" },
      200,
      cors
    );
  }
  if (order.status === "failed") {
    return json(
      {
        ...base,
        message:
          "টাকা মেলেনি। টাকা কেটে গিয়ে থাকলে WhatsApp-এ অর্ডার নম্বর পাঠান — যাচাই করে লিংক দেওয়া হবে, না হলে টাকা ফেরতের ব্যবস্থা হবে।",
      },
      200,
      cors
    );
  }
  return json(
    {
      ...base,
      message:
        "অর্ডার অপেক্ষমাণ — টাকা এখনো মেলেনি। টাকা দিয়ে থাকলে কিছুক্ষণ অপেক্ষা করে আবার দেখুন; তবু না মিললে WhatsApp-এ অর্ডার নম্বর পাঠান।",
    },
    200,
    cors
  );
}

/** মেয়াদ শেষে নতুন লিংক: শুধু paid অর্ডারে, নম্বর মিললে। */
export async function handleRenewLink(
  req: Request,
  env: BackendEnv,
  cors: Cors
): Promise<Response> {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const orderId = body.orderId;
  const phone = body.phone;
  if (typeof orderId !== "string" || typeof phone !== "string") {
    return json({ ok: false, error: "orderId ও phone লাগবে" }, 400, cors);
  }
  const order = await getOrder(env, orderId);
  if (!order || order.phone !== phone) {
    return json({ ok: false, error: "order_not_found" }, 404, cors);
  }
  if (order.status !== "paid") {
    return json(
      { ok: false, error: "not_paid", message: "টাকা মেলেনি বলে লিংক দেওয়া যাচ্ছে না।" },
      403,
      cors
    );
  }
  const link = await issueDownloadLink(env, order);
  const emailed = await sendDeliveryEmail(env, order, link.url, link.expiresAt);
  if (emailed) {
    order.delivery.emailSentAt = new Date().toISOString();
    await saveOrder(env, order);
  }
  return json(
    { ok: true, downloadUrl: link.url, expiresAt: link.expiresAt, emailed },
    200,
    cors
  );
}

/** মেয়াদি লিংকে ডাউনলোড: R2 থেকে জিপ; ফেরত/মেয়াদ শেষে বন্ধ। */
export async function handleDownload(
  token: string,
  env: BackendEnv
): Promise<Response> {
  const store = kv(env);
  if (!store) return new Response("storage_not_configured", { status: 503 });
  const hash = await sha256Hex(token);
  const orderId = await store.get(`token:${hash}`);
  if (!orderId) {
    return new Response("লিংকটি চলছে না। নতুন লিংক নিন।", { status: 404 });
  }
  const order = await getOrder(env, orderId);
  if (
    !order ||
    order.status !== "paid" ||
    order.delivery.linkTokenHash !== hash ||
    !order.delivery.linkExpiresAt ||
    Date.parse(order.delivery.linkExpiresAt) < Date.now()
  ) {
    return new Response("লিংকের মেয়াদ শেষ বা বন্ধ। নতুন লিংক নিন।", {
      status: 410,
    });
  }
  if (env.MOCK_DELIVERY === "true" && env.ALLOW_MEMORY_STORE === "true") {
    return new Response("MOCK PACKAGE — পরীক্ষার ফাইল, আসল প্যাকেজ নয়।", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  if (!env.PACKAGE_BUCKET || !env.PACKAGE_KEY) {
    return new Response("delivery_file_not_configured", { status: 503 });
  }
  const object = await env.PACKAGE_BUCKET.get(env.PACKAGE_KEY);
  if (!object) return new Response("delivery_file_missing", { status: 503 });
  return new Response(object.body, {
    headers: {
      "content-type": object.httpMetadata?.contentType ?? "application/zip",
      "content-disposition": `attachment; filename="${env.PACKAGE_KEY}"`,
      "cache-control": "no-store",
    },
  });
}

// --- সজলের তালিকা -------------------------------------------------------------

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function adminAuthorized(req: Request, env: BackendEnv): boolean {
  if (!env.ADMIN_TOKEN) return false;
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return token.length > 0 && timingSafeEqual(token, env.ADMIN_TOKEN);
}

export async function handleAdminOrders(
  req: Request,
  env: BackendEnv,
  cors: Cors
): Promise<Response> {
  if (!env.ADMIN_TOKEN) {
    return json({ ok: false, error: "admin_not_configured" }, 503, cors);
  }
  if (!adminAuthorized(req, env)) {
    return json({ ok: false, error: "unauthorized" }, 401, cors);
  }
  const store = kv(env);
  if (!store) return json({ ok: false, error: "storage_not_configured" }, 503, cors);
  const { keys } = await store.list({ prefix: "order:", limit: 1000 });
  const orders: OrderRecord[] = [];
  for (const k of keys) {
    const raw = await store.get(k.name);
    if (raw) orders.push(JSON.parse(raw) as OrderRecord);
  }
  orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return json(
    {
      ok: true,
      count: orders.length,
      orders: orders.map((o) => ({
        date: o.createdAt,
        orderId: o.id,
        name: o.name,
        phone: o.phone,
        email: o.email ?? "",
        purpose: o.purpose,
        amount: o.amount,
        status: o.status,
        paymentProvider: o.paymentProvider ?? "",
        transactionId: o.transactionId ?? "",
        linkSent: Boolean(o.delivery.linkSentAt),
        emailSent: Boolean(o.delivery.emailSentAt),
        whatsappSent: Boolean(o.delivery.whatsappSentAt),
        linkExpiresAt: o.delivery.linkExpiresAt ?? "",
      })),
    },
    200,
    cors
  );
}

export async function handleAdminRefund(
  req: Request,
  env: BackendEnv,
  cors: Cors,
  orderId: string
): Promise<Response> {
  if (!env.ADMIN_TOKEN) {
    return json({ ok: false, error: "admin_not_configured" }, 503, cors);
  }
  if (!adminAuthorized(req, env)) {
    return json({ ok: false, error: "unauthorized" }, 401, cors);
  }
  const result = await refundOrder(env, orderId);
  if (!result.ok) return json({ ok: false, error: result.error }, 404, cors);
  return json(
    {
      ok: true,
      orderId,
      status: "refunded",
      message: "ফেরত চিহ্নিত ও ডাউনলোড লিংক বন্ধ। টাকা ফেরত পাঠানো গেটওয়ে/হাতে করতে হবে।",
    },
    200,
    cors
  );
}

/** সজলের সহজ তালিকা পেজ: চাবি শুধু এই পেজের মেমরিতে, সংরক্ষণ নয়। */
export function adminPageHtml(): Response {
  const html = `<!doctype html>
<html lang="bn"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>অর্ডার তালিকা — ধোঁয়া-মুক্ত পথ</title>
<style>body{font-family:system-ui,sans-serif;margin:16px;color:#1a1a1a}
table{border-collapse:collapse;width:100%;font-size:14px}
td,th{border:1px solid #ccc;padding:6px;text-align:left}
input,button{font-size:16px;padding:8px}</style></head>
<body><h1>অর্ডার তালিকা</h1>
<p>শুধু সজলের জন্য। গোপন চাবি বসান — চাবি এই পেজে সংরক্ষিত হয় না।</p>
<input id="t" type="password" placeholder="গোপন চাবি" autocomplete="off">
<button id="b">তালিকা দেখুন</button><p id="m"></p><div id="out"></div>
<script>
document.getElementById('b').onclick=async()=>{
 const m=document.getElementById('m');m.textContent='আনছি…';
 const r=await fetch('/admin/orders',{headers:{authorization:'Bearer '+document.getElementById('t').value}});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){m.textContent='হয়নি: '+(j.error||r.status);return;}
 m.textContent='মোট '+j.count+'টি অর্ডার';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let h='<table><tr><th>তারিখ</th><th>নাম</th><th>ফোন</th><th>টাকা</th><th>অবস্থা</th><th>লিংক পাঠানো</th></tr>';
 for(const o of j.orders){h+='<tr><td>'+esc(o.date.slice(0,10))+'</td><td>'+esc(o.name)+'</td><td>'+esc(o.phone)+'</td><td>'+esc(o.amount)+'</td><td>'+esc(o.status)+'</td><td>'+(o.linkSent?'হ্যাঁ':'না')+'</td></tr>';}
 document.getElementById('out').innerHTML=h+'</table>';};
</script></body></html>`;
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

/**
 * আসল গেটওয়ের জায়গা (aamarPay/বিকাশ): হিসাব ও চাবি এলে এখানে
 * signature যাচাই + সার্ভার থেকে অবস্থা যাচাই বসবে, তারপর
 * markOrderPaid()। ততদিন 503 — ভুয়া খবরে ডেলিভারি নয়।
 */
export function handleGatewayPlaceholder(
  provider: "aamarpay" | "bkash",
  cors: Cors
): Response {
  return json(
    {
      ok: false,
      error: "gateway_not_configured",
      provider,
      message: "এই গেটওয়ে এখনো চালু হয়নি।",
    },
    503,
    cors
  );
}
