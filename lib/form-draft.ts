"use client";

/**
 * ফর্মের খসড়া ব্রাউজারে সাময়িক রাখা — বিকাশ/নগদ অ্যাপে গিয়ে ফিরলে
 * বা পেজ reload হলে লেখা তথ্য (TrxIDসহ) হারাবে না। অর্ডার সফল হলে
 * clearFormDraft দিয়ে মুছে ফেলতে হবে। তথ্য শুধু নিজের ডিভাইসেই থাকে।
 */

import { useEffect, useRef } from "react";
import type { FieldValues, UseFormReset, UseFormWatch } from "react-hook-form";

export function clearFormDraft(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage failures.
  }
}

export function useFormDraft<T extends FieldValues>(
  key: string,
  watch: UseFormWatch<T>,
  reset: UseFormReset<T>,
  defaults: T
): void {
  const loaded = useRef(false);

  // প্রথমবার: আগের খসড়া থাকলে ফর্মে বসানো।
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const draft = JSON.parse(raw) as Partial<T>;
        reset({ ...defaults, ...draft });
      }
    } catch {
      // Ignore broken drafts.
    }
    loaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // লেখা বদলালেই খসড়া হালনাগাদ।
  useEffect(() => {
    const sub = watch((values) => {
      if (!loaded.current) return;
      try {
        window.localStorage.setItem(key, JSON.stringify(values));
      } catch {
        // Ignore storage failures.
      }
    });
    return () => sub.unsubscribe();
  }, [key, watch]);
}
