/**
 * অর্ডার ব্যাকএন্ডের পরীক্ষা (mock) — আসল টাকা/চাবি/হিসাব নয়।
 * চালানো: docs/order-backend-setup.md-এর "পরীক্ষা" অংশ দেখুন।
 * আগে TypeScript কম্পাইল করে dist-test/ বানাতে হয়।
 */
import handler from "../dist-test/index.js";

let pass = 0;
let fail = 0;
function check(name, cond, extra = "") {
  if (cond) {
    pass++;
    console.log(`✓ ${name}`);
  } else {
    fail++;
    console.log(`✗ ${name} ${extra}`);
  }
}

// --- ভুয়া বাইরের সেবা: UddoktaPay + Resend ---
let verifyResponse = { status: "PENDING", amount: "369.00", metadata: {} };
let emailCount = 0;
let lastEmailHtml = "";
globalThis.fetch = async (url, init) => {
  const u = String(url);
  if (u.endsWith("/api/checkout-v2")) {
    const body = JSON.parse(init.body);
    verifyResponse.metadata = body.metadata;
    return Response.json({
      status: true,
      message: "Payment Url",
      payment_url: "https://pay.example.test/payment/test123",
    });
  }
  if (u.endsWith("/api/verify-payment")) {
    return Response.json(verifyResponse);
  }
  if (u === "https://api.resend.com/emails") {
    emailCount++;
    lastEmailHtml = JSON.parse(init.body).html;
    return Response.json({ id: "mock-email" });
  }
  throw new Error(`অপ্রত্যাশিত fetch: ${u}`);
};

const env = {
  ALLOWED_ORIGINS: ["https://site.example.test"],
  FROM_EMAIL: "Test <test@example.test>",
  ORDER_EMAIL: "owner@example.test",
  RESEND_API_KEY: "test-only-not-real",
  UDDOKTAPAY_API_KEY: "test-only-not-real",
  UDDOKTAPAY_BASE_URL: "https://pay.example.test",
  SITE_URL: "https://site.example.test",
  DOWNLOAD_BASE_URL: "https://worker.example.test",
  ADMIN_TOKEN: "test-only-admin-token",
  ALLOW_MEMORY_STORE: "true",
  MOCK_DELIVERY: "true",
};

async function call(method, path, body, headers = {}) {
  const res = await handler.fetch(
    new Request(`https://worker.example.test${path}`, {
      method,
      headers: { "content-type": "application/json", ...headers },
      body: body ? JSON.stringify(body) : undefined,
    }),
    env
  );
  const text = await res.text();
  let json = {};
  try {
    json = JSON.parse(text);
  } catch {}
  return { status: res.status, json, text };
}

// ১. পেমেন্ট তৈরি -> অর্ডার অপেক্ষমাণ
const created = await call("POST", "/payments/uddoktapay/create", {
  name: "পরীক্ষা গ্রাহক",
  email: "customer@example.test",
  phone: "01712345678",
  purpose: "self",
});
check("পেমেন্ট তৈরি ও payment_url", created.status === 200 && Boolean(created.json.paymentUrl));
const orderId = created.json.orderId;
check("অর্ডার নম্বর আছে", typeof orderId === "string" && orderId.startsWith("ord_"));

let st = await call("POST", "/api/orders/status", { orderId, phone: "01712345678" });
check("অবস্থা: অপেক্ষমাণ", st.json.status === "pending", JSON.stringify(st.json));
st = await call("POST", "/api/orders/status", { orderId, phone: "01899999999" });
check("ভুল ফোনে অর্ডার দেখা যায় না", st.status === 404);

// ২. ভুয়া ওয়েবহুক, যাচাইয়ে PENDING -> টাকা মেলেনি, ইমেইল যায়নি
let wh = await call("POST", "/payments/uddoktapay/webhook", { invoice_id: "inv_test" });
check("PENDING যাচাইয়ে ডেলিভারি নয়", wh.json.verified === false && emailCount === 0);

// ৩. পরিমাণ না মিললে ডেলিভারি নয়
verifyResponse = { ...verifyResponse, status: "COMPLETED", amount: "100.00" };
wh = await call("POST", "/payments/uddoktapay/webhook", { invoice_id: "inv_test" });
check("ভুল পরিমাণে ডেলিভারি নয়", wh.json.verified === false && emailCount === 0);

// ৪. ঠিক যাচাই -> paid, লিংকসহ একবার ইমেইল
verifyResponse = {
  ...verifyResponse,
  status: "COMPLETED",
  amount: "369.00",
  payment_method: "bkash",
  transaction_id: "TESTTRX1",
};
wh = await call("POST", "/payments/uddoktapay/webhook", { invoice_id: "inv_test" });
check("যাচাই পাসে paid ও লিংক", wh.json.verified === true && wh.json.delivery === "link_issued");
check("ইমেইল একবার গেছে", emailCount === 1);
const linkMatch = lastEmailHtml.match(/https:\/\/worker\.example\.test\/download\/([A-Za-z0-9_-]+)/);
check("ইমেইলে ডাউনলোড লিংক আছে", Boolean(linkMatch));
const token1 = linkMatch[1];

