/**
 * ধোঁয়া-মুক্ত পথ :: call-link tracking handler
 *
 * Records, per short code (e.g. /1234 in the SMS link):
 *   - first time the link was opened
 *   - whether/when an order was placed with that code
 *   - whether payment has been confirmed (marked by the admin)
 *
 * Endpoints:
 *   POST /click              { code }
 *   POST /order              { code, phone?, purpose?, trxId? }
 *   GET  /admin              small Bengali admin page (asks for the token)
 *   GET  /api/admin/records  Authorization: Bearer <ADMIN_TOKEN>
 *   POST /api/admin/mark     Authorization: Bearer <ADMIN_TOKEN>
 *                            { code, paymentConfirmed }
 *   GET  /health
 *
 * Bindings: TRACKING_KV (KV namespace), ADMIN_TOKEN (secret/plain binding
 * set in the Cloudflare dashboard — never commit the token to git).
 *
 * A code is either 2-6 digits (call system tokens, e.g. 12, 1234) or
 * 4-6 letters/digits. It never contains a phone number.
 */

const CODE_RE = /^(?:[0-9]{2,6}|[A-Za-z0-9]{4,6})$/;

function corsHeaders(origin) {
  const allowed =
    origin === "https://smoke-free-path.pages.dev" ||
    origin === "http://localhost:3000" ||
    /^https:\/\/[a-z0-9-]+\.smoke-free-path\.pages\.dev$/.test(origin || "");
  return {
    "Access-Control-Allow-Origin": allowed
      ? origin
      : "https://smoke-free-path.pages.dev",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: { "content-type": "application/json; charset=utf-8", ...cors },
  });
}

async function readRecord(env, code) {
  const raw = await env.TRACKING_KV.get("code:" + code);
  return raw ? JSON.parse(raw) : null;
}

async function writeRecord(env, record) {
  await env.TRACKING_KV.put("code:" + record.code, JSON.stringify(record));
}

function blankRecord(code) {
  return {
    code,
    firstClickAt: null,
    orderAt: null,
    phone: null,
    purpose: null,
    trxId: null,
    paymentConfirmed: false,
    paymentConfirmedAt: null,
  };
}

function isAdmin(req, env) {
  const auth = req.headers.get("authorization") || "";
  return Boolean(env.ADMIN_TOKEN) && auth === "Bearer " + env.ADMIN_TOKEN;
}

