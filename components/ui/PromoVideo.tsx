"use client";

/**
 * PromoVideo — পোস্টার আগে, ক্লিকে চলা (preload="none")।
 *
 * - চলা শুরু হলে "ভিডিও দেখুন" ব্যাজ লুকিয়ে যায়।
 * - একটি ভিডিও চালু হলে পেজের বাকি সব video pause হয়ে যায়।
 * - পর্দার বাইরে গেলে (IntersectionObserver) নিজে pause হয়।
 */

import { useEffect, useRef, useState } from "react";

interface PromoVideoProps {
  src: string;
  poster: string;
  /** স্ক্রিন রিডারের জন্য ভিডিওর পরিচিতি। */
  label: string;
  /** পোস্টারের ওপরের ছোট ব্যাজ; চলা শুরু হলে লুকিয়ে যায়। */
  badge?: string;
  /** বাইরের মোড়কের ক্লাস (আকার/বর্ডার ইত্যাদি)। */
  wrapperClassName?: string;
  /** video উপাদানের ক্লাস। */
  videoClassName?: string;
}

export function PromoVideo({
  src,
  poster,
  label,
  badge,
  wrapperClassName,
  videoClassName,
}: PromoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // পর্দার বাইরে গেলে pause — শব্দ যেন অদৃশ্য জায়গা থেকে না আসে।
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
    setStarted(true);
    // একসঙ্গে দুটি ভিডিওর শব্দ নয় — বাকি সব pause।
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
        src={src}
        poster={poster}
        controls
        preload="none"
        playsInline
        aria-label={label}
        onPlay={handlePlay}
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
