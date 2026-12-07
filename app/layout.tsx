import type { Metadata } from "next";
import {
  Hind_Siliguri,
  Noto_Sans_Bengali,
  Playfair_Display,
  Inter,
  Amiri,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { AudioMount } from "@/components/audio/AudioMount";
import { SITE_URL, WHATSAPP_NUMBER, BUNDLE_PRICE } from "@/lib/config";

// Bengali Headlines
const hindSiliguri = Hind_Siliguri({
  weight: ["500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
  variable: "--font-hind-siliguri",
});

// Bengali Body
const notoSansBengali = Noto_Sans_Bengali({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  display: "swap",
  variable: "--font-noto-bengali",
});

// English Headlines
const playfairDisplay = Playfair_Display({
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

// English Body
const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Arabic (Hadith/Quran)
const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ধোঁয়া-মুক্ত পথ | সম্পূর্ণ মুক্তি সিস্টেম (৩টি অ্যাপ + বই ও অডিওবুক)",
  description:
    "৩টি অ্যাপ + পূর্ণাঙ্গ ৪১ দিনের ইন্টারঅ্যাক্টিভ বই ও ১৬৩ MB বাংলা অডিওবুক। সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির সম্পূর্ণ যাত্রা।",
  keywords: [
    "ধূমপান ছাড়া",
    "সিগারেট ছাড়া",
    "গাঁজা ছাড়া",
    "ইয়াবা ছাড়া",
    "নেশা মুক্তি",
    "তামাক মুক্তি",
    "বাংলাদেশ",
    "ইসলামিক",
    "আচরণগত বিজ্ঞান",
    "৩৬৯ মেথড",
  ],
  authors: [{ name: "তানভির হাসান" }],
  // `app/opengraph-image.tsx` and `app/twitter-image.tsx` (if present)
  // are auto-picked up by Next.js file-based metadata — we don't need
  // to specify `openGraph.images` here explicitly. We keep the other
  // openGraph fields for clean social previews.
  openGraph: {
    title: "ধোঁয়া-মুক্ত পথ | সম্পূর্ণ মুক্তি সিস্টেম",
    description:
      "৩টি অ্যাপ + পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ বই ও অডিওবুক। ৪১ দিনের যাত্রা। সারাজীবনের স্বাধীনতা।",
    type: "website",
    locale: "bn_BD",
    url: "/",
    siteName: "ধোঁয়া-মুক্ত পথ",
  },
  twitter: {
    card: "summary_large_image",
    title: "ধোঁয়া-মুক্ত পথ | সম্পূর্ণ মুক্তি সিস্টেম",
    description:
      "৩টি অ্যাপ + পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ বই ও অডিওবুক। ৪১ দিনের যাত্রা।",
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
        name: "ধোঁয়া-মুক্ত পথ",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        description:
          "৩টি অ্যাপ + পূর্ণাঙ্গ ৪১ দিনের ইন্টারঅ্যাক্টিভ বই, ১৬৩ MB অডিওবুক ও PDF। সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির যাত্রা।",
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
        name: "ধোঁয়া-মুক্ত পথ - সম্পূর্ণ মুক্তি সিস্টেম (৩টি অ্যাপ + বই ও অডিওবুক)",
        description:
          "৩টি অ্যাপ + পূর্ণাঙ্গ ইন্টারঅ্যাক্টিভ বই, ১৬৩ MB বাংলা অডিওবুক ও প্রিন্টেবল PDF। টেসলার ৩৬৯ মেথড, আচরণগত বিজ্ঞান, এবং আধ্যাত্মিক শক্তি — একসাথে।",
        image: `${SITE_URL}/opengraph-image.png`,
        offers: {
          "@type": "Offer",
          price: String(BUNDLE_PRICE),
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          priceValidUntil: "2027-12-31",
          url: `${SITE_URL}/checkout`,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5",
          reviewCount: "1",
        },
      },
    ],
  };

  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${notoSansBengali.variable} ${playfairDisplay.variable} ${inter.variable} ${amiri.variable} antialiased`}
    >
      <head>
        {/* 🛡️ Sentinel: Sanitize JSON by escaping < to prevent XSS via dangerouslySetInnerHTML */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        {process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={`{"token": "${process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN}"}`}
          />
        )}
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
          <AudioMount />
        </AudioProvider>
      </body>
    </html>
  );
}