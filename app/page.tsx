import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { YouAreNotAlone } from "@/components/sections/YouAreNotAlone";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SosBreath } from "@/components/sections/SosBreath";
import { PriceAndPromise } from "@/components/sections/PriceAndPromise";
import { ReviewsCompact } from "@/components/sections/ReviewsCompact";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  openGraph: {
    images: [{ url: "/og/og-1200x630.jpg", width: 1200, height: 630 }],
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <YouAreNotAlone />
      <WhatYouGet />
      <HowItWorks />
      <SosBreath />
      {/* মতামত দামের আগে — আগে মানুষের কথা, তারপর দাম */}
      <ReviewsCompact />
      <PriceAndPromise />
      <FinalCTA />
    </main>
  );
}