// ৫. একই ওয়েবহুক আবার -> দ্বিতীয় লিংক/ইমেইল নয়
wh = await call("POST", "/payments/uddoktapay/webhook", { invoice_id: "inv_test" });
check("দ্বিতীয় ওয়েবহুকে alreadyPaid, ইমেইল বাড়েনি", wh.json.alreadyPaid === true && emailCount === 1);

// ৬. লিংকে ডাউনলোড (mock ফাইল)
let dl = await call("GET", `/download/${token1}`);
check("লিংকে ডাউনলোড হয় (mock)", dl.status === 200 && dl.text.includes("MOCK PACKAGE"));
dl = await call("GET", "/download/vul-token");
check("ভুল লিংকে ডাউনলোড নয়", dl.status === 404);

// ৭. মেয়াদ: ৮ দিন এগিয়ে নিলে লিংক বন্ধ, নতুন লিংক নেওয়া যায়
const realNow = Date.now;
Date.now = () => realNow() + 8 * 24 * 60 * 60 * 1000;
dl = await call("GET", `/download/${token1}`);
check("৭ দিন পর লিংকের মেয়াদ শেষ", dl.status === 410);
Date.now = realNow;
const renewed = await call("POST", "/api/orders/renew-link", {
  orderId,
  phone: "01712345678",
});
check("নতুন লিংক নেওয়া যায়", renewed.status === 200 && Boolean(renewed.json.downloadUrl));
const token2 = renewed.json.downloadUrl.split("/download/")[1];
check("নতুন লিংক আগেরটা থেকে আলাদা", token2 !== token1);
dl = await call("GET", `/download/${token1}`);
check("পুরোনো লিংক বাতিল", dl.status === 404 || dl.status === 410);
dl = await call("GET", `/download/${token2}`);
check("নতুন লিংকে ডাউনলোড হয়", dl.status === 200);
const ttlDays =
  (Date.parse(renewed.json.expiresAt) - realNow()) / (24 * 60 * 60 * 1000);
check("মেয়াদ প্রায় ৭ দিন", ttlDays > 6.9 && ttlDays <= 7.01, String(ttlDays));

// ৮. সজলের তালিকা: চাবি ছাড়া নয়, চাবিসহ দেখা যায়
let admin = await call("GET", "/admin/orders");
check("চাবি ছাড়া তালিকা বন্ধ", admin.status === 401);
admin = await call("GET", "/admin/orders", null, {
  authorization: "Bearer test-only-admin-token",
});
const row = admin.json.orders?.find((o) => o.orderId === orderId);
check(
  "তালিকায় অর্ডার: নাম/ফোন/টাকা/অবস্থা/লিংক",
  Boolean(row) &&
    row.name === "পরীক্ষা গ্রাহক" &&
    row.phone === "01712345678" &&
    row.amount === 369 &&
    row.status === "paid" &&
    row.linkSent === true
);

// ৯. ফেরত: লিংক বন্ধ, অবস্থা refunded
let refund = await call("POST", `/admin/orders/${orderId}/refund`);
check("চাবি ছাড়া ফেরত নয়", refund.status === 401);
refund = await call("POST", `/admin/orders/${orderId}/refund`, null, {
  authorization: "Bearer test-only-admin-token",
});
check("ফেরত চিহ্নিত হয়েছে", refund.json.status === "refunded");
dl = await call("GET", `/download/${token2}`);
check("ফেরতের পর লিংক বন্ধ", dl.status === 404 || dl.status === 410);
st = await call("POST", "/api/orders/status", { orderId, phone: "01712345678" });
check("গ্রাহক ফেরতের অবস্থা দেখতে পান", st.json.status === "refunded");

// ১০. ইমেইল ছাড়া অর্ডার তৈরি (সাধারণ অর্ডার), গেটওয়ের জায়গা 503
const plain = await call("POST", "/api/orders/create", {
  name: "ইমেইল ছাড়া",
  phone: "01912345678",
  purpose: "gift",
  recipientName: "প্রিয়জন",
});
check("ইমেইল ছাড়া অর্ডার তৈরি হয়", plain.status === 201 && plain.json.status === "pending");
const gw = await call("POST", "/payments/aamarpay/webhook", {});
check("aamarPay জায়গা প্রস্তুত, চালু নয় (503)", gw.status === 503);
const gw2 = await call("POST", "/payments/bkash/webhook", {});
check("বিকাশ জায়গা প্রস্তুত, চালু নয় (503)", gw2.status === 503);

// ১১. সংরক্ষণ/চাবি না থাকলে নিরাপদ বন্ধ
const bareEnv = { ...env, ALLOW_MEMORY_STORE: undefined, ADMIN_TOKEN: undefined };
const bare = await handler.fetch(
  new Request("https://worker.example.test/api/orders/create", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "x y", phone: "01712345678", purpose: "self" }),
  }),
  bareEnv
);
check("KV না থাকলে অর্ডার তৈরি বন্ধ (503)", bare.status === 503);
const bareAdmin = await handler.fetch(
  new Request("https://worker.example.test/admin/orders"),
  bareEnv
);
check("ADMIN_TOKEN না থাকলে তালিকা বন্ধ (503)", bareAdmin.status === 503);

console.log(`\nফল: ${pass} পাস, ${fail} ব্যর্থ`);
process.exit(fail ? 1 : 0);
