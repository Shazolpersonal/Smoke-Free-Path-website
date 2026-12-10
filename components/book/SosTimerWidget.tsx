"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Timer,
  Wind,
} from "lucide-react";
import { SOS_GUIDE_DATA } from "@/content";
import { ChapterAudioPlayer, type ReaderTheme } from "./ChapterAudioPlayer";

interface SosTimerWidgetProps {
  theme?: ReaderTheme;
}

const TOTAL_SECONDS = 180; // 3 minutes
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

function toBnDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function formatClockBn(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${toBnDigits(String(m).padStart(2, "0"))}:${toBnDigits(
    String(s).padStart(2, "0"),
  )}`;
}

// 4-4-5 breath phase helper (13s cycle)
function getBreathCue(elapsedSeconds: number): {
  phase: string;
  phaseKey: "inhale" | "hold" | "exhale";
  count: number;
  hint: string;
  targetScale: number;
} {
  const secInCycle = elapsedSeconds % 13;
  if (secInCycle < 4) {
    return {
      phase: "নাক দিয়ে শ্বাস নিন",
      phaseKey: "inhale",
      count: secInCycle + 1,
      hint: "৪ সেকেন্ড ধরে বুক ভরে শ্বাস নিন",
      targetScale: 1.24,
    };
  }
  if (secInCycle < 8) {
    return {
      phase: "ভেতরে ধরে রাখুন",
      phaseKey: "hold",
      count: secInCycle - 4 + 1,
      hint: "৪ সেকেন্ড শান্তভাবে ধরে রাখুন",
      targetScale: 1.28,
    };
  }
  return {
    phase: "মুখ দিয়ে ধীরে ছাড়ুন",
    phaseKey: "exhale",
    count: secInCycle - 8 + 1,
    hint: "৫ সেকেন্ড ধরে ধীরে বাতাস বের করুন",
    targetScale: 0.92,
  };
}

const THEME_STYLES: Record<
  ReaderTheme,
  {
    card: string;
    soft: string;
    accent: string;
    muted: string;
    border: string;
    primaryBtn: string;
    secondaryBtn: string;
    alertCard: string;
    ringTrack: string;
    ringFill: string;
  }
> = {
  light: {
    card: "bg-white border-[#D9E0E6] text-[#1A2332] shadow-sm",
    soft: "bg-[#F8F5EC] border-[#E2E8F0]",
    accent: "text-[#0F5132]",
    muted: "text-[#4A524D]",
    border: "border-[#E2E8F0]",
    primaryBtn: "bg-[#991B1B] text-[#FAFAF7] hover:bg-[#7F1D1D]",
    secondaryBtn:
      "bg-white border-[#CBD5E1] text-[#1A2332] hover:border-[#0F5132]/50",
    alertCard: "bg-[#FEF2F2] border-[#991B1B]/30 text-[#1A2332]",
    ringTrack: "stroke-[#E2E8F0]",
    ringFill: "stroke-[#0F5132]",
  },
  dark: {
    card: "bg-[#12171E] border-[#2A3646] text-[#F3EFE6] shadow-lg",
    soft: "bg-[#1A222C] border-[#2A3646]",
    accent: "text-[#2DD4BF]",
    muted: "text-[#C8D1CC]",
    border: "border-[#2A3646]",
    primaryBtn: "bg-[#DC2626] text-[#FAFAF7] hover:bg-[#B91C1C]",
    secondaryBtn:
      "bg-[#1A222C] border-[#2A3646] text-[#F3EFE6] hover:border-[#2DD4BF]/55",
    alertCard: "bg-[#EF4444]/12 border-[#F87171]/35 text-[#F3EFE6]",
    ringTrack: "stroke-[#263140]",
    ringFill: "stroke-[#2DD4BF]",
  },
  sepia: {
    card: "bg-[#FAF3E3] border-[#D8C7A8] text-[#36271C] shadow-sm",
    soft: "bg-[#EDE0C6] border-[#D8C7A8]",
    accent: "text-[#215732]",
    muted: "text-[#5C4738]",
    border: "border-[#D8C7A8]",
    primaryBtn: "bg-[#9E2A2B] text-[#FAF3E3] hover:bg-[#7F2021]",
    secondaryBtn:
      "bg-[#F7EEDB] border-[#C9B38C] text-[#36271C] hover:border-[#215732]/50",
    alertCard: "bg-[#F7E1E1] border-[#9E2A2B]/35 text-[#36271C]",
    ringTrack: "stroke-[#D8C7A8]",
    ringFill: "stroke-[#215732]",
  },
};

const AURA_RIPPLES = [
  { inset: "inset-0", opacity: 0.25, delay: 0, bg: "bg-[#1E6091]/18 border-[#1E6091]/35" },
  { inset: "inset-3", opacity: 0.35, delay: 0.18, bg: "bg-[#0F5132]/16 border-[#0F5132]/35" },
  { inset: "inset-6", opacity: 0.5, delay: 0.34, bg: "bg-[#1E6091]/22 border-[#1E6091]/40" },
] as const;

export function SosTimerWidget({ theme = "light" }: SosTimerWidgetProps) {
  const shouldReduceMotion = useReducedMotion();
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(false);
  const [breathElapsed, setBreathElapsed] = useState(0);
  const [breathRunning, setBreathRunning] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const styles = THEME_STYLES[theme];
  const isRunning = running && secondsLeft > 0;

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setTimeout(() => {
      const next = Math.max(0, secondsLeft - 1);
      setSecondsLeft(next);
      if (next === 0) {
        setRunning(false);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    if (!breathRunning) return;
    const id = window.setInterval(() => {
      setBreathElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathRunning]);

  const elapsed = TOTAL_SECONDS - secondsLeft;
  const progressPct = Math.round((elapsed / TOTAL_SECONDS) * 100);
  const currentPhase =
    elapsed < 60
      ? SOS_GUIDE_DATA.timeline[0]
      : elapsed < 120
        ? SOS_GUIDE_DATA.timeline[1]
        : SOS_GUIDE_DATA.timeline[2];

  const breathCue = getBreathCue(breathElapsed);
  const completedCount = Object.values(checkedSteps).filter(Boolean).length;
  const checklistPct = Math.round(
    (completedCount / SOS_GUIDE_DATA.steps.length) * 100,
  );

  // SVG Ring math for 180s timer
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - elapsed / TOTAL_SECONDS);

  const toggleStep = (stepId: string) => {
    setCheckedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  return (
    <div className="space-y-6">
      {/* Audio Guide */}
      <ChapterAudioPlayer
        src={SOS_GUIDE_DATA.audioSrc}
        title={SOS_GUIDE_DATA.audioTitle}
        theme={theme}
      />

      {/* 3-Minute Timer + Endel-Style Organic Breathing Aura Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 180s Timer Card with SVG Progress Ring */}
        <div className={`rounded-2xl border p-5 md:p-6 flex flex-col justify-between ${styles.card}`}>
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Timer className={`w-5 h-5 ${styles.accent}`} aria-hidden="true" />
                <h3 className="font-bold text-base md:text-lg font-hind-siliguri">
                  ৩ মিনিটের (১৮০ সেকেন্ড) ঘড়ি
                </h3>
              </div>
              <span className={`text-xs font-bold font-noto-bengali ${styles.muted}`}>
                {toBnDigits(progressPct)}% সম্পন্ন
              </span>
            </div>

            <div className="relative flex items-center justify-center my-4">
              <svg
                className="w-36 h-36 -rotate-90"
                viewBox="0 0 128 128"
                aria-hidden="true"
              >
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  strokeWidth="8"
                  className={styles.ringTrack}
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: dashOffset }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className={styles.ringFill}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold font-hind-siliguri tabular-nums leading-none">
                  {formatClockBn(secondsLeft)}
                </span>
                <span className={`text-xs font-medium font-noto-bengali mt-1 ${styles.muted}`}>
                  বাকি সময়
                </span>
              </div>
            </div>

            <div className={`rounded-xl border p-4 text-base font-noto-bengali leading-[1.75] mb-4 ${styles.soft}`}>
              {secondsLeft === 0 ? (
                <p className={`font-bold ${styles.accent}`}>
                  আলহামদুলিল্লাহ! ৩ মিনিটের ঝড় শেষ — আপনি জিতে গেছেন!
                </p>
              ) : (
                <>
                  <p className="font-bold mb-1 font-hind-siliguri">{currentPhase.minute}</p>
                  <p className={styles.muted}>{currentPhase.action}</p>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                if (secondsLeft === 0) {
                  setSecondsLeft(TOTAL_SECONDS);
                  setRunning(true);
                } else {
                  setRunning((prev) => !prev);
                }
              }}
              className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base font-noto-bengali transition-colors ${styles.primaryBtn}`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  থামান
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  {secondsLeft === TOTAL_SECONDS
                    ? "৩ মিনিট শুরু করুন"
                    : secondsLeft === 0
                      ? "আবার শুরু করুন"
                      : "চালিয়ে যান"}
                </>
              )}
            </motion.button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(TOTAL_SECONDS);
              }}
              className={`min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-xl border text-sm font-bold font-noto-bengali transition-colors inline-flex items-center justify-center ${styles.secondaryBtn}`}
              aria-label="টাইমার রিসেট করুন"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Endel-Style Organic Multi-Layered Concentric Breathing Aura */}
        <div className={`rounded-2xl border p-5 md:p-6 flex flex-col justify-between overflow-hidden ${styles.card}`}>
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Wind className={`w-5 h-5 ${styles.accent}`} aria-hidden="true" />
                <h3 className="font-bold text-base md:text-lg font-hind-siliguri">
                  ৪-৪-৫ সহজ শ্বাস (৩ বার)
                </h3>
              </div>
              <span className={`text-xs font-noto-bengali ${styles.muted}`}>
                রাউন্ড {toBnDigits(Math.floor(breathElapsed / 13) + 1)}
              </span>
            </div>

            {/* Concentric Organic Breathing Ripples */}
            <div className="relative flex flex-col items-center justify-center py-4">
              <div className="relative w-44 h-44 flex items-center justify-center">
                {AURA_RIPPLES.map((ripple, idx) => (
                  <motion.span
                    key={idx}
                    aria-hidden="true"
                    className={`absolute ${ripple.inset} rounded-full border backdrop-blur-sm ${ripple.bg}`}
                    animate={
                      breathRunning && !shouldReduceMotion
                        ? {
                            scale: breathCue.targetScale + idx * 0.04,
                            opacity:
                              breathCue.phaseKey === "hold"
                                ? ripple.opacity + 0.15
                                : ripple.opacity,
                          }
                        : { scale: 1, opacity: ripple.opacity * 0.65 }
                    }
                    transition={{
                      duration: breathRunning ? 1.15 : 0.45,
                      delay: ripple.delay,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                {/* Glowing Core Orb */}
                <motion.div
                  className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#1E6091] via-[#0F5132] to-[#1B7A4F] shadow-[0_0_32px_rgba(30,96,145,0.45)] flex flex-col items-center justify-center text-[#FAFAF7]"
                  animate={
                    breathRunning && !shouldReduceMotion
                      ? { scale: breathCue.targetScale * 0.94 }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.95, ease: "easeInOut" }}
                >
                  <span className="text-3xl font-bold font-hind-siliguri tabular-nums leading-none">
                    {toBnDigits(breathCue.count)}
                  </span>
                  <span className="text-xs font-medium font-noto-bengali mt-1">
                    সেকেন্ড
                  </span>
                </motion.div>
              </div>

              <div className="text-center mt-2">
                <p className={`text-base font-bold font-hind-siliguri ${styles.accent}`}>
                  {breathCue.phase}
                </p>
                <p className={`text-sm font-noto-bengali mt-1 ${styles.muted}`}>
                  {breathCue.hint}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 mt-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setBreathRunning((prev) => !prev)}
              className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border font-bold text-sm sm:text-base font-noto-bengali transition-colors ${styles.secondaryBtn}`}
            >
              {breathRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  শ্বাস গাইড থামান
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  ৪-৪-৫ শ্বাস চালু করুন
                </>
              )}
            </motion.button>
            <button
              type="button"
              onClick={() => {
                setBreathRunning(false);
                setBreathElapsed(0);
              }}
              className={`min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-xl border text-sm font-bold font-noto-bengali transition-colors inline-flex items-center justify-center ${styles.secondaryBtn}`}
              aria-label="শ্বাস গাইড রিসেট করুন"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* 5-Step Interactive Checklist with Spring Checkmark & Progress Bar */}
      <div className={`rounded-2xl border p-5 md:p-6 ${styles.card}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-lg md:text-xl font-bold font-hind-siliguri">
            ৫ ধাপের জরুরি উদ্ধার চেকলিস্ট
          </h3>
          <span className={`text-sm font-bold font-noto-bengali tabular-nums ${styles.accent}`}>
            {toBnDigits(completedCount)} / {toBnDigits(SOS_GUIDE_DATA.steps.length)} সম্পন্ন
          </span>
        </div>

        <div className={`w-full h-2.5 rounded-full overflow-hidden mb-4 ${styles.soft}`}>
          <motion.div
            className="h-full bg-gradient-to-r from-[#1E6091] via-[#0F5132] to-[#D4A017] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${checklistPct}%` }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          />
        </div>

        <div className="space-y-3">
          {SOS_GUIDE_DATA.steps.map((item) => {
            const done = !!checkedSteps[item.step];
            return (
              <motion.button
                key={item.step}
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={() => toggleStep(item.step)}
                className={`w-full min-h-[44px] text-left rounded-xl border p-4 sm:p-5 transition-colors flex items-start gap-3.5 ${
                  done ? styles.soft : styles.card
                }`}
              >
                <motion.span
                  className="flex-none mt-1"
                  animate={done ? { scale: [0.85, 1.16, 1] } : { scale: 1 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  {done ? (
                    <CheckCircle2 className={`w-5 h-5 ${styles.accent}`} aria-hidden="true" />
                  ) : (
                    <Circle className={`w-5 h-5 ${styles.muted}`} aria-hidden="true" />
                  )}
                </motion.span>
                <div className="min-w-0">
                  <p className={`font-bold text-base font-hind-siliguri ${done ? "line-through" : ""}`}>
                    {item.step}: {item.title}
                  </p>
                  <p className={`text-base font-noto-bengali mt-1.5 leading-[1.78] ${styles.muted}`}>
                    {item.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Special Substance Tip & Emergency Helplines */}
      <div className={`rounded-2xl border p-5 md:p-6 ${styles.alertCard}`}>
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className="w-5 h-5 flex-none" aria-hidden="true" />
          <h3 className="font-bold text-base md:text-lg font-hind-siliguri">
            গাঁজা ও ইয়াবার তীব্র অস্থিরতায় বিশেষ ২টি উপায়
          </h3>
        </div>
        <ul className="space-y-2.5 text-base font-noto-bengali leading-[1.8] mb-4">
          {SOS_GUIDE_DATA.substanceTips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-bold mt-0.5">
                •
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm sm:text-base font-noto-bengali leading-[1.75] border-t border-current/15 pt-3.5">
          জরুরি শারীরিক বা মানসিক বিপদে (বুক ব্যথা, খিঁচুনি, অকারণ আতঙ্ক বা নিজের ক্ষতির চিন্তা):
          জাতীয় জরুরি সেবা <strong>৯৯৯</strong> বা হেল্পলাইন{" "}
          <strong>০৯৬১২-১১৯৯১১</strong> (প্রতিদিন বিকেল ৩টা–রাত ৩টা)-এ যোগাযোগ করুন এবং ডাক্তারের পরামর্শ নিন।
        </p>
      </div>
    </div>
  );
}
