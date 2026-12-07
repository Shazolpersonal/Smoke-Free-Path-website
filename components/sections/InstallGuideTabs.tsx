"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, FileText, Smartphone } from "lucide-react";
import { EASE_LUXE } from "@/lib/motion";

type PlatformTab = "android" | "pwa-book" | "pdf";

function ScreenshotComingSoon({
  hint,
  aspect,
  children,
}: {
  hint: string;
  aspect: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={[
        aspect,
        "max-w-md mx-auto relative overflow-hidden",
        "rounded-xl border border-dashed border-emerald-deep/25",
        "bg-gradient-to-br from-emerald-deep/[0.04] via-white-pure to-gold-royal/[0.06]",
        "flex flex-col items-center justify-center gap-3 p-6 text-center",
      ].join(" ")}
      role="img"
      aria-label={`ছবি শীঘ্রই যোগ করা হবে — ${hint}`}
    >
      <div
        aria-hidden="true"
        className="w-12 h-12 rounded-full bg-emerald-deep/10 flex items-center justify-center text-emerald-deep"
      >
        {children}
      </div>
      <div>
        <p className="text-sm font-bold text-emerald-deep font-hind-siliguri">
          ছবি শীঘ্রই যোগ করা হবে
        </p>
        <span className="block text-xs sm:text-sm text-ink-muted font-noto-bengali mt-1 leading-[1.55]">
          {hint}
        </span>
      </div>
    </div>
  );
}

const PLATFORM_TABS: ReadonlyArray<{
  id: PlatformTab;
  label: string;
  icon: typeof Smartphone;
}> = [
  { id: "android", label: "Android অ্যাপ (৩টি APK)", icon: Smartphone },
  {
    id: "pwa-book",
    label: "অফলাইন বই ও অডিওবুক (iPhone • PC • Android)",
    icon: BookOpen,
  },
  { id: "pdf", label: "প্রিন্টেবল PDF ও ৪১ দিনের ডায়েরি", icon: FileText },
];