const ADMIN_HTML = `<!doctype html>
<html lang="bn"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ধোঁয়া-মুক্ত পথ — কল-লিংক হিসাব</title>
<style>
body{font-family:system-ui,sans-serif;margin:0;padding:20px;background:#f7f5ef;color:#17352f}
h1{font-size:22px} input,button{font-size:16px;padding:10px 14px;border-radius:10px;border:1px solid #b9c6c0}
button{background:#0b3b36;color:#fff;cursor:pointer} button.ghost{background:#fff;color:#0b3b36}
table{border-collapse:collapse;width:100%;background:#fff;margin-top:16px}
th,td{border:1px solid #dde5e0;padding:8px;text-align:left;font-size:14px}
.bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#msg{margin-top:12px}
</style></head><body>
<h1>কল-লিংক হিসাব</h1>
<p>প্রতিটি চিহ্ন: লিংক প্রথম খোলা, অর্ডার, আর পেমেন্ট নিশ্চিত কিনা।
যে চিহ্ন এই তালিকায় নেই, সে এখনো লিংকে ঢোকেনি (কল সিস্টেমের খাতার সঙ্গে মিলিয়ে দেখুন)।</p>
<div class="bar">
<input id="token" type="password" placeholder="প্রশাসক টোকেন" size="28">
<button id="load">হিসাব দেখুন</button>
<button id="csv" class="ghost">CSV নামান</button>
</div>
<div id="msg"></div>
<div id="out"></div>
<script>
let rows = [];
const fmt = (iso) => iso ? new Date(iso).toLocaleString("bn-BD",{timeZone:"Asia/Dhaka"}) : "—";
async function load() {
  const token = document.getElementById("token").value.trim();
  const msg = document.getElementById("msg");
  if (!token) { msg.textContent = "আগে টোকেন দিন।"; return; }
  sessionStorage.setItem("sfp_admin_token", token);
  msg.textContent = "লোড হচ্ছে…";
  const res = await fetch("/api/admin/records", {headers:{Authorization:"Bearer "+token}});
  if (!res.ok) { msg.textContent = "টোকেন মেলেনি বা সমস্যা হয়েছে ("+res.status+")"; return; }
  const data = await res.json();
  rows = data.records;
  msg.textContent = "মোট " + rows.length + "টি চিহ্নের হিসাব পাওয়া গেছে।";
  let html = "<table><tr><th>চিহ্ন</th><th>প্রথম লিংক খোলা</th><th>অর্ডার</th><th>অর্ডারের সময়</th><th>মোবাইল</th><th>পেমেন্ট নিশ্চিত</th><th></th></tr>";
  for (const r of rows) {
    html += "<tr><td>"+r.code+"</td><td>"+fmt(r.firstClickAt)+"</td><td>"+(r.orderAt?"হ্যাঁ":"না")+"</td><td>"+fmt(r.orderAt)+"</td><td>"+(r.phone||"—")+"</td><td>"+(r.paymentConfirmed?"হ্যাঁ":"না")+"</td>"+
      '<td><button class="ghost" data-code="'+r.code+'" data-paid="'+(!r.paymentConfirmed)+'">'+(r.paymentConfirmed?"নিশ্চিত বাতিল":"পেমেন্ট নিশ্চিত করুন")+"</button></td></tr>";
  }
  document.getElementById("out").innerHTML = html + "</table>";
  document.querySelectorAll("[data-code]").forEach((b) => b.onclick = async () => {
    const token2 = sessionStorage.getItem("sfp_admin_token");
    await fetch("/api/admin/mark", {method:"POST", headers:{"content-type":"application/json", Authorization:"Bearer "+token2},
      body: JSON.stringify({code:b.dataset.code, paymentConfirmed:b.dataset.paid==="true"})});
    load();
  });
}
document.getElementById("load").onclick = load;
document.getElementById("csv").onclick = () => {
  const head = "code,first_click_at,ordered,order_at,phone,purpose,trx_id,payment_confirmed";
  const lines = rows.map(r => [r.code, r.firstClickAt||"", r.orderAt?"yes":"no", r.orderAt||"", r.phone||"", r.purpose||"", r.trxId||"", r.paymentConfirmed?"yes":"no"].join(","));
  const blob = new Blob(["\\ufeff"+head+"\\n"+lines.join("\\n")], {type:"text/csv;charset=utf-8"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = "call-link-tracking.csv"; a.click();
};
const saved = sessionStorage.getItem("sfp_admin_token");
if (saved) { document.getElementById("token").value = saved; load(); }
</script></body></html>`;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = corsHeaders(req.headers.get("origin"));

    if (req.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (url.pathname === "/health") {
      return new Response("ok", { headers: cors });
    }
    if (url.pathname === "/admin" && req.method === "GET") {
      return new Response(ADMIN_HTML, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/admin/records" && req.method === "GET") {
      if (!isAdmin(req, env)) return json({ ok: false, error: "unauthorized" }, 401, cors);
      const records = [];
      let cursor;
      do {
        const page = await env.TRACKING_KV.list({ prefix: "code:", cursor, limit: 1000 });
        for (const key of page.keys) {
          const raw = await env.TRACKING_KV.get(key.name);
          if (raw) records.push(JSON.parse(raw));
        }
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
      records.sort((a, b) =>
        String(a.firstClickAt || a.orderAt || "").localeCompare(
          String(b.firstClickAt || b.orderAt || "")
        )
      );
      return json({ ok: true, records }, 200, cors);
    }

    if (url.pathname === "/api/admin/events" && req.method === "GET") {
      if (!isAdmin(req, env)) return json({ ok: false, error: "unauthorized" }, 401, cors);
      const events = {};
      let cursor;
      do {
        const page = await env.TRACKING_KV.list({ prefix: "event:", cursor, limit: 1000 });
        for (const key of page.keys) {
          events[key.name] = parseInt((await env.TRACKING_KV.get(key.name)) || "0", 10) || 0;
        }
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
      return json({ ok: true, events }, 200, cors);
    }

    if (req.method !== "POST") {
      return json({ ok: false, error: "not_found" }, 404, cors);
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return json({ ok: false, error: "invalid_json" }, 400, cors);
    }
    // বোতাম-চাপের ঘটনা: ফ্রি গাইড / WhatsApp। ব্যক্তিগত তথ্য নয়।
    if (url.pathname === "/event") {
      const event = body.event;
      const place = typeof body.place === "string" ? body.place.slice(0, 24) : "অজানা";
      const ALLOWED = ["free_click","wa_click","book_view","audio_play","chapter_start","scroll_25","scroll_50","scroll_75","scroll_100","time_30","time_60","time_180"];
      if (!ALLOWED.includes(event)) {
        return json({ ok: false, error: "invalid_event" }, 400, cors);
      }
      const day = new Date().toISOString().slice(0, 10);
      const key = `event:${day}:${event}:${place}`;
      const prev = parseInt((await env.TRACKING_KV.get(key)) || "0", 10) || 0;
      await env.TRACKING_KV.put(key, String(prev + 1));
      const evCode = typeof body.code === "string" ? body.code.trim() : "";
      if (CODE_RE.test(evCode)) {
        const record = (await readRecord(env, evCode)) || blankRecord(evCode);
        const field = event === "free_click" ? "freeClickAt" : event === "wa_click" ? "waClickAt" : event === "book_view" ? "bookViewAt" : null;
        if (field && !record[field]) {
          record[field] = new Date().toISOString();
          await writeRecord(env, record);
        }
      }
      return json({ ok: true }, 200, cors);
    }

    const code = typeof body.code === "string" ? body.code.trim() : "";
    if (!CODE_RE.test(code)) {
      return json({ ok: false, error: "invalid_code" }, 400, cors);
    }

    if (url.pathname === "/click") {
      const existing = await readRecord(env, code);
      if (!existing) {
        const record = blankRecord(code);
        record.firstClickAt = new Date().toISOString();
        await writeRecord(env, record);
      } else if (!existing.firstClickAt) {
        existing.firstClickAt = new Date().toISOString();
        await writeRecord(env, existing);
      }
      // Repeat clicks keep the first time and do not rewrite the record.
      return json({ ok: true, code }, 200, cors);
    }

    if (url.pathname === "/order") {
      const record = (await readRecord(env, code)) || blankRecord(code);
      record.orderAt = new Date().toISOString();
      if (typeof body.phone === "string" && /^01[3-9]\d{8}$/.test(body.phone)) {
        record.phone = body.phone;
      }
      if (body.purpose === "self" || body.purpose === "gift") {
        record.purpose = body.purpose;
      }
      if (typeof body.trxId === "string" && body.trxId.length <= 64) {
        record.trxId = body.trxId;
      }
      await writeRecord(env, record);
      return json({ ok: true, code }, 200, cors);
    }

    if (url.pathname === "/api/admin/mark") {
      if (!isAdmin(req, env)) return json({ ok: false, error: "unauthorized" }, 401, cors);
      const record = (await readRecord(env, code)) || blankRecord(code);
      record.paymentConfirmed = body.paymentConfirmed === true;
      record.paymentConfirmedAt = record.paymentConfirmed
        ? new Date().toISOString()
        : null;
      await writeRecord(env, record);
      return json({ ok: true, record }, 200, cors);
    }

    return json({ ok: false, error: "not_found" }, 404, cors);
  },
};
