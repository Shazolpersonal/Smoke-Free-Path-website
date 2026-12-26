import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "অর্ডার করুন | ধোঁয়া-মুক্ত পথ",
  description:
    "বই + ৩টি অ্যাপ + অডিওবুক ও PDF বান্ডেল। আগে WhatsApp-এ বার্তা, তারপর পেমেন্ট নম্বরে টাকা, TrxID অথবা স্ক্রিনশট যেকোনো একটা পাঠালেই যাচাই, তারপর ডেলিভারি — সকাল ৯টা–রাত ১১টা, টাকা যাচাইয়ের পর ১ ঘণ্টার মধ্যে WhatsApp-এ। পুরো ৪১ দিন মেনে চলেও কাজ না হলে প্রমাণ ছাড়া ৩টি কারণে চার্জসহ পুরো টাকা ফেরত।",
  alternates: { canonical: "/checkout/" },
  openGraph: {
    title: "অর্ডার করুন | ধোঁয়া-মুক্ত পথ",
    description:
      "বই + ৩টি অ্যাপ + অডিওবুক ও PDF — একবার পেমেন্ট — প্যাকেজ আপনার কাছেই থাকবে।",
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
