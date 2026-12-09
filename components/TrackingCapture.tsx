"use client";

/**
 * Invisible helper: if this browser arrived through a call-link code
 * (cookie set by functions/_middleware.ts, or a ?ref=<code> link),
 * confirm the click with the tracking handler once per code. This is
 * a backup for the middleware's own click record; the handler keeps
 * the first time it saw the code, so reporting twice is harmless.
 * Renders nothing and shows nothing to the visitor.
 */

import { useEffect } from "react";
import { TRACKING_WORKER_URL } from "@/lib/config";
import { getTrackingCode } from "@/lib/tracking";

export function TrackingCapture() {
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

  return null;
}
