"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#hero", label: "হোম", sectionId: "hero", routeMatch: "/" },
  { href: "/book", label: "ফ্রি প্রিভিউ", sectionId: null, routeMatch: "/book" },
  { href: "/story", label: "আমার গল্প ও তথ্য", sectionId: null, routeMatch: "/story" },
  { href: "/faq", label: "FAQ", sectionId: null, routeMatch: "/faq" },
  { href: "/contact", label: "যোগাযোগ", sectionId: null, routeMatch: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    let ticking = false;
    let rafId: number | null = null;

    const handleScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Track visible homepage section for layoutId active indicator
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["hero", "story", "faq"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isNavItemActive = (link: (typeof NAV_LINKS)[number]): boolean => {
    const cleanPath = pathname.replace(/\/$/, "") || "/";
    if (cleanPath === "/" && link.sectionId) {
      return activeSection === link.sectionId;
    }
    return cleanPath === link.routeMatch;
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
        isScrolled ? "px-3 md:px-6 pt-2.5" : "px-0 pt-0",
      )}
    >
      <div
        className={cn(
          "mx-auto transition-all duration-500 ease-out relative",
          isScrolled
            ? "max-w-6xl rounded-2xl bg-white-pure/85 backdrop-blur-xl shadow-luxe-lg border border-gold-royal/30 px-4 md:px-6"
            : "max-w-full bg-white-pure/92 backdrop-blur-md shadow-sm px-4 md:px-8",
        )}
      >
        {/* Gold hairline */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-4 right-4 bottom-0 h-px transition-opacity duration-500",
            "bg-gradient-to-r from-transparent via-gold-royal/55 to-transparent",
            isScrolled ? "opacity-80" : "opacity-55",
          )}
        />

        <div
          className={cn(
            "flex items-center justify-between transition-[height] duration-500",
            isScrolled ? "h-14 md:h-16" : "h-16 md:h-20 max-w-7xl mx-auto",
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 md:gap-3 min-h-[44px] transition-opacity hover:opacity-95 font-hind-siliguri focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal focus-visible:ring-offset-4 rounded-lg"
            aria-label="ধোঁয়া-মুক্ত পথ হোম"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logomark.svg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 md:h-10 md:w-10 drop-shadow-sm transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-105"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-lg md:text-xl font-bold font-hind-siliguri relative inline-block text-emerald-deep">
                ধোঁয়া-মুক্ত পথ
              </span>
              <span className="hidden md:inline text-xs font-semibold tracking-[0.22em] text-ink-muted font-inter">
                SMOKE · FREE · PATH
              </span>
            </span>
          </Link>

          {/* Desktop Navigation with layoutId sliding indicator */}
          <nav
            aria-label="প্রধান নেভিগেশন"
            className="hidden md:flex items-center gap-1.5 rounded-full bg-emerald-deep/[0.04] p-1 border border-emerald-deep/10"
          >
            {NAV_LINKS.map((link) => {
              const active = isNavItemActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (link.sectionId) setActiveSection(link.sectionId);
                  }}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-300 font-noto-bengali",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal",
                    active
                      ? "text-emerald-deep font-bold"
                      : "text-ink-muted hover:text-emerald-deep",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white-pure border border-gold-royal/40 shadow-sm -z-10"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <CTAButton href="/checkout" variant="luxe" size="sm" noShimmer>
                ৳৩৬৯
              </CTAButton>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 transition-colors text-charcoal hover:text-emerald-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal rounded-lg"
              aria-label="মেনু খুলুন"
              aria-expanded={isMobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "md:hidden bg-emerald-abyss/98 backdrop-blur-lg border-t border-gold-royal/20 overflow-hidden",
                isScrolled && "rounded-b-2xl -mx-4 px-4",
              )}
            >
              <nav aria-label="মোবাইল নেভিগেশন" className="px-4 py-5 space-y-2">
                {NAV_LINKS.map((link, i) => {
                  const active = isNavItemActive(link);
                  const linkClasses = cn(
                    "flex items-center min-h-[44px] text-lg transition-colors font-medium font-noto-bengali py-2 px-3.5 rounded-xl",
                    active
                      ? "bg-white/12 text-gold-glow font-bold"
                      : "text-ink-on-dark/95 hover:text-gold-glow hover:bg-white/5",
                  );
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => {
                          if (link.sectionId) setActiveSection(link.sectionId);
                          setIsMobileMenuOpen(false);
                        }}
                        className={linkClasses}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="pt-3">
                  <CTAButton href="/checkout" variant="luxe" fullWidth noShimmer>
                    ৳৩৬৯ — এখনই শুরু করুন
                  </CTAButton>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
