"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CopyNumberButton, IslamicQuote } from "@/components/ui";
import { copyBn } from "@/content";
import { submitOrder } from "@/lib/order";
import { clearFormDraft, useFormDraft } from "@/lib/form-draft";
import {
  BKASH_NUMBER,
  NAGAD_NUMBER,
  BUNDLE_PRICE,
  ORIGINAL_PRICE,
  CUSTOMER_LIMIT,
  PAYMENT_ACCOUNT_NAME,
  WHATSAPP_NUMBER,
  formatBdPhoneDisplay,
  normalizeBdPhone,
  toIntlBdPhone,
} from "@/lib/config";

const whatsappHelpUrl = `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(
  "আসসালামু আলাইকুম, ধোঁয়া-মুক্ত পথ উপহার অর্ডার নিয়ে একটু সাহায্য দরকার।"
)}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
import { toBnNumberString } from "@/components/ui/MotionPrimitives";

const giftSchema = z
  .object({
    name: z.string().trim().min(2, "নাম অন্তত ২ অক্ষরের হতে হবে"),
    // ডেলিভারি WhatsApp ও ইমেইল দুটোতেই — দুটি ইমেইলই ঐচ্ছিক, দিলে ফরম্যাট যাচাই হয়।
    email: z.string().trim(),
    phone: z
      .string()
      .transform(normalizeBdPhone)
      .pipe(
        z
          .string()
          .regex(/^01[3-9]\d{8}$/, "সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678)")
      ),
    recipientName: z.string().trim().min(2, "প্রাপকের নাম দিন"),
    recipientEmail: z.string().trim(),
    message: z.string().max(500, "মেসেজ ৫০০ অক্ষরের মধ্যে হতে হবে").optional(),
    deliveryMethod: z.enum(["email", "whatsapp"]),
    trxId: z
      .string()
      .trim()
      .min(5, "সঠিক ট্রানজেকশন আইডি দিন")
      .transform((v) => v.toUpperCase()),
    purpose: z.literal("gift"),
  })
  .superRefine((data, ctx) => {
    const checkEmail = (
      value: string,
      path: "email" | "recipientEmail",
      message: string
    ) => {
      // ইমেইল না দিলে আটকাবে না — লিংক ক্রেতার WhatsApp-এ যাবেই।
      if (value && !EMAIL_RE.test(value)) {
        ctx.addIssue({ code: "custom", path: [path], message });
      }
    };
    checkEmail(data.email, "email", "সঠিক ইমেইল ঠিকানা দিন");
    checkEmail(
      data.recipientEmail,
      "recipientEmail",
      "প্রাপকের সঠিক ইমেইল ঠিকানা দিন"
    );
  });

type GiftFormInput = z.input<typeof giftSchema>;
type GiftFormValues = z.output<typeof giftSchema>;

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string; orderId?: string }
  | {
      kind: "fallback";
      message: string;
      mailtoUrl?: string;
      whatsappUrl?: string;
    }
  | { kind: "error"; message: string };

export default function GiftPage() {
  const [paymentMethod, setPaymentMethod] = useState<"bkash" | "nagad">("bkash");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  // ফলাফলের বার্তা এলে সেখানে স্ক্রল করে নিয়ে যাওয়া।
  useEffect(() => {
    if (status.kind !== "idle" && status.kind !== "submitting") {
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<GiftFormInput, unknown, GiftFormValues>({
    resolver: zodResolver(giftSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      recipientName: "",
      recipientEmail: "",
      message: "",
      deliveryMethod: "whatsapp",
      trxId: "",
      purpose: "gift",
    },
  });

  useFormDraft("sfp_gift_draft", watch, reset, {
    name: "",
    email: "",
    phone: "",
    recipientName: "",
    recipientEmail: "",
    message: "",
    deliveryMethod: "whatsapp" as const,
    trxId: "",
    purpose: "gift" as const,
  });

  // checkout থেকে এলে লেখা তথ্য সঙ্গে আনা: শুধু খালি ঘর পূরণ হয়,
  // উপহার পেজের নিজের খসড়ায় লেখা থাকলে তা ছোঁয়া হয় না।
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("sfp_checkout_draft");
      if (!raw) return;
      const draft = JSON.parse(raw) as Record<string, unknown>;
      const fields = ["name", "email", "phone", "trxId"] as const;
      for (const field of fields) {
        const value = draft[field];
        if (typeof value === "string" && value && !getValues(field)) {
          setValue(field, value);
        }
      }
    } catch {
      // Ignore broken drafts.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const watchedRecipientName = useWatch({
    control,
    name: "recipientName",
  });

  const watchedMessage = useWatch({
    control,
    name: "message",
  });

  const onSubmit = async (data: GiftFormValues) => {
    if (status.kind === "submitting" || status.kind === "success") return;

    setStatus({ kind: "submitting" });
    try {
      const res = await submitOrder({
        ...data,
        // ডেলিভারি দুটো মাধ্যমেই; পুরোনো খসড়ায় "email" থাকলেও
        // লিংক ক্রেতার WhatsApp-এ যাবেই, ইমেইল থাকলে সেখানেও।
        deliveryMethod: "whatsapp",
        email: data.email || undefined,
        recipientEmail: data.recipientEmail || undefined,
        paymentMethod,
      });
      if (res.ok) {
        // সার্ভারে সত্যিই পৌঁছেছে — তবেই ফর্ম লক ও খসড়া মোছা।
        setStatus({ kind: "success", message: res.message, orderId: res.id });
        reset({ purpose: "gift", deliveryMethod: "whatsapp" });
        clearFormDraft("sfp_gift_draft");
      } else {
        // সার্ভারে পৌঁছায়নি: ফর্ম ও খসড়া অক্ষত, WhatsApp/মেইলে
        // বিবরণ পাঠানোর বিকল্প দেখানো হয় যাতে অর্ডার হারিয়ে না যায়।
        setStatus({
          kind: "fallback",
          message: res.message,
          mailtoUrl: res.mailtoUrl,
          whatsappUrl: res.whatsappUrl,
        });
      }
    } catch (err) {
      console.error("[gift] submit failed", err);
      setStatus({
        kind: "error",
        message:
          "নেটওয়ার্ক সমস্যা হয়েছে। আপনার ইন্টারনেট সংযোগ চেক করে আবার চেষ্টা করুন।",
      });
    }
  };

  const recipientName = watchedRecipientName || "[প্রাপকের নাম]";
  const customMessage = watchedMessage || "ধূমপান ছাড়ার এই যাত্রায় আমি তোমার পাশে আছি।";
  const activeNumber = paymentMethod === "bkash" ? BKASH_NUMBER : NAGAD_NUMBER;
  const busy = status.kind === "submitting" || isSubmitting;
  const locked = status.kind === "success";

  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white-pure rounded-3xl shadow-luxe-lg overflow-hidden border border-gold-royal/30">
        <div className="bg-[linear-gradient(135deg,var(--color-gold-glow)_0%,var(--color-gold-royal)_55%,var(--color-gold-soft)_100%)] text-charcoal p-8 md:p-12 text-center relative border-b border-gold-royal/30">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-hind-siliguri relative z-10 leading-snug">
            প্রিয়জনকে উপহার দিন 🎁
          </h1>
          <p className="text-base md:text-lg text-charcoal/90 font-noto-bengali leading-relaxed relative z-10 max-w-xl mx-auto">
            আপনার এই উপহার হতে পারে সদকায়ে জারিয়া — ৩টি অ্যাপ, ১৩টি অধ্যায়ের ৪১ দিনের বই, ৩২টি অডিও ও PDF সহ{" "}
            <span className="line-through opacity-75">৳{toBnNumberString(ORIGINAL_PRICE, false)}</span>{" "}
            <strong>৳{toBnNumberString(BUNDLE_PRICE, false)}</strong> (প্রথম {toBnNumberString(CUSTOMER_LIMIT)} জনের জন্য)।
          </p>
        </div>

        <div className="p-6 sm:p-8 md:p-12">
          <p className="mb-8 rounded-xl border border-gold-royal/30 bg-gold-royal/10 px-4 py-3 text-center text-sm sm:text-base font-noto-bengali text-charcoal/90 leading-relaxed">
            ডাউনলোড লিংক <strong>WhatsApp-এ আপনার কাছে</strong> আসবে — সেখান থেকে প্রিয়জনকে পাঠিয়ে দেবেন; প্রাপকের ইমেইল দিলে <strong>তাঁর ইমেইলেও সরাসরি</strong> যাবে।
          </p>

          {/* Status banners */}
          {status.kind === "success" && (
            <div
              ref={statusRef}
              role="status"
              aria-live="polite"
              className="mb-8 rounded-2xl border-2 border-gold-royal bg-gold-royal/10 p-6 text-center"
            >
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold-royal/20 text-gold-bronze">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="mb-2 text-2xl font-bold text-charcoal font-hind-siliguri">
                উপহারের অর্ডার পৌঁছেছে 🎁
              </h2>
              <p className="mb-4 text-base text-charcoal/90 font-noto-bengali leading-relaxed">
                {status.message}
              </p>
              {status.orderId && (
                <p className="mb-4 text-xs font-mono text-ink-muted">
                  Order ID: {status.orderId}
                </p>
              )}
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
                <Link
                  href="/thank-you/?gift=1"
                  className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-emerald-deep px-6 py-3 font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright hover:shadow-luxe-md hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  পরবর্তী ধাপ দেখুন →
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center min-h-[44px] rounded-xl border-2 border-emerald-deep/25 px-6 py-3 font-bold font-hind-siliguri text-charcoal transition-all hover:border-emerald-deep hover:text-emerald-deep"
                >
                  হোমে ফিরে যান
                </Link>
              </div>
            </div>
          )}

          {status.kind === "error" && (
            <div
              ref={statusRef}
              role="alert"
              aria-live="assertive"
              className="mb-8 rounded-2xl border-2 border-red-alert bg-red-alert/5 p-5 text-center"
            >
              <p className="font-bold text-base text-red-alert font-noto-bengali">
                ⚠️ {status.message}
              </p>
              <button
                type="button"
                onClick={() => setStatus({ kind: "idle" })}
                className="mt-3 inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-bold font-hind-siliguri text-emerald-deep underline hover:text-emerald-bright"
              >
                বন্ধ করুন
              </button>
            </div>
          )}

          {status.kind === "fallback" && (
            <div
              ref={statusRef}
              role="alert"
              aria-live="assertive"
              className="mb-8 rounded-2xl border-2 border-gold-royal bg-gold-royal/10 p-6 text-center"
            >
              <h2 className="mb-2 text-2xl font-bold text-charcoal font-hind-siliguri">
                উপহারের অর্ডারটি এখনো পৌঁছায়নি
              </h2>
              <p className="mb-4 text-base text-charcoal/90 font-noto-bengali leading-relaxed">
                {status.message}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
                {status.whatsappUrl && (
                  <a
                    href={status.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-emerald-deep px-6 py-3 font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright hover:shadow-luxe-md hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    WhatsApp-এ অর্ডারের বিবরণ পাঠান
                  </a>
                )}
                {status.mailtoUrl && (
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center justify-center min-h-[44px] rounded-xl border-2 border-emerald-deep/25 px-6 py-3 font-bold font-hind-siliguri text-charcoal transition-all hover:border-emerald-deep hover:text-emerald-deep"
                  >
                    মেইলে অর্ডারের বিবরণ পাঠান
                  </a>
                )}
              </div>
              <p className="mt-4 text-sm text-ink-muted font-noto-bengali leading-relaxed">
                অথবা নিচের ফর্ম থেকেই আবার “উপহার পাঠান” চাপ দিয়ে চেষ্টা করুন — আপনার লেখা তথ্য রয়ে গেছে।
              </p>
            </div>
          )}

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className={`space-y-10 ${locked ? "opacity-50 pointer-events-none" : ""}`}
          >
            {/* 1. Basic Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-emerald-deep font-hind-siliguri border-b border-emerald-deep/12 pb-3">
                ১. আপনার তথ্য
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    আপনার নাম
                  </label>
                  <input
                    id="name"
                    {...register("name")}
                    disabled={busy}
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.name
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="আপনার পুরো নাম"
                    autoComplete="name"
                    enterKeyHint="next"
                  />
                  {errors.name && (
                    <p id="name-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    মোবাইল / WhatsApp নম্বর
                  </label>
                  <input
                    id="phone"
                    {...register("phone")}
                    disabled={busy}
                    aria-invalid={errors.phone ? "true" : "false"}
                    aria-describedby={errors.phone ? "phone-error phone-help" : "phone-help"}
                    className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.phone
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="01XXXXXXXXX"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    enterKeyHint="next"
                  />
                  <p id="phone-help" className="text-sm text-ink-muted mt-1.5 font-noto-bengali leading-relaxed">
                    এই নম্বরে শুধু প্রাপ্তির খবর ও ডেলিভারি যাবে।
                  </p>
                  {errors.phone && (
                    <p id="phone-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.phone.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    ইমেইল ঠিকানা (ঐচ্ছিক — ইমেইলেও পেতে চাইলে লিখুন)
                  </label>
                  <input
                    id="email"
                    {...register("email")}
                    disabled={busy}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.email
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="example@email.com"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    enterKeyHint="next"
                  />
                  {errors.email && (
                    <p id="email-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="mt-4 p-5 bg-cream-parchment/55 rounded-2xl border border-emerald-deep/12">
                <p className="text-base font-semibold text-charcoal mb-1.5 font-hind-siliguri">
                  ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে
                </p>
                <p className="text-sm text-ink-muted font-noto-bengali leading-relaxed">
                  বেছে নিতে হবে না — অর্ডার এই পেজ থেকেই জমা হবে, লিংক আপনার WhatsApp-এ আসবেই (সেখান থেকে প্রিয়জনকে পাঠাবেন); আপনার বা প্রাপকের ইমেইল দিলে সেখানেও যাবে। ইমেইল না দিলেও অর্ডার আটকাবে না।
                </p>
              </div>
            </div>

            {/* 2. Recipient Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-emerald-deep font-hind-siliguri border-b border-emerald-deep/12 pb-3">
                ২. প্রাপকের তথ্য
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="recipientName" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    প্রাপকের নাম
                  </label>
                  <input
                    id="recipientName"
                    {...register("recipientName")}
                    disabled={busy}
                    aria-invalid={errors.recipientName ? "true" : "false"}
                    aria-describedby={errors.recipientName ? "recipientName-error" : undefined}
                    className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.recipientName
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="যার জন্য পাঠাচ্ছেন"
                    autoComplete="off"
                    enterKeyHint="next"
                  />
                  {errors.recipientName && (
                    <p id="recipientName-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.recipientName.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="recipientEmail" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    প্রাপকের ইমেইল (ঐচ্ছিক — প্রাপককে সরাসরি ইমেইলে পাঠাতে চাইলে লিখুন)
                  </label>
                  <input
                    id="recipientEmail"
                    {...register("recipientEmail")}
                    disabled={busy}
                    aria-invalid={errors.recipientEmail ? "true" : "false"}
                    aria-describedby={errors.recipientEmail ? "recipientEmail-error" : undefined}
                    className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.recipientEmail
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="প্রাপকের ইমেইল ঠিকানা"
                    type="email"
                    autoComplete="off"
                    inputMode="email"
                    enterKeyHint="next"
                  />
                  {errors.recipientEmail && (
                    <p id="recipientEmail-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.recipientEmail.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="message" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    বিশেষ বার্তা (ঐচ্ছিক)
                  </label>
                  <textarea
                    id="message"
                    {...register("message")}
                    disabled={busy}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.message
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all min-h-[110px] disabled:cursor-not-allowed`}
                    placeholder="প্রিয়জনকে উৎসাহ দিতে কিছু লিখুন..."
                  />
                  {errors.message && (
                    <p id="message-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.message.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Preview Section */}
            <div className="bg-cream-parchment/70 p-6 rounded-2xl border border-gold-royal/25">
              <h3 className="text-sm font-bold text-ink-muted mb-4 font-hind-siliguri">
                উপহার বার্তার প্রিভিউ
              </h3>
              <div className="bg-white-pure p-6 rounded-xl border border-emerald-deep/12 shadow-luxe-sm">
                <p className="text-lg font-bold text-charcoal mb-4 font-hind-siliguri">প্রিয় {recipientName},</p>
                <p className="text-base text-charcoal/90 mb-4 italic border-l-4 border-gold-royal pl-4 font-noto-bengali leading-relaxed">
                  {customMessage}
                </p>
                <p className="text-base text-charcoal/90 font-noto-bengali leading-relaxed">
                  আপনার জন্য ৩টি অ্যাপ এবং ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, অডিওবুক ও PDF-এর সম্পূর্ণ বান্ডেল উপহার হিসেবে পাঠানো হবে। নিচের লিংকে ক্লিক করে ডাউনলোড করুন।
                </p>
              </div>
            </div>

            {/* পেমেন্টের আগে আস্থার বাক্স — রিফান্ড, প্রাপ্তির খবর, ডেলিভারি */}
            <div className="rounded-2xl border border-emerald-deep/20 bg-emerald-deep/5 px-5 py-4 text-base text-charcoal/90 font-noto-bengali leading-[1.75]">
              নিশ্চিন্তে পেমেন্ট করুন: অর্ডার পৌঁছালে <strong>সজল নিজে আপনার WhatsApp-এ প্রাপ্তির খবর দেবেন</strong>; যাচাইয়ের পর <strong>সাধারণত ৬ ঘণ্টায় লিংক আপনার WhatsApp-এ যাবে</strong> (ইমেইল দিলে সেখানেও); আর <strong>৪১ দিন মেনে চলেও কাজ না হলে ৩টি কারণ লিখলেই টাকা ফেরত</strong>।
            </div>

            {/* 3. Payment */}
            <div className="space-y-6 pt-4">
              <h2 className="text-2xl font-bold text-emerald-deep font-hind-siliguri border-b border-emerald-deep/12 pb-3">
                ৩. পেমেন্ট করুন
              </h2>
              <p className="text-base text-charcoal/90 font-noto-bengali leading-relaxed">
                নিশ্চিন্তে পেমেন্ট অ্যাপে যান — আপনার লেখা তথ্য এই পেজে সংরক্ষিত থাকবে, ফিরে এলেও হারাবে না। কোথাও আটকে গেলে{" "}
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-2 font-bold font-hind-siliguri text-emerald-deep underline hover:text-emerald-bright"
                >
                  WhatsApp-এ সাহায্য নিন
                </a>
              </p>
              <div className="flex gap-3 p-1.5 rounded-2xl bg-cream-parchment/80 border border-emerald-deep/12 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("bkash")}
                  disabled={busy}
                  aria-pressed={paymentMethod === "bkash"}
                  className={`relative flex-1 min-h-[48px] py-3 rounded-xl font-bold text-base font-hind-siliguri transition-colors disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B80D58] focus-visible:ring-offset-2 ${
                    paymentMethod === "bkash"
                      ? "text-white-pure"
                      : "text-ink-muted hover:text-charcoal"
                  }`}
                >
                  {paymentMethod === "bkash" && (
                    <motion.span
                      layoutId="gift-pay-method"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#B80D58] shadow-luxe-md"
                    />
                  )}
                  <span className="relative z-10">bKash (বিকাশ)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("nagad")}
                  disabled={busy}
                  aria-pressed={paymentMethod === "nagad"}
                  className={`relative flex-1 min-h-[48px] py-3 rounded-xl font-bold text-base font-hind-siliguri transition-colors disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4161D] focus-visible:ring-offset-2 ${
                    paymentMethod === "nagad"
                      ? "text-white-pure"
                      : "text-ink-muted hover:text-charcoal"
                  }`}
                >
                  {paymentMethod === "nagad" && (
                    <motion.span
                      layoutId="gift-pay-method"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#C4161D] shadow-luxe-md"
                    />
                  )}
                  <span className="relative z-10">Nagad (নগদ)</span>
                </button>
              </div>
              <div className="bg-cream-parchment/60 p-6 md:p-8 rounded-2xl border border-emerald-deep/12">
                <ol className="space-y-4 font-noto-bengali text-base md:text-lg leading-[1.75] text-charcoal/90">
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-gold-bronze shrink-0">১.</span>
                    <span>আপনার {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} অ্যাপটি খুলুন এবং <strong>সেন্ড মানি (Send Money)</strong> বেছে নিন।</span>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-gold-bronze shrink-0">২.</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 my-1">
                        <strong
                          className="text-2xl font-inter font-bold tabular-nums select-all tracking-wide text-charcoal"
                          aria-label={`${paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} পার্সোনাল নম্বর ${activeNumber}`}
                        >
                          {formatBdPhoneDisplay(activeNumber)}
                        </strong>
                        <CopyNumberButton number={activeNumber} />
                      </div>

                      <p className="text-base font-noto-bengali text-charcoal/90">
                        অ্যাকাউন্টের নাম: <strong>{PAYMENT_ACCOUNT_NAME}</strong> — পাঠানোর আগে অ্যাপে এই নামটি মিলিয়ে নিন।
                      </p>
                      <span>
                        এই <strong>পার্সোনাল</strong> নম্বরে <strong>সেন্ড মানি (Send Money)</strong> করুন (ক্যাশ আউট নয়)।
                      </span>
                    </div>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-gold-bronze shrink-0">৩.</span>
                    <span>পরিমাণ লিখুন: <strong className="text-emerald-deep">৳{toBnNumberString(BUNDLE_PRICE, false)}</strong> — সেন্ড মানিতে অপারেটর অনুযায়ী আলাদা চার্জ কাটতে পারে, অ্যাপে মোট কত কাটবে দেখে নিন।</span>
                  </li>
                </ol>
              </div>
              <div>
                <label htmlFor="trxId" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                  Transaction ID (TrxID)
                </label>
                <input
                  id="trxId"
                  {...register("trxId")}
                  disabled={busy}
                  aria-invalid={errors.trxId ? "true" : "false"}
                  aria-describedby={errors.trxId ? "trxId-error trxId-help" : "trxId-help"}
                  className={`w-full scroll-mt-24 px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                    errors.trxId
                      ? "border-red-alert bg-red-alert/5"
                      : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                  } placeholder:text-ink-muted/75 placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all uppercase disabled:cursor-not-allowed`}
                  placeholder="যেমন: 9E5BXXXXXXXX"
                  autoComplete="off"
                  autoCapitalize="characters"
                  inputMode="text"
                  enterKeyHint="done"
                  spellCheck={false}
                />
                <p id="trxId-help" className="text-sm text-ink-muted mt-1.5 font-noto-bengali leading-relaxed">
                  পেমেন্ট সফল হলে {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} অ্যাপের হিস্ট্রি (History) বা নিশ্চিতকরণ SMS-এ TrxID পাবেন — হুবহু কপি করে এখানে বসান। ভুল TrxID লিখে ফেললেও চিন্তা নেই —{" "}
                  <a
                    href={whatsappHelpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block px-1 -mx-1 py-3 -my-3 font-bold font-hind-siliguri text-emerald-deep underline hover:text-emerald-bright"
                  >
                    WhatsApp-এ জানালেই
                  </a>{" "}
                  ঠিক করে নেওয়া যাবে।
                </p>
                {errors.trxId && (
                  <p id="trxId-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.trxId.message}</p>
                )}
              </div>
            </div>

            {/* 4. Submit */}
            <div className="pt-8 border-t border-emerald-deep/12 text-center space-y-4">
              <p className="text-base text-ink-muted font-noto-bengali leading-relaxed max-w-xl mx-auto">
                অর্ডার পৌঁছালে সজল নিজে আপনার WhatsApp-এ প্রাপ্তির খবর জানিয়ে দেবেন। পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ডাউনলোড লিংক আপনার WhatsApp-এ পাবেন — সেখান থেকে প্রিয়জনকে পাঠিয়ে দেবেন; প্রাপকের ইমেইল দিলে তাঁর কাছেও সরাসরি যাবে।
              </p>
              <p className="text-sm text-ink-muted font-noto-bengali leading-relaxed">
                অর্ডার করার আগে{" "}
                <Link
                  href="/policy/terms"
                  className="inline-block px-1 -mx-1 py-3 -my-3 text-emerald-deep font-bold underline hover:text-gold-bronze"
                >
                  শর্তাবলী
                </Link>{" "}
                ও{" "}
                <Link
                  href="/policy/refund"
                  className="inline-block px-1 -mx-1 py-3 -my-3 text-emerald-deep font-bold underline hover:text-gold-bronze"
                >
                  রিফান্ড পলিসি
                </Link>{" "}
                পড়ে নিন।
              </p>
              <button
                type="submit"
                disabled={busy || locked}
                aria-busy={busy}
                className={`w-full min-h-[52px] py-4 rounded-xl font-bold text-lg font-hind-siliguri transition-all active:scale-[0.98] ${
                  busy || locked
                    ? "bg-cream-deep text-ink-muted border border-gold-royal/25 cursor-not-allowed"
                    : "bg-gold-royal text-charcoal shadow-luxe-md hover:bg-gold-soft hover:shadow-gold-glow-soft hover:-translate-y-0.5"
                }`}
              >
                {busy ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    উপহার পাঠানো হচ্ছে...
                  </span>
                ) : (
                  "৳৩৬৯ পেমেন্টসহ উপহার পাঠান"
                )}
              </button>
              <p className="text-sm text-ink-muted font-noto-bengali leading-relaxed">
                কোনো সমস্যা হলে{" "}
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-3 font-bold font-hind-siliguri text-emerald-deep underline hover:text-emerald-bright"
                >
                  WhatsApp-এ সাহায্য নিন
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Religious Trust Section (moved from homepage) */}
      <section
        aria-labelledby="gift-islamic-heading"
        className="max-w-3xl mx-auto mt-12 rounded-3xl bg-white-pure/95 border border-gold-royal/30 p-6 sm:p-10 shadow-luxe-md text-center space-y-6"
      >
        <div className="flex justify-center">
          <span
            className="text-2xl text-gold-bronze font-amiri select-none"
            lang="ar"
            dir="rtl"
          >
            ﷽
          </span>
        </div>
        <h2
          id="gift-islamic-heading"
          className="text-2xl sm:text-3xl font-bold text-emerald-deep font-hind-siliguri leading-[1.3]"
        >
          {copyBn.islamic.heading}
        </h2>
        <IslamicQuote
          arabic={copyBn.islamic.arabicQuote}
          translation={copyBn.islamic.translation}
          source={copyBn.islamic.source}
        />
        <p className="text-base sm:text-lg text-charcoal/90 font-noto-bengali leading-[1.85] whitespace-pre-line max-w-[60ch] mx-auto text-left sm:text-center">
          {copyBn.islamic.body}
        </p>
      </section>
    </div>
  );
}
