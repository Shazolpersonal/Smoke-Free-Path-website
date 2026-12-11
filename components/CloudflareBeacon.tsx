"use client";

import { useEffect } from "react";

/**
 * Cloudflare Web Analytics beacon — প্রথম পেইন্টের পরে লোড করা হয়।
 * আগের আচরণ: app/layout.tsx-এর <head>-এ defer স্ক্রিপ্ট হিসেবে থাকত,
 * প্রথম লোডের সময়ই ডাউনলোড হতো।
 * নতুন আচরণ: window "load" ইভেন্টের পর স্ক্রিপ্টটি তৈরি করে <head>-এ
 * বসানো হয়। token না থাকলে কিছুই লোড হয় না (আগের শর্তই বহাল)।
 */
export function CloudflareBeacon({ token }: { token?: string }) {
  useEffect(() => {
    if (!token) return;
    const src = "https://static.cloudflareinsights.com/beacon.min.js";
    const load = () => {
      if (document.querySelector(`script[src="${src}"]`)) return;
      const script = document.createElement("script");
      script.defer = true;
      script.src = src;
      script.setAttribute("data-cf-beacon", JSON.stringify({ token }));
      document.head.appendChild(script);
    };
    if (document.readyState === "complete") {
      load();
    } else {
      window.addEventListener("load", load);
      return () => window.removeEventListener("load", load);
    }
  }, [token]);

  return null;
}
