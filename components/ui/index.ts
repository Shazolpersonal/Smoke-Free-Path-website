/**
 * UI Components — Barrel Export
 *
 * Reusable UI components for Dhoya-Mukto Poth.
 *
 * Premium Luxe Redesign notes:
 *  - All existing exports are preserved (`SectionWrapper`, `CTAButton`,
 *    `PriceBadge`, `AppCard`, `FAQAccordion`, `IslamicQuote`,
 *    `StoryLetter`, `ShareBar`) so no section breaks.
 *  - Three new luxe primitives are added: `LuxeDivider`, `GlassCard`,
 *    `LuxeBackground`.
 */

export { SectionWrapper } from "./SectionWrapper";
export { CTAButton } from "./CTAButton";
export { PriceBadge } from "./PriceBadge";
export { AppCard } from "./AppCard";
export { FAQAccordion } from "./FAQAccordion";
export { IslamicQuote } from "./IslamicQuote";
// LanguageToggle.tsx was removed in `f671b12` — export intentionally omitted.
export { StoryLetter } from "./StoryLetter";
export { ShareBar } from "./ShareBar";

/* Premium Luxe Redesign primitives */
export { LuxeDivider } from "./LuxeDivider";
export { GlassCard } from "./GlassCard";
export { LuxeBackground } from "./LuxeBackground";
export {
  BorderBeam,
  Tilt3DCard,
  SpotlightCard,
  BlurTextReveal,
  NumberTicker,
} from "./MotionPrimitives";
export { CopyNumberButton } from "./CopyNumberButton";
