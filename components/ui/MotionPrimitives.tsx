"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_LUXE } from "@/lib/motion";

const emptySubscribe = () => () => {};
function useHasMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;
const BN_TO_EN: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

export function toBnNumberString(value: number, useGrouping = true): string {
  const formatted = useGrouping
    ? Math.round(value).toLocaleString("en-IN")
    : String(Math.round(value));
  return formatted.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function extractFirstNumber(text: string): {
  prefix: string;
  value: number;
  suffix: string;
  hasBengaliDigits: boolean;
  hasGrouping: boolean;
} | null {
  const hasBengaliDigits = /[০-৯]/.test(text);
  const ascii = text.replace(/[০-৯]/g, (ch) => BN_TO_EN[ch] ?? ch);
  const match = /^([^0-9]*)([0-9,]+)(.*)$/.exec(ascii);
  if (!match) return null;
  const rawNum = match[2];
  const value = parseInt(rawNum.replace(/,/g, ""), 10);
  if (Number.isNaN(value)) return null;
  return {
    prefix: match[1],
    value,
    suffix: match[3],
    hasBengaliDigits,
    hasGrouping: rawNum.includes(","),
  };
}

/* =====================================================================
 * 1. BorderBeam — Magic UI / Aceternity style animated glowing perimeter
 * ===================================================================== */
export function BorderBeam({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "emerald" | "serenity";
}) {
  const mounted = useHasMounted();
  const shouldReduceMotion = useReducedMotion();
  if (mounted && shouldReduceMotion) return null;

  const toneClass =
    tone === "emerald"
      ? "border-beam-emerald"
      : tone === "serenity"
        ? "border-beam-serenity"
        : "border-beam-gold";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border-beam-mask motion-reduce:hidden",
        toneClass,
        className,
      )}
    />
  );
}

/* =====================================================================
 * 2. Tilt3DCard — Subtle Aceternity 3D cursor tilt + specular sheen
 * ===================================================================== */
export function Tilt3DCard({
  children,
  className,
  maxTilt = 4.5,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const mounted = useHasMounted();
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = mounted && Boolean(shouldReduceMotion);
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    { stiffness: 220, damping: 24 },
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    { stiffness: 220, damping: 24 },
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={cn("relative h-full transition-shadow duration-300", className)}
      >
        {children}
        {!reduceMotion && hovered && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_50%_0%,rgba(212,160,23,0.12),transparent_65%)] transition-opacity duration-300"
          />
        )}
      </motion.div>
    </div>
  );
}

/* =====================================================================
 * 3. SpotlightCard — Interactive border & radial spotlight on hover
 * ===================================================================== */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(212, 160, 23, 0.16)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: !shouldReduceMotion && pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      {children}
    </div>
  );
}

/* =====================================================================
 * 4. BlurTextReveal — Word-level blur-to-sharp kinetic reveal
 *    (Splits on whitespace/newlines ONLY so Bengali ligatures stay intact)
 * ===================================================================== */
export function BlurTextReveal({
  text,
  className,
  wordDelay = 0.045,
  baseDelay = 0.08,
  as = "h1",
}: {
  text: string;
  className?: string;
  wordDelay?: number;
  baseDelay?: number;
  as?: "h1" | "h2" | "p";
}) {
  const mounted = useHasMounted();
  const shouldReduceMotion = useReducedMotion();
  const lines = text.split("\n");

  const Tag = as;

  if (mounted && shouldReduceMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, lIdx) => (
          <React.Fragment key={lIdx}>
            {lIdx > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  let runningIndex = 0;

  return (
    <Tag className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.trim().split(/\s+/);
        return (
          <span key={lineIdx} className="block">
            {words.map((word, wIdx) => {
              const idx = runningIndex++;
              return (
                <React.Fragment key={`${lineIdx}-${wIdx}`}>
                  <motion.span
                    className="inline-block motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:!filter-none"
                    initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.62,
                      delay: baseDelay + idx * wordDelay,
                      ease: EASE_LUXE,
                    }}
                  >
                    {word}
                  </motion.span>
                  {wIdx < words.length - 1 ? " " : null}
                </React.Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

/* =====================================================================
 * 5. NumberTicker — Smooth viewport-triggered Bengali/ASCII ticker
 * ===================================================================== */
export function NumberTicker({
  displayText,
  duration = 1900,
  className,
}: {
  displayText: string;
  duration?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const parsed = extractFirstNumber(displayText);
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    if (!parsed || !isInView || shouldReduceMotion) return;

    let raf = 0;
    let startTime: number | null = null;
    const target = parsed.value;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(Math.round(eased * target));
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [isInView, shouldReduceMotion, duration, parsed?.value]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!parsed || shouldReduceMotion || !isInView) {
    return (
      <span ref={ref} className={className}>
        {displayText}
      </span>
    );
  }

  const shownNum = parsed.hasBengaliDigits
    ? toBnNumberString(current, parsed.hasGrouping)
    : parsed.hasGrouping
      ? current.toLocaleString("en-US")
      : String(current);

  return (
    <span ref={ref} className={className}>
      {parsed.prefix}
      {shownNum}
      {parsed.suffix}
    </span>
  );
}
