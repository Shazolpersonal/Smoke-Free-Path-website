"use client";

/**
 * PromoVideo — পোস্টার আগে, ক্লিকে চলা (preload="none")।
 *
 * - চলা শুরু হলে "ভিডিও দেখুন" ব্যাজ লুকিয়ে যায়।
 * - একটি ভিডিও চালু হলে পেজের বাকি সব video pause হয়ে যায়।
 * - পর্দার বাইরে গেলে (IntersectionObserver) নিজে pause হয়।
 * - showPlayButton দিলে পোস্টারের মাঝখানে বড় চালানোর বাটন থাকে;
 *   পুরো পোস্টারে চাপ দিলেই ভিডিও চলে (হিরো ভিডিওতে ব্যবহৃত)।
 */

import { useEffect, useRef, useState } from "react";

interface PromoVideoProps {
  src: string;
  poster: string;
  /** স্ক্রিন রিডারের জন্য ভিডিওর পরিচিতি। */
  label: string;
  /** পোস্টারের ওপরের ছোট ব্যাজ; চলা শুরু হলে লুকিয়ে যায়। */
  badge?: string;
  /** বাইরের মোড়কের ক্লাস (আকার/বর্ডার ইত্যাদি)। */
  wrapperClassName?: string;
  /** video উপাদানের ক্লাস। */
  videoClassName?: string;
  /** ভিডিওর আসল প্রস্থ/উচ্চতা — ব্রাউজার অনুপাত আগেই বুঝতে পারে। */
  width?: number;
  height?: number;
  /** পোস্টারের মাঝখানে বড় চালানোর বাটন দেখাবে কিনা। */
  showPlayButton?: boolean;
}

export function PromoVideo({
  src,
  poster,
  label,
  badge,
  wrapperClassName,
  videoClassName,
  width,
  height,
  showPlayButton = false,
}: PromoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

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
    setStarted(true);
    // একসঙ্গে দুটি ভিডিওর শব্দ নয় — বাকি সব pause।
    document.querySelectorAll("video").forEach((other) => {
      if (other !== videoRef.current && !other.paused) {
        other.pause();
      }
    });
  };

  const handlePlayButton = () => {
    // ফাইল এখনো না থাকলে বা ব্রাউজার আটকালে চুপচাপ ব্যর্থ হবে —
    // পোস্টার ও বাটন যেমন ছিল তেমনই থাকবে (onPlay না এলে started বদলায় না)।
    videoRef.current?.play()?.catch(() => {});
  };

  return (
    <span className={wrapperClassName}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={started}
        preload="none"
        playsInline
        width={width}
        height={height}
        aria-label={label}
        onPlay={handlePlay}
        className={videoClassName}
      />
      {badge && !started && (
        <span className="pointer-events-none absolute top-3 left-3 z-10 max-w-[calc(100%-1.5rem)] rounded-full bg-emerald-abyss/85 px-3 py-1.5 font-hind-siliguri text-sm font-medium text-gold-glow backdrop-blur-sm">
          {badge}
        </span>
      )}
      {showPlayButton && !started && (
        <button
          type="button"
          onClick={handlePlayButton}
          aria-label={`${label} — চালান`}
          className="group absolute inset-0 z-[5] grid cursor-pointer place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-glow"
        >
          <span className="relative grid h-16 w-16 place-items-center rounded-full border border-gold-glow/60 bg-emerald-abyss/70 shadow-[0_12px_32px_rgba(6,24,18,0.5)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem]">
            {/* নরম সোনালি স্পন্দন — চোখ টানে, ওজন বাড়ায় না */}
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full border border-gold-glow/40 [animation-duration:2.4s] motion-reduce:hidden"
            />
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="ml-1 h-7 w-7 fill-gold-glow sm:h-8 sm:w-8"
            >
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
        </button>
      )}
    </span>
  );
}

export default PromoVideo;
