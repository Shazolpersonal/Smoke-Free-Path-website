import { Hero } from "@/components/sections/Hero";
import { YouAreNotAlone } from "@/components/sections/YouAreNotAlone";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PriceAndPromise } from "@/components/sections/PriceAndPromise";
import { ReviewsCompact } from "@/components/sections/ReviewsCompact";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <YouAreNotAlone />
      <WhatYouGet />
      <HowItWorks />
      <PriceAndPromise />
      <ReviewsCompact />
      <FinalCTA />
    </main>
  );
}
