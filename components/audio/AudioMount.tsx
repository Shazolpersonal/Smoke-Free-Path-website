"use client";

/**
 * AudioMount — renders the audio player surfaces, but ONLY after the
 * visitor has explicitly started listening.
 *
 * Per Shazol's instruction (2026-12-10), entering the website must not
 * prompt anyone to play the "আব্বার কথা" narration: no modal, no
 * floating pill, on any page. The SkipPill / MemorialModal prompt
 * surfaces are therefore not mounted here at all, and AudioProvider's
 * default uiMode is "hidden".
 *
 * MiniPlayer / ExpandedPlayer are kept (dormant) so that if an
 * intentional in-page "listen" button is added later and calls
 * startListening(), the visitor still gets playback controls. Until
 * then uiMode never leaves "hidden", these dynamic chunks are never
 * downloaded, and nothing audio-related is shown on entry. The audio
 * file and the <audio> element (preload="none", in AudioProvider)
 * remain in place, untouched.
 *
 * Also handles the global completion side-effects (only reachable after
 * a full intentional listen):
 *   1. highlights the price section with a gentle gold/emerald glow,
 *   2. smooth-scrolls to it,
 *   3. shows an 8-second thank-you toast.
 */

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AUDIO_CONFIG, A11Y_TEXT } from "./audio-config";
import { useAudioPlayer } from "./AudioProvider";

/** `ssr: false` — these components read `window` inside effects. */
const MiniPlayer = dynamic(
  () => import("./MiniPlayer").then((m) => m.MiniPlayer),
  { ssr: false }
);
const ExpandedPlayer = dynamic(
  () => import("./ExpandedPlayer").then((m) => m.ExpandedPlayer),
  { ssr: false }
);

export function AudioMount() {
  const [toast, setToast] = useState<string | null>(null);
  const { uiMode } = useAudioPlayer();

  // Listen for the custom completion event dispatched by AudioProvider.
  useEffect(() => {
    function onCompleted() {
      if (typeof document === "undefined") return;
      const el =
        document.getElementById(AUDIO_CONFIG.scrollTargetIdPrimary) ||
        document.getElementById(AUDIO_CONFIG.scrollTargetIdFallback);
      if (el) {
        el.classList.add("sfp-audio-completion-highlight");
        window.setTimeout(() => {
          el.classList.remove("sfp-audio-completion-highlight");
        }, 2400);
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 350);
      }
      setToast(A11Y_TEXT.completionToast);
      window.setTimeout(() => setToast(null), AUDIO_CONFIG.completionToastMs);
    }
    window.addEventListener("sfp:audio-completed", onCompleted as EventListener);
    return () =>
      window.removeEventListener("sfp:audio-completed", onCompleted as EventListener);
  }, []);

  // No entry prompt: "hidden" (the default), "pill" and "modal" render
  // no floating surface at all. Controls appear only in the "mini" /
  // "expanded" modes, which are reached solely via an explicit
  // startListening() call from an intentional in-page button.
  const showControls = uiMode === "mini" || uiMode === "expanded";

  return (
    <>
      {showControls && (
        <>
          <MiniPlayer />
          <ExpandedPlayer />
        </>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-[110] px-5 py-3 rounded-full bg-[#0F5132] text-[#FAFAF7] font-hind-siliguri text-sm shadow-2xl border border-[#D4A017]/40 sfp-audio-toast-in"
          data-testid="sfp-audio-completion-toast"
        >
          {toast}
        </div>
      )}
    </>
  );
}
