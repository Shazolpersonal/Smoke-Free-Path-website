"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CopyNumberButton } from "@/components/ui";
import { submitOrder } from "@/lib/order";
import { clearFormDraft, useFormDraft } from "@/lib/form-draft";
import {
  BKASH_NUMBER,
  NAGAD_NUMBER,
  PAYMENT_ACCOUNT_NAME,
  WHATSAPP_NUMBER,
  formatBdPhoneDisplay,
  normalizeBdPhone,
  toIntlBdPhone,
} from "@/lib/config";

const whatsappHelpUrl = `https://wa.me/${toIntlBdPhone(WHATSAPP_NUMBER)}?text=${encodeURIComponent(
  "আসসালামু আলাইকুম, ধোঁয়া-মুক্ত পথ অর্ডার নিয়ে একটু সাহায্য দরকার।"
)}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "নাম অন্তত ২ অক্ষরের হতে হবে"),
    // WhatsApp ডেলিভারিতে ইমেইল ঐচ্ছিক — superRefine-এ যাচাই হয়।
    email: z.string().trim(),
    phone: z
      .string()
      .transform(normalizeBdPhone)
      .pipe(
        z
          .string()
          .regex(/^01[3-9]\d{8}$/, "সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678)")
      ),
    purpose: z.enum(["self", "gift"]),
    deliveryMethod: z.enum(["email", "whatsapp"]),
    trxId: z
      .string()
      .trim()
      .min(5, "সঠিক ট্রানজেকশন আইডি দিন")
      .transform((v) => v.toUpperCase()),
  })
  .superRefine((data, ctx) => {
    if (data.deliveryMethod === "email" && !EMAIL_RE.test(data.email)) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "সঠিক ইমেইল ঠিকানা দিন",
      });
    } else if (data.email && !EMAIL_RE.test(data.email)) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "সঠিক ইমেইল ঠিকানা দিন",
      });
    }
  });

type CheckoutFormInput = z.input<typeof checkoutSchema>;
type CheckoutFormValues = z.output<typeof checkoutSchema>;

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

export default function CheckoutPage() {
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
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormInput, unknown, CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      purpose: "self",
      deliveryMethod: "whatsapp",
      trxId: "",
    },
  });

  useFormDraft("sfp_checkout_draft", watch, reset, {
    name: "",
    email: "",
    phone: "",
    purpose: "self" as const,
    deliveryMethod: "whatsapp" as const,
    trxId: "",
  });

  const purpose = useWatch({
    control,
    name: "purpose",
    defaultValue: "self",
  });

  const deliveryMethod = useWatch({
    control,
    name: "deliveryMethod",
    defaultValue: "whatsapp",
  });

  const onSubmit = async (data: CheckoutFormValues) => {
    // Guard against double-submission while a request is in flight.
    if (status.kind === "submitting" || status.kind === "success") return;

    setStatus({ kind: "submitting" });
    try {
      const res = await submitOrder({
        ...data,
        email: data.email || undefined,
        paymentMethod,
      });
      if (res.ok) {
        // সার্ভারে সত্যিই পৌঁছেছে — তবেই ফর্ম লক ও খসড়া মোছা।
        setStatus({ kind: "success", message: res.message, orderId: res.id });
        reset();
        clearFormDraft("sfp_checkout_draft");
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
      console.error("[checkout] submit failed", err);
      setStatus({
        kind: "error",
        message:
          "নেটওয়ার্ক সমস্যা হয়েছে। আপনার ইন্টারনেট সংযোগ চেক করে আবার চেষ্টা করুন।",
      });
    }
  };

  const isGift = purpose === "gift";
  const activeNumber = paymentMethod === "bkash" ? BKASH_NUMBER : NAGAD_NUMBER;
  const busy = status.kind === "submitting" || isSubmitting;
  const locked = status.kind === "success";

  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white-pure rounded-3xl shadow-luxe-lg overflow-hidden border border-gold-royal/25">
        <div className="bg-[linear-gradient(135deg,var(--color-emerald-abyss)_0%,var(--color-emerald-night)_100%)] text-ink-on-dark p-8 md:p-12 text-center relative border-b border-gold-royal/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,160,23,0.14),transparent_60%)] pointer-events-none" />
          <h1 className="text-3xl md:text-4xl font-bold mb-3 font-hind-siliguri text-ink-on-dark relative z-10 leading-snug">
            নিরাপদ চেকআউট
          </h1>
          <p className="text-base md:text-lg text-ink-on-dark-muted font-noto-bengali leading-relaxed relative z-10 max-w-xl mx-auto">
            ৩টি অ্যাপ, ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, ১৬৩ MB অডিওবুক ও PDF — একত্রে মাত্র ৳৩৬৯ (নিয়মিত দাম ৳৯৬৩, প্রথম ১,৮০০ জনের জন্য)।
          </p>
        </div>

        <div className="p-6 sm:p-8 md:p-12">
          {/* Bundle Contents Summary */}
          <div className="mb-8 rounded-2xl border border-emerald-deep/15 bg-cream-parchment/70 p-5 md:p-6">
            <p className="text-base font-bold text-emerald-deep font-hind-siliguri leading-[1.65] mb-3">
              এই ৳৩৬৯ বান্ডেলে যা যা পাচ্ছেন (একবার পেমেন্ট, সারাজীবনের অ্যাক্সেস):
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-base text-charcoal/90 font-noto-bengali leading-relaxed">
              <li>✅ ৩টি Android অ্যাপ (মুহূর্ত ব্রেথ, ৩৬৯ ধোঁয়া-মুক্ত পথ, পদক্ষেপ ধোঁয়া-মুক্ত পথ)</li>
              <li>✅ ১৩টি অধ্যায়ের অফলাইন ইন্টারঅ্যাক্টিভ বই (HTML PWA)</li>
              <li>✅ ৩২টি বাংলা অডিও ট্র্যাক (অডিওবুক + শ্বাস ও SOS গাইড)</li>
              <li>✅ প্রিন্টেবল PDF + ৪১ দিনের ৩-৬-৯ ডায়েরি ও ওয়ার্কবুক</li>
            </ul>
          </div>
          {/* Global status banners (appear above the form) */}
          {status.kind === "success" && (
            <div
              ref={statusRef}
              role="status"
              aria-live="polite"
              className="mb-8 rounded-2xl border-2 border-emerald-deep bg-emerald-deep/5 p-6 text-center"
            >
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-deep/15 text-emerald-deep">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="mb-2 text-2xl font-bold text-emerald-deep font-hind-siliguri">
                অর্ডার পৌঁছেছে ✨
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
                  href="/thank-you"
                  className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-emerald-deep px-6 py-3 font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright hover:shadow-luxe-md hover:-translate-y-0.5"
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
                অর্ডারটি এখনো পৌঁছায়নি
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
                    className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-emerald-deep px-6 py-3 font-bold font-hind-siliguri text-white-pure transition-all hover:bg-emerald-bright hover:shadow-luxe-md hover:-translate-y-0.5"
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
                অথবা নিচের ফর্ম থেকেই আবার “অর্ডার নিশ্চিত করুন” চাপ দিয়ে চেষ্টা করুন — আপনার লেখা তথ্য রয়ে গেছে।
              </p>
            </div>
          )}

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className={`space-y-8 ${locked ? "opacity-50 pointer-events-none" : ""}`}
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
                    className={`w-full px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.name
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="আপনার পুরো নাম"
                    autoComplete="name"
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
                    className={`w-full px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.phone
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="01XXXXXXXXX"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                  <p id="phone-help" className="text-sm text-ink-muted mt-1.5 font-noto-bengali leading-relaxed">
                    অর্ডারের প্রাপ্তির খবর এই নম্বরের WhatsApp-এই যাবে।
                  </p>
                  {errors.phone && (
                    <p id="phone-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.phone.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-base font-semibold text-charcoal mb-2 font-hind-siliguri">
                    ইমেইল ঠিকানা{deliveryMethod === "whatsapp" ? " (ঐচ্ছিক)" : " (ইমেইল ডেলিভারির জন্য দরকার)"}
                  </label>
                  <input
                    id="email"
                    {...register("email")}
                    disabled={busy}
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                      errors.email
                        ? "border-red-alert bg-red-alert/5"
                        : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                    } placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all disabled:cursor-not-allowed`}
                    placeholder="example@email.com"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                  />
                  {errors.email && (
                    <p id="email-error" className="text-red-alert text-sm mt-1.5 font-noto-bengali">{errors.email.message}</p>
                  )}
                </div>

              </div>

              <div className="mt-4 p-5 bg-cream-parchment/55 rounded-2xl border border-emerald-deep/12">
                <fieldset>
                  <legend className="block text-base font-semibold text-charcoal mb-3 font-hind-siliguri">
                    আপনি কার জন্য কিনছেন?
                  </legend>
                  <div className="flex flex-wrap gap-6">
                    <label htmlFor="purpose-self" className="flex items-center gap-2.5 min-h-[44px] cursor-pointer text-base font-noto-bengali text-charcoal">
                      <input
                        id="purpose-self"
                        type="radio"
                        value="self"
                        {...register("purpose")}
                        disabled={busy}
                        className="w-5 h-5 accent-emerald-deep text-emerald-deep focus:ring-emerald-deep"
                      />
                      <span>নিজের জন্য</span>
                    </label>
                    <label htmlFor="purpose-gift" className="flex items-center gap-2.5 min-h-[44px] cursor-pointer text-base font-noto-bengali text-charcoal">
                      <input
                        id="purpose-gift"
                        type="radio"
                        value="gift"
                        {...register("purpose")}
                        disabled={busy}
                        className="w-5 h-5 accent-emerald-deep text-emerald-deep focus:ring-emerald-deep"
                      />
                      <span>উপহার হিসেবে</span>
                    </label>
                  </div>
                </fieldset>
              </div>


              <div className="mt-4 p-5 bg-cream-parchment/55 rounded-2xl border border-emerald-deep/12">
                <fieldset>
                  <legend className="block text-base font-semibold text-charcoal mb-3 font-hind-siliguri">
                    ডাউনলোড লিংক কোথায় পাবেন?
                  </legend>
                  <div className="flex flex-wrap gap-6">
                    <label htmlFor="delivery-whatsapp" className="flex items-center gap-2.5 min-h-[44px] cursor-pointer text-base font-noto-bengali text-charcoal">
                      <input
                        id="delivery-whatsapp"
                        type="radio"
                        value="whatsapp"
                        {...register("deliveryMethod")}
                        disabled={busy}
                        className="w-5 h-5 accent-emerald-deep text-emerald-deep focus:ring-emerald-deep"
                      />
                      <span>WhatsApp-এ</span>
                    </label>
                    <label htmlFor="delivery-email" className="flex items-center gap-2.5 min-h-[44px] cursor-pointer text-base font-noto-bengali text-charcoal">
                      <input
                        id="delivery-email"
                        type="radio"
                        value="email"
                        {...register("deliveryMethod")}
                        disabled={busy}
                        className="w-5 h-5 accent-emerald-deep text-emerald-deep focus:ring-emerald-deep"
                      />
                      <span>ইমেইলে</span>
                    </label>
                  </div>
                  <p className="mt-2 text-sm text-ink-muted font-noto-bengali leading-relaxed">
                    WhatsApp বাছলে ইমেইল না দিলেও চলবে। অর্ডার এই পেজ থেকেই জমা হবে — WhatsApp শুধু ডাউনলোড লিংক পাওয়ার মাধ্যম। ইমেইল বাছলে ইমেইল ঠিকানা দিতে হবে।
                  </p>
                </fieldset>
              </div>

              {isGift && (
                <div className="mt-4 p-5 bg-gold-royal/10 rounded-2xl border border-gold-royal/35">
                  <p className="text-base text-charcoal/90 font-noto-bengali leading-relaxed">
                    প্রিয়জনকে উপহার পাঠাতে অনুগ্রহ করে{" "}
                    <Link href="/gift" className="text-emerald-deep font-bold underline hover:text-gold-bronze">
                      উপহার পেজে
                    </Link>{" "}
                    যান — সেখানে প্রাপকের নাম, ইমেইল ও শুভেচ্ছা বার্তা যুক্ত করতে পারবেন। <strong>এখানে পেমেন্ট করবেন না</strong> — উপহার পেজেই পেমেন্টের ধাপ আছে।
                  </p>
                </div>
              )}
            </div>

            {/* 2. Payment — উপহার বাছলে এখানে পেমেন্ট বন্ধ, উপহার পেজে যেতে হবে */}
            <div
              className={`space-y-6 pt-4 ${isGift ? "opacity-40 pointer-events-none select-none" : ""}`}
              aria-hidden={isGift || undefined}
            >
              <h2 className="text-2xl font-bold text-emerald-deep font-hind-siliguri border-b border-emerald-deep/12 pb-3">
                ২. পেমেন্ট করুন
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
                      layoutId="checkout-pay-method"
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
                      layoutId="checkout-pay-method"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#C4161D] shadow-luxe-md"
                    />
                  )}
                  <span className="relative z-10">Nagad (নগদ)</span>
                </button>
              </div>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-deep/8 border border-emerald-deep/20 px-4 py-2.5 text-sm font-hind-siliguri">
                <span className="font-bold text-emerald-deep">
                  পেমেন্ট ধরন: সেন্ড মানি (Send Money)
                </span>
                <span className="text-ink-muted font-noto-bengali">
                  পার্সোনাল নম্বরে সেন্ড মানি করুন — ক্যাশ আউট নয়
                </span>
              </div>

              <div className="bg-cream-parchment/60 p-6 md:p-8 rounded-2xl border border-emerald-deep/12">
                <ol className="space-y-4 font-noto-bengali text-base md:text-lg leading-[1.75] text-charcoal/90">
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-emerald-deep shrink-0">১.</span>
                    <span>আপনার {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} অ্যাপটি খুলুন এবং <strong>সেন্ড মানি (Send Money)</strong> অপশন বেছে নিন।</span>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-emerald-deep shrink-0">২.</span>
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
                        এই <strong>পার্সোনাল</strong> নম্বরে <strong>সেন্ড মানি (Send Money)</strong> করুন।
                      </span>
                    </div>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-emerald-deep shrink-0">৩.</span>
                    <span>পরিমাণ লিখুন: <strong className="text-emerald-deep">৳৩৬৯</strong> — সেন্ড মানিতে অপারেটর অনুযায়ী আলাদা চার্জ কাটতে পারে, অ্যাপে মোট কত কাটবে দেখে নিন।</span>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-emerald-deep shrink-0">৪.</span>
                    <span>রেফারেন্সে আপনার নাম লিখুন।</span>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-bold font-hind-siliguri text-emerald-deep shrink-0">৫.</span>
                    <span>পেমেন্ট সফল হলে নিচের ঘরে Transaction ID (TrxID) লিখে দিন।</span>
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
                  className={`w-full px-4 py-3 text-base text-charcoal font-noto-bengali rounded-xl border ${
                    errors.trxId
                      ? "border-red-alert bg-red-alert/5"
                      : "border-emerald-deep/20 bg-cream-parchment/45 focus:bg-white-pure"
                  } placeholder:text-ink-muted/75 placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-emerald-deep transition-all uppercase disabled:cursor-not-allowed`}
                  placeholder="যেমন: 9E5BXXXXXXXX"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                />
                <p id="trxId-help" className="text-sm text-ink-muted mt-1.5 font-noto-bengali leading-relaxed">
                  পেমেন্ট সফল হলে {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} অ্যাপের হিস্ট্রি (History) বা নিশ্চিতকরণ SMS-এ TrxID পাবেন — হুবহু কপি করে এখানে বসান। ভুল TrxID লিখে ফেললেও চিন্তা নেই —{" "}
                  <a
                    href={whatsappHelpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold font-hind-siliguri text-emerald-deep underline hover:text-emerald-bright"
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

            {/* 3. Submit */}
            <div className="pt-8 border-t border-emerald-deep/12 text-center space-y-5">
              <div className="rounded-2xl bg-cream-parchment/65 border border-gold-royal/25 p-4 text-sm sm:text-base text-charcoal/90 font-noto-bengali leading-[1.75] max-w-xl mx-auto">
                <p className="font-bold text-emerald-deep font-hind-siliguri mb-1">
                  ৪১-দিন প্রতিশ্রুতি (রিফান্ড পলিসি)
                </p>
                <p>
                  কেনার পর পুরো ৪১ দিন মেনে চলেও যদি আপনার ক্ষেত্রে কাজ না হয়, নিজের ৩টি কারণ লিখে পাঠালেই টাকা ফেরত পাবেন। এর বাইরে আর কোনো প্রশ্ন নয়।
                </p>
              </div>

              <p className="text-base text-ink-muted font-noto-bengali leading-relaxed max-w-xl mx-auto">
                অর্ডার পৌঁছালে সজল নিজে আপনার WhatsApp-এ প্রাপ্তির খবর জানিয়ে দেবেন।{" "}
                {deliveryMethod === "whatsapp" ? (
                  "পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে WhatsApp-এই ডাউনলোড লিংক পাবেন।"
                ) : (
                  <>
                    পেমেন্ট যাচাইয়ের পর সাধারণত ৬ ঘণ্টার মধ্যে ইমেইলে ডাউনলোড লিংক যাবে।
                    <br />
                    ইমেইলের ইনবক্সে না পেলে অনুগ্রহ করে স্প্যাম ফোল্ডার দেখে নেবেন।
                  </>
                )}
              </p>

              <p className="text-sm text-ink-muted font-noto-bengali leading-relaxed">
                অর্ডার করার আগে{" "}
                <Link
                  href="/policy/terms"
                  className="text-emerald-deep font-bold underline hover:text-gold-bronze"
                >
                  শর্তাবলী
                </Link>{" "}
                ও{" "}
                <Link
                  href="/policy/refund"
                  className="text-emerald-deep font-bold underline hover:text-gold-bronze"
                >
                  রিফান্ড পলিসি
                </Link>{" "}
                পড়ে নিন।
              </p>
              <button
                type="submit"
                disabled={busy || isGift || locked}
                aria-busy={busy}
                className={`w-full min-h-[52px] py-4 rounded-xl font-bold text-lg font-hind-siliguri transition-all ${
                  busy || isGift || locked
                    ? "bg-cream-deep text-ink-muted border border-emerald-deep/15 cursor-not-allowed"
                    : "bg-emerald-deep text-white-pure shadow-luxe-md hover:bg-emerald-bright hover:shadow-luxe-lg hover:-translate-y-0.5"
                }`}
              >
                {busy ? (
                  <span className="inline-flex items-center gap-2">
                    <svg
                      className="h-5 w-5 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    অর্ডার পাঠানো হচ্ছে...
                  </span>
                ) : (
                  "অর্ডার নিশ্চিত করুন"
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
    </div>
  );
}
