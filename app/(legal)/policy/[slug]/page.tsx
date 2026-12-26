import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CTAButton } from "@/components/ui";
import { orderWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return [
    { slug: "refund" },
    { slug: "privacy" },
    { slug: "terms" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const titles: Record<string, string> = {
    refund: "রিফান্ড পলিসি | ৪১-দিন প্রতিশ্রুতি",
    privacy: "প্রাইভেসি পলিসি",
    terms: "শর্তাবলী",
  };
  const descriptions: Record<string, string> = {
    refund:
      "পুরো ৪১ দিন মেনে চলেও কাজ না হলে প্রমাণ ছাড়া ৩টি কারণে চার্জসহ পুরো টাকা ফেরত — রিফান্ড পলিসি।",
    privacy:
      "অর্ডারে WhatsApp নম্বর, বার্তা ও পেমেন্টের প্রমাণ (TrxID অথবা স্ক্রিনশট, যেকোনো একটা) এবং কল-লিংকের ৩০ দিনের কুকি — আপনার তথ্য কীভাবে ব্যবহৃত হয় তার সৎ বিবরণ।",
    terms: "ধোঁয়া-মুক্ত পথ বই + ৩টি অ্যাপ + অডিওবুক ও PDF বান্ডেল ব্যবহারের সহজ শর্তাবলী।",
  };
  const title = titles[resolvedParams.slug] || "পলিসি | ধোঁয়া-মুক্ত পথ";
  const description =
    descriptions[resolvedParams.slug] || "ধোঁয়া-মুক্ত পথের পলিসি।";
  const url = `/policy/${resolvedParams.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "bn_BD",
      siteName: "ধোঁয়া-মুক্ত পথ",
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  
  if (!["refund", "privacy", "terms"].includes(slug)) {
    notFound();
  }

  const filePath = path.join(process.cwd(), `content/policies/${slug}.md`);
  let content = "";
  try {
    content = fs.readFileSync(filePath, "utf-8");
  } catch {
    notFound();
  }

  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,#F0E8D0_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8 relative">
      <div aria-hidden="true" className="absolute inset-0 luxe-noise-light pointer-events-none" />
      <div className="max-w-3xl mx-auto relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-emerald-deep hover:text-gold-bronze transition-colors font-hind-siliguri font-semibold mb-6"
        >
          <span aria-hidden="true">←</span> মূল পেজে ফিরে যান
        </Link>
        <div className="bg-white-pure/95 backdrop-blur-sm p-6 sm:p-8 md:p-12 rounded-3xl shadow-luxe-lg border border-gold-royal/25 mb-12">
          <div className="prose prose-lg prose-emerald max-w-[66ch] mx-auto font-noto-bengali prose-headings:font-hind-siliguri prose-headings:text-emerald-deep prose-p:leading-[1.8] prose-li:leading-[1.8] prose-p:text-charcoal/90 prose-li:text-charcoal/90 prose-strong:text-charcoal prose-a:text-emerald-deep">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        </div>

        {/* Call to action card for checkout */}
        <div className="bg-white-pure/95 backdrop-blur-sm p-8 md:p-10 rounded-3xl shadow-luxe-md border border-gold-royal/35 text-center flex flex-col items-center">
          <h3 className="text-2xl font-bold text-emerald-deep font-hind-siliguri mb-4">
            আমাদের ওপর বিশ্বাস রাখার জন্য ধন্যবাদ
          </h3>
          <p className="text-base text-charcoal/90 font-noto-bengali leading-relaxed mb-8 max-w-lg">
            আপনার যাত্রা শুরু করতে প্রস্তুত? কোনো দ্বিধা ছাড়া শুরু করুন, প্রতিটি ধাপে আমরা আছি আপনার পাশে।
          </p>
          <CTAButton variant="luxe" href={orderWhatsAppUrl("নীতি")} size="lg" dataPlace="নীতি-অর্ডার" className="w-full sm:w-auto font-hind-siliguri">
            WhatsApp-এ অর্ডার করুন — ৳৩৬৯
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
