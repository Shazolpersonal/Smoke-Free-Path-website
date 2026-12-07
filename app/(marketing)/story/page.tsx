import { CTAButton } from "@/components/ui/CTAButton";
import { StoryLetter } from "@/components/ui/StoryLetter";
import { copyBn } from "@/content";

export const metadata = {
  title: "আমাদের গল্প — কেন এই অ্যাপ ও বইটি বানিয়েছিলাম",
  description: "আবদুল করিমের স্মৃতিতে — একজন বাবার গল্প এবং একজন ছেলের প্রতিশ্রুতি।",
};

export default function StoryPage() {
  return (
    <div className="bg-[linear-gradient(180deg,var(--color-cream-parchment)_0%,var(--color-white-pure)_100%)] min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-3xl bg-white-pure/90 backdrop-blur-sm border border-gold-royal/25 px-6 py-10 md:px-14 md:py-16 shadow-luxe-lg">
          <StoryLetter
            heading={copyBn.story.heading}
            paragraphs={copyBn.story.paragraphs}
            signature={copyBn.story.signature}
            role={copyBn.story.role}
            note={copyBn.story.note}
            className="font-noto-bengali"
          />
        </div>
        <div className="mt-14 text-center">
          <CTAButton href="/checkout" variant="luxe" size="lg" className="w-full sm:w-auto font-hind-siliguri">
            হ্যাঁ, আমি প্রস্তুত — ৳৩৬৯
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
