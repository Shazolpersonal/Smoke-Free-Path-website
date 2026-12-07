"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { useAudioPlayer } from "@/components/audio/AudioProvider";

export type ReaderTheme = "light" | "dark" | "sepia";

interface ChapterAudioPlayerProps {
  src: string;
  title: string;
  theme?: ReaderTheme;
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

function toBnDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function formatTimeBn(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "০০:০০";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${toBnDigits(String(mins).padStart(2, "0"))}:${toBnDigits(
    String(secs).padStart(2, "0"),
  )}`;
}

const THEME_CLASSES: Record<
  ReaderTheme,
  {
    wrapper: string;
    title: string;
    meta: string;
    btn: string;
    pill: string;
    trackBg: string;
    trackFill: string;
    bar: string;
    thumbAccent: string;
  }
> = {
  light: {
    wrapper: "bg-[#ECFDF5]/95 border-[#0F5132]/20 text-[#1A2332] shadow-luxe-sm",
    title: "text-[#0F5132]",
    meta: "text-[#4A524D]",
    btn: "bg-[#0F5132] text-[#FAFAF7] hover:bg-[#166534]",
    pill: "bg-white border-[#0F5132]/25 text-[#0F5132] hover:bg-[#0F5132]/8",
    trackBg: "bg-[#0F5132]/15",
    trackFill: "bg-[#0F5132]",
    bar: "bg-[#0F5132]",
    thumbAccent: "accent-[#0F5132]",
  },
  dark: {
    wrapper: "bg-[#1A222C]/95 border-[#2DD4BF]/30 text-[#F3EFE6] shadow-lg",
    title: "text-[#2DD4BF]",
    meta: "text-[#C8D1CC]",
    btn: "bg-[#2DD4BF] text-[#0B0D10] hover:bg-[#34D399]",
    pill: "bg-[#12171E] border-[#2A3646] text-[#F3EFE6] hover:border-[#2DD4BF]/60",
    trackBg: "bg-[#2A3646]",
    trackFill: "bg-[#2DD4BF]",
    bar: "bg-[#2DD4BF]",
    thumbAccent: "accent-[#2DD4BF]",
  },
  sepia: {
    wrapper: "bg-[#E4EFE2]/95 border-[#215732]/25 text-[#36271C] shadow-sm",
    title: "text-[#215732]",
    meta: "text-[#5C4738]",
    btn: "bg-[#215732] text-[#FAF3E3] hover:bg-[#2F6E42]",
    pill: "bg-[#FAF3E3] border-[#C9B38C] text-[#36271C] hover:border-[#215732]/50",
    trackBg: "bg-[#215732]/15",
    trackFill: "bg-[#215732]",
    bar: "bg-[#215732]",
    thumbAccent: "accent-[#215732]",
  },
};

const EQUALIZER_BARS = [
  { base: 0.35, peak: 0.95, duration: 0.72, delay: 0 },
  { base: 0.5, peak: 0.7, duration: 0.58, delay: 0.14 },
  { base: 0.3, peak: 1.0, duration: 0.84, delay: 0.08 },
  { base: 0.45, peak: 0.85, duration: 0.64, delay: 0.22 },
  { base: 0.32, peak: 0.75, duration: 0.78, delay: 0.12 },
] as const;

export function ChapterAudioPlayer({
  src,
  title,
  theme = "light",
}: ChapterAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const memorialAudio = useAudioPlayer();
  const shouldReduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5>(1);
  const [hasError, setHasError] = useState(false);

  const styles = THEME_CLASSES[theme];

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
  }, [playbackRate]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;

    if (!el.paused) {
      el.pause();
      return;
    }

    // Prevent audio overlap with global memorial audio
    if (memorialAudio.state.isPlaying) {
      memorialAudio.pause();
    }

    setHasError(false);
    try {
      await el.play();
    } catch {
      setHasError(true);
      setIsPlaying(false);
    }
  };

  const handleSeek = (nextTime: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const skipBy = (delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(duration || 0, el.currentTime + delta));
    el.currentTime = target;
    setCurrentTime(target);
  };

  const cycleSpeed = () => {
    const next: 1 | 1.25 | 1.5 =
      playbackRate === 1 ? 1.25 : playbackRate === 1.25 ? 1.5 : 1;
    setPlaybackRate(next);
  };

  return (
    <div
      className={`rounded-2xl border p-4 md:p-5 transition-colors duration-300 ${styles.wrapper}`}
      role="region"
      aria-label={title}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <motion.button
            type="button"
            onClick={togglePlay}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isPlaying ? "অডিও থামান" : "অডিও শুনুন"}
            className={`flex-none w-11 h-11 rounded-full flex items-center justify-center shadow-sm transition-colors ${styles.btn}`}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
            )}
          </motion.button>

          {/* Animated Live Equalizer Waveform Bars */}
          <div
            aria-hidden="true"
            className="flex items-end gap-[3px] h-6 px-1 flex-none"
          >
            {EQUALIZER_BARS.map((bar, idx) => (
              <motion.span
                key={idx}
                className={`w-[3px] h-full rounded-full origin-bottom ${styles.bar}`}
                animate={
                  isPlaying && !shouldReduceMotion
                    ? {
                        scaleY: [bar.base, bar.peak, bar.base * 0.85, bar.peak * 0.9, bar.base],
                        opacity: [0.65, 1, 0.75, 0.95, 0.65],
                      }
                    : { scaleY: 0.25, opacity: 0.35 }
                }
                transition={
                  isPlaying && !shouldReduceMotion
                    ? {
                        duration: bar.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: bar.delay,
                      }
                    : { duration: 0.25 }
                }
              />
            ))}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Volume2 className={`w-4 h-4 flex-none ${styles.title}`} aria-hidden="true" />
              <span className={`block font-bold text-sm sm:text-base leading-[1.55] font-hind-siliguri truncate ${styles.title}`}>
                {title}
              </span>
            </div>
            <span className={`block text-xs sm:text-sm leading-[1.55] font-noto-bengali mt-0.5 ${styles.meta}`}>
              {hasError
                ? "অডিও লোড হতে সমস্যা হয়েছে — আবার চেষ্টা করুন।"
                : isPlaying
                  ? "এখন চলছে — বাংলা অডিওবুক প্রিভিউ"
                  : "বইয়ের বাংলা অডিওবুক প্রিভিউ (সরাসরি শুনুন)"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-center justify-end">
          <button
            type="button"
            onClick={() => skipBy(-15)}
            className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold font-noto-bengali transition-colors inline-flex items-center justify-center ${styles.pill}`}
            aria-label="১৫ সেকেন্ড পেছনে যান"
          >
            -১৫ সে.
          </button>
          <button
            type="button"
            onClick={() => skipBy(15)}
            className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold font-noto-bengali transition-colors inline-flex items-center justify-center ${styles.pill}`}
            aria-label="১৫ সেকেন্ড সামনে যান"
          >
            +১৫ সে.
          </button>
          <button
            type="button"
            onClick={cycleSpeed}
            className={`min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold font-inter tabular-nums transition-colors inline-flex items-center justify-center ${styles.pill}`}
            aria-label="প্লেব্যাক গতি পরিবর্তন করুন"
          >
            {playbackRate}x
          </button>
          <button
            type="button"
            onClick={() => handleSeek(0)}
            className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl border transition-colors inline-flex items-center justify-center ${styles.pill}`}
            aria-label="শুরু থেকে শুনুন"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Seek bar */}
      <div className="flex items-center gap-3">
        <span className={`text-xs sm:text-sm font-semibold font-hind-siliguri tabular-nums min-w-[42px] ${styles.meta}`}>
          {formatTimeBn(currentTime)}
        </span>
        <div className="relative flex-1 min-h-[44px] flex items-center">
          <div className={`w-full h-2 rounded-full overflow-hidden ${styles.trackBg}`}>
            <div
              className={`h-full rounded-full transition-[width] duration-150 ${styles.trackFill}`}
              style={{
                width: `${duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0}%`,
              }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 100}
            step={0.5}
            value={Math.min(currentTime, duration > 0 ? duration : 100)}
            onChange={(e) => handleSeek(Number(e.target.value))}
            aria-label="অডিও টাইমলাইন"
            className={`absolute inset-0 w-full h-full opacity-0 cursor-pointer ${styles.thumbAccent}`}
          />
        </div>
        <span className={`text-xs sm:text-sm font-semibold font-hind-siliguri tabular-nums min-w-[42px] text-right ${styles.meta}`}>
          {duration > 0 ? formatTimeBn(duration) : "--:--"}
        </span>
      </div>
    </div>
  );
}
