/**
 * Cloudflare Pages middleware: call-link tracking codes.
 *
 * An SMS link like https://smoke-free-path.pages.dev/1234 lands here.
 * We record the first click with the tracking handler, store the code
 * in a 30-day cookie, and redirect to the homepage — no 404, nothing
 * shown to the visitor. Every other path passes through untouched.
 *
 * Only a single path segment that looks like a code is intercepted:
 * 2-6 digits (call-system tokens) or 4-6 letters/digits, and never a
 * real page name (gift, book, story, ...), so existing pages such as
 * /gift/, /faq/, /checkout/ and /policy/refund/ cannot break.
 */

const TRACKING_WORKER_URL =
  "https://sfp-tracking.themuhurtoofficial.workers.dev";
const CODE_RE = /^(?:[0-9]{2,6}|[A-Za-z0-9]{4,6})$/;
const KNOWN_PAGES = new Set([
  "book",
  "checkout",
  "contact",
  "download",
  "faq",
  "gift",
  "install-guide",
  "policy",
  "story",
  "thank-you",
  "icon",
  "apple-icon",
  "opengraph-image",
  "twitter-image",
  "sitemap",
  "robots",
  "audio",
  "brand",
  "demos",
  "fonts",
  "images",
  "og",
  "screenshots",
  "_next",
]);

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);
  const segment = url.pathname.replace(/^\/+|\/+$/g, "");

  const isCode =
    (context.request.method === "GET" ||
      context.request.method === "HEAD") &&
    !segment.includes("/") &&
    !segment.includes(".") &&
    !KNOWN_PAGES.has(segment.toLowerCase()) &&
    CODE_RE.test(segment);

  if (!isCode) {
    return context.next();
  }

  const code = segment;
  // Record the click without delaying the visitor; a tracking outage
  // must never stop the homepage from opening.
  context.waitUntil(
    fetch(`${TRACKING_WORKER_URL}/click`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code }),
    }).catch(() => undefined)
  );

  const home = new URL("/", url.origin);
  return new Response(null, {
    status: 302,
    headers: {
      Location: home.toString(),
      // 30 days, so a later visit / order still carries the code.
      "Set-Cookie":
        `sfp_ref=${encodeURIComponent(code)}; Path=/; Max-Age=${30 * 24 * 60 * 60}; ` +
        "SameSite=Lax; Secure",
      "Cache-Control": "no-store",
    },
  });
}
