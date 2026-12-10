import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "অর্ডার করুন | ধোঁয়া-মুক্ত পথ",
  description:
    "বই + ৩টি অ্যাপ + অডিওবুক ও PDF বান্ডেল অর্ডার করুন। বিকাশ বা নগদে পেমেন্টের পর ডাউনলোড লিংক WhatsApp ও ইমেইল দুটোতেই যাবে (ইমেইল দিয়ে থাকলে)। কেনার পর পুরো ৪১ দিন মেনে চলেও কাজ না হলে নিজের ৩টি কারণ লিখলেই টাকা ফেরত।",
  alternates: { canonical: "/checkout/" },
  openGraph: {
    title: "অর্ডার করুন | ধোঁয়া-মুক্ত পথ",
    description:
      "বই + ৩টি অ্যাপ + অডিওবুক ও PDF — একবার পেমেন্ট, সারাজীবনের অ্যাক্সেস।",
    url: "/checkout/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function CheckoutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
