import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { AudioMount } from "@/components/audio/AudioMount";
import { TrackingCapture } from "@/components/TrackingCapture";
import { CloudflareBeacon } from "@/components/CloudflareBeacon";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { SITE_URL, WHATSAPP_NUMBER, BUNDLE_PRICE } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ধোঁয়া-মুক্ত পথ | সম্পূর্ণ মুক্তি সিস্টেম (৩টি অ্যাপ + বই ও অডিওবুক)",
  description:
    "৩টি অ্যাপ + পূর্ণাঙ্গ ৪১ দিনের ইন্টারঅ্যাক্টিভ বই ও বাংলা অডিওবুক (৩২টি অডিও)। সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির সম্পূর্ণ যাত্রা।",
  keywords: [
    "ধূমপান ছাড়া",
    "সিগারেট ছাড়া",
    "গাঁজা ছাড়া",
    "ইয়াবা ছাড়া",
    "নেশা মুক্তি",
    "তামাক মুক্তি",
    "বাংলাদেশ",
    "ইসলামিক",
    "আচরণগত বিজ্ঞান",
    "৩-৬-৯ নিয়ম",
  ],
  authors: [{ name: "সজল ইসলাম" }],
  icons: {
    icon: "/brand/logomark.svg",
    apple: "/brand/apple-touch-icon.png",
  },
  alternates: { canonical: "/" },
  // `app/og/og-1200x630.jpg.tsx` and `app/twitter-image.tsx` (if present)
  // are auto-picked up by Next.js file-based metadata — we don't need
  // to specify `openGraph.images` here explicitly. We keep the other
  // openGraph fields for clean social previews.
  openGraph: {
    title: "ধোঁয়া-মুক্ত পথ | সম্পূর্ণ মুক্তি সিস্টেম",
    description:
      "৩টি অ্যাপ + পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ বই ও অডিওবুক। ৪১ দিনের যাত্রা। সারাজীবনের স্বাধীনতা।",
    type: "website",
    locale: "bn_BD",
    url: "/",
    siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ধোঁয়া-মুক্ত পথ | সম্পূর্ণ মুক্তি সিস্টেম",
    description:
      "৩টি অ্যাপ + পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ বই ও অডিওবুক। ৪১ দিনের যাত্রা।",
    images: ["/og/og-1200x630.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data for Organization and Product
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "ধোঁয়া-মুক্ত পথ",
        url: SITE_URL,
        logo: `${SITE_URL}/brand/logomark.svg`,
        description:
          "৩টি অ্যাপ + পূর্ণাঙ্গ ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, অডিওবুক (৩২টি অডিও) ও PDF। সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির যাত্রা।",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: WHATSAPP_NUMBER,
          contactType: "customer support",
          availableLanguage: ["bn", "en"],
        },
      },
      {
        "@type": "Product",
        "@id": `${SITE_URL}/#product`,
        name: "ধোঁয়া-মুক্ত পথ - সম্পূর্ণ মুক্তি সিস্টেম (৩টি অ্যাপ + বই ও অডিওবুক)",
        description:
          "৩টি অ্যাপ + পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ বই, বাংলা অডিওবুক (৩২টি অডিও) ও প্রিন্টেবল PDF। বইয়ের নিজের ৩-৬-৯ নিয়ম, আচরণগত বিজ্ঞান, এবং আধ্যাত্মিক শক্তি — একসাথে।",
        image: `${SITE_URL}/og/og-1200x630.jpg`,
        offers: {
          "@type": "Offer",
          price: String(BUNDLE_PRICE),
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/checkout/`,
        },
      },
    ],
  };

  return (
    <html
      lang="bn"
      className="antialiased"
    >
      <head>
        {/* ফন্ট preload — প্রথম পর্দার বাংলা ফন্ট (ফিক্স ৩): হিরো শিরোনাম (Hind Siliguri 700),
            মূল বোতাম/সেকেন্ডারি লিংক (Hind Siliguri 600) ও বডি/সাবহেডলাইন (Noto Sans Bengali 400)।
            Noto-র ৫০০/৬০০/৭০০ একই ৪০০ ফাইল ব্যবহার করে, তাই আলাদা preload লাগে না।
            crossorigin ছাড়া ব্রাউজার ফন্ট দুবার নামাতে পারে — এটা বাদ দেওয়া যাবে না। */}
        <link
          rel="preload"
          href="/fonts/hind-siliguri-normal-700-7.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/hind-siliguri-normal-600-4.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/noto-sans-bengali-normal-400-10.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* 🛡️ Sentinel: Sanitize JSON by escaping < to prevent XSS via dangerouslySetInnerHTML */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        {/* Cloudflare beacon: প্রথম পেইন্টের পরে লোড হয় — দেখুন components/CloudflareBeacon.tsx */}
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID}");
              `,
            }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col font-noto-bengali">
        {/*
         * <AudioProvider> wraps the entire app so the <audio> element
         * lives above the route tree. Client-side navigation therefore
         * does not interrupt the "আব্বার কথা" narration.
         *
         * <AudioMount> is rendered last so its floating UI surfaces
         * (modal, mini-player, expanded player, toast) layer above
         * everything else without affecting Header/Footer focus order.
         */}
        <AudioProvider>
          <Header />
          {children}
          <Footer />
          <StickyMobileCTA />
          <AudioMount />
          <TrackingCapture />
        </AudioProvider>
        <CloudflareBeacon token={process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN} />
      </body>
    </html>
  );
}