export function InstallGuideTabs() {
  const [activeTab, setActiveTab] = useState<PlatformTab>("android");

  return (
    <div className="space-y-10">
      {/* Animated Platform Tabs (layoutId) */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="প্ল্যাটফর্ম গাইড নির্বাচন"
          className="flex flex-col sm:inline-flex sm:flex-row sm:flex-wrap lg:flex-nowrap justify-center gap-1.5 p-1.5 rounded-2xl bg-cream-parchment/85 border border-gold-royal/25 shadow-luxe-sm w-full sm:w-auto max-w-full"
        >
          {PLATFORM_TABS.map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] w-full sm:w-auto px-3.5 xl:px-4 py-2.5 rounded-xl text-sm md:text-[15px] xl:text-base font-bold font-hind-siliguri transition-colors flex items-center justify-center text-center leading-snug gap-2 lg:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-royal ${
                  active ? "text-white-pure" : "text-ink-muted hover:text-emerald-deep"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="install-guide-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-emerald-deep shadow-sm"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10 shrink-0" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
        {activeTab === "android" && (
          <motion.div
            key="tab-android"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_LUXE }}
            className="space-y-8"
          >
            {/* Step 1 */}
            <div className="bg-white-pure p-6 sm:p-8 rounded-2xl border border-emerald-deep/12 shadow-luxe-sm">
              <h2 className="text-2xl font-bold text-emerald-deep mb-3 font-hind-siliguri">
                ধাপ ১: Unknown Sources অনুমতি চালু করুন
              </h2>
              <p className="text-charcoal/90 mb-6 font-noto-bengali text-base md:text-lg leading-[1.75]">
                যেহেতু অ্যাপগুলো সরাসরি ডাউনলোড করা APK ফাইল, তাই আপনার Android ফোনের সেটিংসে গিয়ে &quot;Install unknown apps&quot; বা &quot;Unknown sources&quot; অনুমতি চালু করে নিন।
              </p>
              <ScreenshotComingSoon
                aspect="aspect-video"
                hint="Settings → Apps → Special access → Install unknown apps"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </ScreenshotComingSoon>
            </div>

            {/* Step 2 */}
            <div className="bg-white-pure p-6 sm:p-8 rounded-2xl border border-emerald-deep/12 shadow-luxe-sm">
              <h2 className="text-2xl font-bold text-emerald-deep mb-3 font-hind-siliguri">
                ধাপ ২: ৩টি APK ফাইল ডাউনলোড করুন
              </h2>
              <p className="text-charcoal/90 mb-6 font-noto-bengali text-base md:text-lg leading-[1.75]">
                ইমেইলে দেওয়া Google Drive লিংক থেকে ৩টি Android অ্যাপ (মুহূর্ত ব্রেথ, পদক্ষেপ, ৩৬৯) ডাউনলোড করুন এবং প্রতিটি ফাইলে ট্যাপ করুন।
              </p>
              <ScreenshotComingSoon
                aspect="aspect-video"
                hint="ইমেইলের Google Drive লিংক → ৩টি APK ফাইল"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1" />
                  <path d="M12 4v12" />
                  <path d="M8 12l4 4 4-4" />
                </svg>
              </ScreenshotComingSoon>
            </div>

            {/* Step 3 */}
            <div className="bg-white-pure p-6 sm:p-8 rounded-2xl border border-emerald-deep/12 shadow-luxe-sm">
              <h2 className="text-2xl font-bold text-emerald-deep mb-3 font-hind-siliguri">
                ধাপ ৩: ইনস্টল করে ব্যবহার শুরু করুন
              </h2>
              <p className="text-charcoal/90 mb-6 font-noto-bengali text-base md:text-lg leading-[1.75]">
                &quot;Install&quot; বাটনে ট্যাপ করুন। ইনস্টল হয়ে গেলে &quot;Open&quot; চাপুন — ব্যস, সম্পূর্ণ অফলাইনে অ্যাপগুলো ব্যবহার শুরু করতে পারবেন!
              </p>
              <ScreenshotComingSoon
                aspect="aspect-[4/3]"
                hint="Install → Open → যাত্রা শুরু"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </ScreenshotComingSoon>
            </div>
          </motion.div>
        )}

        {activeTab === "pwa-book" && (
          <motion.div
            key="tab-pwa-book"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_LUXE }}
            className="bg-white-pure p-6 sm:p-8 md:p-10 rounded-3xl border border-emerald-deep/20 shadow-luxe-md space-y-6"
          >
            <h2 className="text-2xl font-bold text-emerald-deep font-hind-siliguri leading-snug">
              অফলাইন ইন্টারঅ্যাক্টিভ বই ও ১৬৩ MB বাংলা অডিওবুক (iPhone • Android • PC)
            </h2>
            <p className="text-charcoal/90 font-noto-bengali text-base md:text-lg leading-[1.75]">
              এই বইটি যেকোনো ডিভাইসের আধুনিক ব্রাউজারে (Safari, Chrome, Edge) ইন্টারনেট ছাড়াই একটি পূর্ণাঙ্গ অ্যাপের মতো কাজ করে।
            </p>
            <ol className="space-y-4 text-charcoal/90 font-noto-bengali text-base md:text-lg leading-[1.75]">
              <li className="p-5 rounded-xl bg-cream-parchment/55 border border-emerald-deep/12">
                <strong>১. ফোল্ডার আনজিপ (Extract) করুন:</strong> Google Drive থেকে পাওয়া বইয়ের ZIP ফাইলটি ফোনে (Files অ্যাপ বা ZArchiver) বা কম্পিউটারে আনজিপ করুন। খেয়াল রাখবেন যেন <code>Dhoa_Mukto_Path_Book.html</code> ও <code>audio/</code> ফোল্ডার একই ফোল্ডারে পাশাপাশি থাকে।
              </li>
              <li className="p-5 rounded-xl bg-cream-parchment/55 border border-emerald-deep/12">
                <strong>২. ব্রাউজারে খুলুন:</strong> <code>Dhoa_Mukto_Path_Book.html</code> ফাইলে ট্যাপ বা ডাবল-ক্লিক করে Chrome বা Safari দিয়ে খুলুন। সাথে সাথেই ১৫ অধ্যায়, লাইট/ডার্ক/সেপিয়া মোড, ৩-৬-৯ ডায়েরি, SOS ঘড়ি এবং সম্পূর্ণ ১৬৩ MB বাংলা অডিওবুক (৩১টি ট্র্যাক) অফলাইনে চলবে।
              </li>
              <li className="p-5 rounded-xl bg-cream-parchment/55 border border-emerald-deep/12">
                <strong>৩. হোম স্ক্রিনে শর্টকাট যোগ করুন:</strong> Android Chrome মেনু বা iPhone Safari Share মেনু থেকে <em>Add to Home Screen</em> বেছে নিলে এটি ফোনে ঠিক একটি অ্যাপের আইকনের মতো হয়ে থাকবে।
              </li>
            </ol>
          </motion.div>
        )}

        {activeTab === "pdf" && (
          <motion.div
            key="tab-pdf"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_LUXE }}
            className="bg-white-pure p-6 sm:p-8 md:p-10 rounded-3xl border border-gold-royal/30 shadow-luxe-md space-y-6"
          >
            <h2 className="text-2xl font-bold text-emerald-deep font-hind-siliguri leading-snug">
              প্রিন্টেবল PDF বই ও ৪১ দিনের ৩-৬-৯ ওয়ার্কবুক ব্যবহার নির্দেশিকা
            </h2>
            <p className="text-charcoal/90 font-noto-bengali text-base md:text-lg leading-[1.75]">
              যারা স্ক্রিনের বাইরে কাগজে-কলমে প্রতিদিন ৩-৬-৯ ও ৪১ দিনের হিসাব লিখতে পছন্দ করেন, তাঁদের জন্য Google Drive ফোল্ডারে প্রিন্ট-রেডি PDF (৮.৩৬ MB) দেওয়া আছে।
            </p>
            <ul className="space-y-4 text-charcoal/90 font-noto-bengali text-base md:text-lg leading-[1.75]">
              <li className="p-5 rounded-xl bg-cream-parchment/55 border border-gold-royal/25">
                <strong>• মোবাইল বা ট্যাব রিডিং:</strong> যেকোনো PDF রিডার (Google Drive PDF Viewer, Adobe Acrobat, Apple Books)-এ সরাসরি খুলে পড়তে পারবেন।
              </li>
              <li className="p-5 rounded-xl bg-cream-parchment/55 border border-gold-royal/25">
                <strong>• প্রিন্ট করে খাতা তৈরি:</strong> অধ্যায় ১৩-এর ৪১ দিনের ৩-৬-৯ ডায়েরি পাতাগুলো A4 কাগজে প্রিন্ট করে ফোনের পাশাপাশি টেবিলে রেখে লিখতে পারবেন — হাতে লিখে রাখলে মনের প্রতিজ্ঞা আরও দৃঢ় হয়।
              </li>
            </ul>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
