import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ধন্যবাদ | ধোঁয়া-মুক্ত পথ",
  description: "আপনার যাত্রা শুরু করার জন্য ধন্যবাদ।",
  alternates: { canonical: "/thank-you/" },
  openGraph: {
    title: "ধন্যবাদ | ধোঁয়া-মুক্ত পথ",
    description: "আপনার যাত্রা শুরু করার জন্য ধন্যবাদ।",
    url: "/thank-you/",
    type: "website",
    locale: "bn_BD",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
