import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "প্রিয়জনকে উপহার দিন | ধোঁয়া-মুক্ত পথ",
  description:
    "প্রিয়জনের জন্য ধোঁয়া-মুক্ত পথ বান্ডেল (বই + ৩টি অ্যাপ + অডিওবুক ও PDF) উপহার দিন। ডাউনলোড লিংক আপনার WhatsApp-এ যাবে, প্রিয়জনের ইমেইল দিলে তাঁর কাছেও পৌঁছে যাবে।",
  alternates: { canonical: "/gift/" },
  openGraph: {
    title: "প্রিয়জনকে উপহার দিন | ধোঁয়া-মুক্ত পথ",
    description:
      "সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির ৪১ দিনের পথ — প্রিয়জনকে উপহার দিন।",
    url: "/gift/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function GiftLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
