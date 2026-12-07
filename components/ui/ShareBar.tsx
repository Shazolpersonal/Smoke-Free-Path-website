"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ShareBarProps {
  url: string;
  message: string;
  platforms?: ("whatsapp" | "facebook" | "copy")[];
  /** Surface tone where the bar is rendered (default "light"). */
  tone?: "light" | "dark";
  className?: string;
}

export function ShareBar({
  url,
  message,
  platforms = ["whatsapp", "facebook", "copy"],
  tone = "light",
  className,
}: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`${message}\n\n${url}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleFacebook = () => {
    const shareUrl = encodeURIComponent(url);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silent fail - clipboard API might not be available
    }
  };

  return (
    <div
      className={cn("flex items-center gap-3 flex-wrap", className)}
      role="group"
      aria-label="শেয়ার করুন"
    >
      <span
        className={cn(
          "text-sm font-semibold font-hind-siliguri",
          tone === "dark" ? "text-ink-on-dark-muted" : "text-ink-muted",
        )}
      >
        শেয়ার করুন:
      </span>

      {platforms.includes("whatsapp") && (
        <motion.button
          type="button"
          onClick={handleWhatsApp}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg font-hind-siliguri",
            "bg-[#0F7A6E] text-white-pure font-semibold text-sm",
            "hover:bg-[#0B5F56] transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-[#34D399] focus:ring-offset-2",
          )}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-label="WhatsApp এ শেয়ার করুন"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          WhatsApp
        </motion.button>
      )}

      {platforms.includes("facebook") && (
        <motion.button
          type="button"
          onClick={handleFacebook}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg font-hind-siliguri",
            "bg-[#1558B0] text-white-pure font-semibold text-sm",
            "hover:bg-[#11468E] transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-[#60A5FA] focus:ring-offset-2",
          )}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Facebook এ শেয়ার করুন"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebook
        </motion.button>
      )}

      {platforms.includes("copy") && (
        <motion.button
          type="button"
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg font-hind-siliguri font-semibold text-sm transition-colors",
            tone === "dark"
              ? "bg-white-pure/12 text-white-pure border border-white-pure/20 hover:bg-white-pure/20 focus:outline-none focus:ring-2 focus:ring-gold-glow focus:ring-offset-2 focus:ring-offset-emerald-abyss"
              : "bg-charcoal/10 text-charcoal border border-charcoal/15 hover:bg-charcoal/15 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2",
          )}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-live="polite"
        >
          {copied ? (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              কপি হয়েছে!
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              লিংক কপি
            </>
          )}
        </motion.button>
      )}
    </div>
  );
}
