import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "অর্ডার করুন | ধোঁয়া-মুক্ত পথ",
  description:
    "বই + ৩টি অ্যাপ + অডিওবুক ও PDF বান্ডেল হোয়াটসঅ্যাপে অর্ডার করুন। বিকাশ বা নগদে ৩৬৯ টাকা পাঠিয়ে স্ক্রিনশট বা লেনদেনের নম্বর পাঠান; যাচাইয়ের পর ডাউনলোড লিংক হোয়াটসঅ্যাপেই পাবেন। পুরো ৪১ দিন মেনে চলেও কাজ না হলে প্রমাণ ছাড়া ৩টি কারণ লিখলেই চার্জসহ পুরো টাকা ফেরত।",
  alternates: { canonical: "/checkout/" },
  openGraph: {
    title: "অর্ডার করুন | ধোঁয়া-মুক্ত পথ",
    description:
      "বই + ৩টি অ্যাপ + অডিওবুক ও PDF — একবার পেমেন্ট, সারাজীবনের অ্যাক্সেস।",
    url: "/checkout/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function CheckoutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
