"use client";

/**
 * PromoVideo — পোস্টার আগে, ক্লিকে চলা (preload="none")।
 *
 * - চলা শুরু হলে "ভিডিও দেখুন" ব্যাজ লুকিয়ে যায়।
 * - একটি ভিডিও চালু হলে পেজের বাকি সব video pause হয়ে যায়।
 * - পর্দার বাইরে গেলে (IntersectionObserver) নিজে pause হয়।
 */

import { useEffect, useRef, useState } from "react";

/**
 * navigator.connection স্ট্যান্ডার্ড API নয় — সব ব্রাউজারে (Safari/Firefox)
 * থাকে না। তাই টাইপ-নিরাপদভাবে শুধু প্রয়োজনীয় ক্ষেত্রগুলো ঘোষণা করা
 * হয়েছে; any ব্যবহার করা হয়নি।
 */
interface NetworkInformationLike {
  /** ডেটা সাশ্রয় মোড চালু কি না (Android Chrome)। */
  saveData?: boolean;
  /** সংযোগের ধরন: "slow-2g" | "2g" | "3g" | "4g"। */
  effectiveType?: string;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
}

/**
 * মোবাইল/ধীর সংযোগে হালকা ভিডিও ব্যবহার করবে কি না।
 * ছোট পর্দা (৭৬৭ পিক্সেল বা কম) অথবা Save-Data চালু অথবা ধীর
 * সংযোগ (slow-2g/2g/3g) হলে true। connection না থাকলে শুধু
 * পর্দার মাপ দেখা হয়। পর্দার মাপ বদলালে আবার হিসাব করা হয়।
 */
function useMobileVideo(): boolean {
  const [useMobile, setUseMobile] = useState(false);

  useEffect(() => {
    const compute = () => {
      const smallScreen = window.matchMedia("(max-width: 767px)").matches;
      const connection = (navigator as NavigatorWithConnection).connection;
      const saveData = connection?.saveData === true;
      const slowConnection =
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g" ||
        connection?.effectiveType === "3g";
      setUseMobile(smallScreen || saveData || slowConnection);
    };
    compute();
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    mediaQuery.addEventListener("change", compute);
    return () => mediaQuery.removeEventListener("change", compute);
  }, []);

  return useMobile;
}

interface PromoVideoProps {
  src: string;
  /** মোবাইল/ধীর সংযোগে চালানোর হালকা সংস্করণ (একই কনটেন্ট, ছোট ফাইল)। */
  mobileSrc?: string;
  poster: string;
  /** স্ক্রিন রিডারের জন্য ভিডিওর পরিচিতি। */
  label: string;
  /** পোস্টারের ওপরের ছোট ব্যাজ; চলা শুরু হলে লুকিয়ে যায়। */
  badge?: string;
  /** বাইরের মোড়কের ক্লাস (আকার/বর্ডার ইত্যাদি)। */
  wrapperClassName?: string;
  /** video উপাদানের ক্লাস। */
  videoClassName?: string;
}

export function PromoVideo({
  src,
  mobileSrc,
  poster,
  label,
  badge,
  wrapperClassName,
  videoClassName,
}: PromoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [mobileFailed, setMobileFailed] = useState(false);
  const useMobile = useMobileVideo();
  // চলা শুরু হওয়ার মুহূর্তে যে ফাইলটি চলছিল, সেটিই আটকে রাখা হয়।
  // না আটকালে play চাপার সঙ্গে সঙ্গে started=true হয়ে src বদলে যেত
  // আর ভিডিও আবার শুরু থেকে নামত — মোবাইল ফাইলটি কখনোই চলত না।
  const [lockedSrc, setLockedSrc] = useState<string | null>(null);

  // চলা শুরুর আগে মোবাইল/ধীর সংযোগে হালকা ফাইল, নইলে মূল ফাইল।
  // মোবাইল ফাইল না পেলে মূল ফাইলে ফিরে যাওয়া।
  const chosenSrc =
    useMobile && mobileSrc && !mobileFailed ? mobileSrc : src;
  const effectiveSrc = lockedSrc ?? chosenSrc;

  const handleError = () => {
    // শুধু মোবাইল ফাইলটিই ভাঙা/অনুপস্থিত হলে মূল ফাইলে ফেরা;
    // মূল ফাইলেও সমস্যা হলে বারবার চেষ্টা নয়।
    if (mobileSrc && effectiveSrc === mobileSrc) {
      setMobileFailed(true);
      setLockedSrc(null);
    }
  };

  // পর্দার বাইরে গেলে pause — শব্দ যেন অদৃশ্য জায়গা থেকে না আসে।
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const handlePlay = () => {
    // এখন যে ফাইলটি চলছে, সেটিই আটকে রাখা — পরে পর্দার মাপ বা
    // সংযোগ বদলালেও মাঝপথে ফাইল বদলাবে না।
    setLockedSrc(effectiveSrc);
    setStarted(true);
    // একসঙ্গে দুটি ভিডিওর শব্দ নয় — বাকি সব pause।
    document.querySelectorAll("video").forEach((other) => {
      if (other !== videoRef.current && !other.paused) {
        other.pause();
      }
    });
  };

  return (
    <span className={wrapperClassName}>
      <video
        ref={videoRef}
        src={effectiveSrc}
        poster={poster}
        controls
        preload="none"
        playsInline
        aria-label={label}
        onPlay={handlePlay}
        onError={handleError}
        className={videoClassName}
      />
      {badge && !started && (
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-emerald-abyss/85 px-3 py-1 font-hind-siliguri text-xs font-bold text-gold-glow backdrop-blur-sm">
          {badge}
        </span>
      )}
    </span>
  );
}

export default PromoVideo;
