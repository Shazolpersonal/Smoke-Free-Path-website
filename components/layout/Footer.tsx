import Link from "next/link";
import { ShareBar } from "@/components/ui/ShareBar";
import {
  SITE_URL,
  WHATSAPP_NUMBER,
  SUPPORT_EMAIL,
  HELPLINE_NUMBER,
  HELPLINE_DISPLAY,
  HELPLINE_HOURS,
  toIntlBdPhone,
  formatBdPhoneDisplay,
} from "@/lib/config";

export function Footer() {
  const productLinks = [
    { href: "/book/", label: "বই ও অডিও (ফ্রি প্রিভিউ)" },
    { href: "/checkout", label: "সম্পূর্ণ সিস্টেম কিনুন" },
    { href: "/gift", label: "উপহার দিন" },
  ];

  const resourcesLinks = [
    { href: "/faq", label: "সাধারণ জিজ্ঞাসা" },
    { href: "/install-guide", label: "ইনস্টল ও ব্যবহার গাইড" },
    { href: "/story", label: "আমার গল্প ও তথ্য" },
    { href: "/contact", label: "যোগাযোগ" },
  ];

  const legalLinks = [
    { href: "/policy/privacy", label: "প্রাইভেসি পলিসি" },
    { href: "/policy/refund", label: "রিফান্ড পলিসি" },
    { href: "/policy/terms", label: "শর্তাবলী" },
  ];

  const whatsappIntl = toIntlBdPhone(WHATSAPP_NUMBER);
  const whatsappDisplay = formatBdPhoneDisplay(WHATSAPP_NUMBER);

  return (
    <footer className="relative bg-[linear-gradient(180deg,var(--color-emerald-night)_0%,var(--color-emerald-abyss)_100%)] text-white-pure overflow-hidden">
      {/* Top gold hairline */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-royal/70 to-transparent"
      />

      {/* Subtle noise */}
      <div
        aria-hidden="true"
        className="absolute inset-0 luxe-noise pointer-events-none opacity-60"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="text-2xl font-bold inline-flex items-center min-h-[44px] mb-2 font-hind-siliguri text-gold-glow hover:text-white-pure transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/header-lockup-cream.svg" alt="ধোঁয়া-মুক্ত পথ" width={955} height={260} className="h-12 w-auto" />
            </Link>
            <p className="text-ink-on-dark/90 font-noto-bengali leading-relaxed text-base max-w-sm">
              সিগারেট, গাঁজা, ইয়াবা ও সব ধরনের নেশা থেকে মুক্তির ইসলামিক ও বিজ্ঞানভিত্তিক
              পূর্ণাঙ্গ সিস্টেম — ৩টি অ্যাপ + ইন্টারঅ্যাক্টিভ বই ও অডিওবুক।
            </p>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-base mb-5 font-hind-siliguri text-cream-parchment tracking-normal">
              কী পাবেন
            </h3>
            <ul className="space-y-1">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-ink-on-dark/90 hover:text-gold-glow transition-colors font-noto-bengali inline-flex items-center gap-1.5 py-1.5 min-h-[44px] text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                  >
                    <span
                      aria-hidden="true"
                      className="w-0 h-px bg-gold-glow transition-[width] duration-300 group-hover:w-3"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-base mb-5 font-hind-siliguri text-cream-parchment tracking-normal">
              দরকারি লিংক
            </h3>
            <ul className="space-y-1">
              {resourcesLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-ink-on-dark/90 hover:text-gold-glow transition-colors font-noto-bengali inline-flex items-center gap-1.5 py-1.5 min-h-[44px] text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                  >
                    <span
                      aria-hidden="true"
                      className="w-0 h-px bg-gold-glow transition-[width] duration-300 group-hover:w-3"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-base mb-5 font-hind-siliguri text-cream-parchment tracking-normal">
              নিয়মকানুন
            </h3>
            <ul className="space-y-1">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-ink-on-dark/90 hover:text-gold-glow transition-colors font-noto-bengali inline-flex items-center gap-1.5 py-1.5 min-h-[44px] text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                  >
                    <span
                      aria-hidden="true"
                      className="w-0 h-px bg-gold-glow transition-[width] duration-300 group-hover:w-3"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-base mb-5 font-hind-siliguri text-cream-parchment tracking-normal">
              যোগাযোগ
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href={`https://wa.me/${whatsappIntl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-ink-on-dark/90 hover:text-gold-glow transition-colors py-1.5 min-h-[44px] text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                  aria-label={`WhatsApp ${whatsappDisplay}`}
                >
                  <svg
                    className="w-5 h-5 text-gold-glow/90 group-hover:text-gold-glow transition-colors shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="group inline-flex items-center gap-2 text-ink-on-dark/90 hover:text-gold-glow transition-colors py-1.5 min-h-[44px] text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                  aria-label={`ইমেইল ${SUPPORT_EMAIL}`}
                >
                  <svg
                    className="w-5 h-5 text-gold-glow/90 group-hover:text-gold-glow transition-colors shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>ইমেইল</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${HELPLINE_NUMBER}`}
                  className="group inline-flex items-center gap-2 text-ink-on-dark/90 hover:text-gold-glow transition-colors py-1.5 min-h-[44px] text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
                  aria-label={`মনের কথা বলার হেল্পলাইন ${HELPLINE_DISPLAY}, ${HELPLINE_HOURS}`}
                >
                  <svg
                    className="w-5 h-5 text-gold-glow/90 group-hover:text-gold-glow transition-colors shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c-.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <span className="leading-snug">
                    হেল্পলাইন {HELPLINE_DISPLAY}
                    <span className="block text-sm text-ink-on-dark-muted">
                      {HELPLINE_HOURS}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Share Bar */}
        <div className="pt-8 pb-8 border-t border-gold-royal/20 flex justify-center">
          <ShareBar
            tone="dark"
            url={SITE_URL}
            message="নেশা ছাড়া যায়। পথটা জানলেই হয়। — ধোঁয়া-মুক্ত পথ"
            className="justify-center"
          />
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold-royal/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-base text-ink-on-dark-muted">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} ধোঁয়া-মুক্ত পথ | বাবার স্মৃতিতে নিবেদিত
            </p>
            <p className="italic flex items-center gap-3 font-playfair">
              <span
                aria-hidden="true"
                className="w-1 h-1 rounded-full bg-gold-royal/60"
              />
              আন্তরিকতা ও মমতা দিয়ে বানানো
              <span
                aria-hidden="true"
                className="w-1 h-1 rounded-full bg-gold-royal/60"
              />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
