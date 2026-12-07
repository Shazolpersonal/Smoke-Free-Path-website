"use client";

import { cn } from "@/lib/utils";
import { toBnNumberString } from "./MotionPrimitives";

interface PriceBadgeProps {
  original: number;
  discount: number;
  label?: string;
  currency?: string;
  /**
   * Surface tone of the badge.
   *  - "light" : cream/white base (existing default) — use on dark hero overlays
   *  - "dark"  : dark glass — use on bright / parchment sections
   *
   * Kept optional so existing callers that don't pass `tone` behave exactly
   * like before.
   */
  tone?: "light" | "dark";
  className?: string;
}

export function PriceBadge({
  original,
  discount,
  label,
  currency = "৳",
  tone = "light",
  className,
}: PriceBadgeProps) {
  const discountPercent = Math.round((1 - discount / original) * 100);
  const useBnNumerals = currency === "৳";
  const originalText = useBnNumerals
    ? toBnNumberString(original, false)
    : original;
  const discountText = useBnNumerals
    ? toBnNumberString(discount, false)
    : discount;
  const discountPercentText = useBnNumerals
    ? toBnNumberString(discountPercent, false)
    : discountPercent;

  const surface =
    tone === "light"
      ? [
          "bg-white-pure/95 backdrop-blur-sm",
          "border-2 border-gold-royal/30",
          "shadow-gold-glow-soft",
        ].join(" ")
      : [
          "luxe-glass",
          "border border-gold-royal/40",
          "shadow-[0_8px_24px_rgba(6,24,18,0.5),0_0_32px_rgba(212,160,23,0.18)]",
        ].join(" ");

  const originalColor =
    tone === "light" ? "text-ink-muted" : "text-ink-on-dark-muted";
  const labelColor =
    tone === "light" ? "text-charcoal/85" : "text-ink-on-dark/90";
  const priceColor =
    tone === "light" ? "text-gold-bronze" : "text-gold-gradient";
  const badgeColor =
    tone === "light"
      ? "text-red-alert bg-red-alert/12 border-red-alert/30"
      : "text-[#FECACA] bg-[#2D1014]/95 border-red-coral/45";

  return (
    <div
      className={cn(
        "inline-flex flex-col items-center gap-1.5 px-5 py-3 rounded-2xl",
        "transition-transform duration-300",
        surface,
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className={cn("text-base line-through tabular-nums", originalColor)}>
          {currency}
          {originalText}
        </span>
        <span className={cn("text-3xl md:text-[2rem] font-bold leading-none font-hind-siliguri tabular-nums", priceColor)}>
          {currency}
          {discountText}
        </span>
        <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full border font-hind-siliguri", badgeColor)}>
          {discountPercentText}% ছাড়
        </span>
      </div>
      {label && (
        <span
          className={cn(
            "block text-xs md:text-sm text-center mt-0.5 font-noto-bengali leading-[1.55]",
            labelColor,
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}
