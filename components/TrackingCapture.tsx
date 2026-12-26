"use client";

/**
 * Invisible helper: if this browser arrived through a call-link code
 * (cookie set by functions/_middleware.ts, or a ?ref=<code> link),
 * confirm the click with the tracking handler once per code. This is
 * a backup for the middleware's own click record; the handler keeps
 * the first time it saw the code, so reporting twice is harmless.
 * Renders nothing and shows nothing to the visitor.
 */

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { TRACKING_WORKER_URL } from "@/lib/config";
import { getTrackingCode, reportButtonEvent } from "@/lib/tracking";

function placeForPath(path: string): string {
  if (path.startsWith("/book")) return "বই";
  if (path.startsWith("/checkout")) return "অর্ডার";
  if (path.startsWith("/gift")) return "উপহার";
  if (path.startsWith("/faq")) return "জিজ্ঞাসা";
  if (path.startsWith("/story")) return "গল্প";
  if (path.startsWith("/contact")) return "যোগাযোগ";
  if (path.startsWith("/policy")) return "নীতি";
  return "হোম";
}

export function TrackingCapture() {
  const pathname = usePathname() || "/";
  const lastBookViewPath = useRef<string | null>(null);
  useEffect(() => {
    const code = getTrackingCode();
    if (!code) return;
    try {
      if (window.localStorage.getItem("sfp_click_reported") === code) return;
    } catch {
      // Storage unavailable; still try to report below.
    }
    fetch(`${TRACKING_WORKER_URL}/click`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code }),
      keepalive: true,
    })
      .then((res) => {
        if (res.ok) {
          try {
            window.localStorage.setItem("sfp_click_reported", code);
          } catch {
            // Ignore storage failures.
          }
        }
      })
      .catch(() => undefined);
  }, []);

  // ফ্রি গাইড ও WhatsApp বোতামের চাপ গোনা — কোন ধাপে মানুষ থামছে বুঝতে।
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const place =
        a.getAttribute("data-place") || placeForPath(window.location.pathname);
      if (href.includes("wa.me/")) reportButtonEvent("wa_click", place);
      else if (
        href === "/book/" ||
        href === "/book" ||
        href.startsWith("/book#") ||
        href.startsWith("/book/#")
      )
        reportButtonEvent("free_click", place);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);


  // পেজ দেখা, স্ক্রল, থাকার সময়, অডিও — ব্যক্তিগত তথ্য নয়, শুধু ধাপের সংখ্যা।
  useEffect(() => {
    const path = pathname;
    const place = placeForPath(path);
    // হোম থেকে ভেতরে /book/-এ গেলেও (client navigation) book_view জমা হবে;
    // একই পেজে আবার render হলে দ্বিতীয়বার নয়।
    if (path.startsWith("/book")) {
      if (lastBookViewPath.current !== path) {
        lastBookViewPath.current = path;
        reportButtonEvent("book_view", place);
      }
    } else {
      lastBookViewPath.current = null;
    }
    const sent = new Set<string>();
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = ((window.scrollY / max) * 100);
      for (const t of [25, 50, 75, 100]) {
        const key = `scroll_${t}`;
        if (pct >= t - 2 && !sent.has(key)) { sent.add(key); reportButtonEvent(key, place); }
      }
    };
    const onPlay = (e: Event) => {
      const el = e.target as HTMLAudioElement | null;
      if (el?.tagName === "AUDIO") {
        const file = (el.currentSrc || el.src || "").split("/").pop() || "audio";
        const key = `audio:${file}`;
        if (!sent.has(key)) {
          sent.add(key);
          reportButtonEvent("audio_play", `${place}:${file}`.slice(0, 48));
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("play", onPlay, true);
    const timers = [30, 60, 180].map((sec) =>
      window.setTimeout(() => reportButtonEvent(`time_${sec}`, place), sec * 1000)
    );
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("play", onPlay, true);
      timers.forEach(clearTimeout);
    };
  }, [pathname]);
  return null;
}
