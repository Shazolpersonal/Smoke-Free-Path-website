"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "luxe" | "luxe-outline" | "ghost";

interface CTAButtonProps {
  variant?: Variant;
  /** Surface tone for outline/ghost contrast (default "dark" for hero/final-cta). */
  tone?: "light" | "dark";
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  /** Show a soft gold pulse ring — meant for the single most prominent CTA on a view. */
  pulse?: boolean;
  /** Turn off the shimmer on hover (some subtle contexts don't want it). */
  noShimmer?: boolean;
  className?: string;
  ariaLabel?: string;
  /** analytics-এ বোতামের জায়গা আলাদা চিহ্নিত করতে (data-place)। */
  dataPlace?: string;
}

/**
 * Primary call-to-action button used across the premium redesign.
 *
 * Variants:
 *  - "primary"      : existing gold-royal solid (preserved)
 *  - "secondary"    : existing emerald outline (preserved)
 *  - "luxe"         : NEW — gold gradient with shimmer + emerald-glow shadows
 *  - "luxe-outline" : NEW — transparent with gold border and hover fill
 *  - "ghost"        : NEW — minimal, for tertiary actions (gift link etc.)
 *
 * Existing callers using "primary" / "secondary" continue to work with no
 * changes. New sections opt into "luxe" for the hero-most buttons.
 */

const variants: Record<Variant, string> = {
  primary:
    "bg-gold-royal text-charcoal font-bold shadow-[0_4px_12px_rgba(212,160,23,0.3)] hover:shadow-[0_6px_16px_rgba(212,160,23,0.4)] hover:bg-gold-soft",
  secondary:
    "border-2 border-emerald-deep text-emerald-deep bg-transparent hover:bg-emerald-deep/5",
  luxe:
    [
      "relative text-charcoal font-bold",
      "bg-[linear-gradient(135deg,var(--color-gold-glow)_0%,var(--color-gold-royal)_55%,var(--color-gold-soft)_100%)]",
      "border border-gold-royal/60",
      "shadow-gold-glow",
      "hover:shadow-[0_0_50px_rgba(212,160,23,0.5),0_12px_32px_rgba(212,160,23,0.3)]",
      "luxe-cta-shimmer",
    ].join(" "),
  "luxe-outline":
    [
      "relative border-2 bg-transparent",
      "shadow-[0_2px_8px_rgba(212,160,23,0.15)]",
      "hover:shadow-[0_4px_16px_rgba(212,160,23,0.25)]",
    ].join(" "),
  ghost:
    "text-emerald-deep hover:text-gold-bronze underline underline-offset-4 decoration-gold-bronze/40 hover:decoration-gold-bronze transition-colors",
};

const sizes = {
  sm: "px-4 py-2 text-sm min-h-[44px]",
  md: "px-6 py-3 text-base min-h-[44px]",
  lg: "px-8 py-4 text-lg min-h-[48px]",
  xl: "px-10 py-5 text-xl min-h-[54px]",
};

// Create the motion-wrapped Link ONCE at module scope so it keeps a stable
// component identity across renders (React Compiler / framer-motion require
// this to preserve animation state and avoid unnecessary unmount/remount).
const MotionLink = motion.create(Link);

const motionProps = {
  whileHover: { scale: 1.025, y: -2 },
  whileTap: { scale: 0.975 },
  transition: { type: "spring", stiffness: 360, damping: 24 },
} as const;

export function CTAButton({
  variant = "primary",
  tone = "dark",
  href,
  onClick,
  children,
  icon,
  size = "md",
  fullWidth = false,
  pulse = false,
  noShimmer = false,
  className,
  ariaLabel,
  dataPlace,
}: CTAButtonProps) {
  // Remove the shimmer class if caller opted out (variant="luxe" includes it by default).
  let variantClasses =
    noShimmer && variant === "luxe"
      ? variants.luxe.replace("luxe-cta-shimmer", "")
      : variants[variant];

  if (variant === "luxe-outline") {
    variantClasses = cn(
      variantClasses,
      tone === "light"
        ? "border-gold-bronze/60 text-gold-bronze hover:bg-gold-bronze/10 hover:border-gold-bronze"
        : "border-gold-royal/60 text-gold-glow hover:bg-gold-royal/15 hover:border-gold-glow",
    );
  }

  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2",
    "rounded-xl font-semibold font-hind-siliguri",
    // transform framer-motion সামলায় — CSS transition-এ রাখলে দ্বৈত হয়
    "transition-[box-shadow,background-color,border-color,color] duration-300 ease-out",
    (variant === "primary" || variant === "luxe") && "active:scale-[0.98]",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal focus-visible:ring-offset-2",
    variantClasses,
    sizes[size],
    fullWidth && "w-full",
    pulse && "luxe-pulse-ring luxe-cta-auto-shimmer",
    className,
  );

  const content = (
    <>
      {children}
      {icon && <span className="inline-flex">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <MotionLink
        href={href}
        className={baseClasses}
        aria-label={ariaLabel}
        data-place={dataPlace}
        {...(href.includes("wa.me/")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...motionProps}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={baseClasses}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
