import Link from "next/link";
import { ShareBar } from "@/components/ui/ShareBar";
import { giftWhatsAppUrl, orderWhatsAppUrl } from "@/lib/whatsapp";
import {
  SITE_URL,
  WHATSAPP_NUMBER,
  SUPPORT_EMAIL,
  toIntlBdPhone,
  formatBdPhoneDisplay,
} from "@/lib/config";

/** ছোট Footer — ব্র্যান্ড, সব লিংক এক সারিতে গোছানো, যোগাযোগ ও সতর্কতা। */
export function Footer() {
  const links = [
    { href: "/book/", label: "ফ্রি গাইড", place: "ফুটার-ফ্রি" },
    { href: orderWhatsAppUrl("ফুটার"), label: "WhatsApp-এ অর্ডার করুন", place: "ফুটার-অর্ডার" },
    { href: giftWhatsAppUrl("ফুটার"), label: "উপহার দিন", place: "ফুটার-উপহার" },
    { href: "/faq", label: "সাধারণ জিজ্ঞাসা" },
    { href: "/install-guide", label: "ইনস্টল গাইড" },
    { href: "/story", label: "গল্প ও তথ্য" },
    { href: "/contact", label: "যোগাযোগ" },
    { href: "/policy/privacy", label: "প্রাইভেসি" },
    { href: "/policy/refund", label: "রিফান্ড" },
    { href: "/policy/terms", label: "শর্তাবলী" },
  ];

  const whatsappIntl = toIntlBdPhone(WHATSAPP_NUMBER);
  const whatsappDisplay = formatBdPhoneDisplay(WHATSAPP_NUMBER);

  const linkClass =
    "inline-flex min-h-[44px] items-center rounded px-1 font-noto-bengali text-[15px] text-ink-on-dark/90 transition-colors hover:text-gold-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow";

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-emerald-night)_0%,var(--color-emerald-abyss)_100%)] text-white-pure">
      <span
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-royal/70 to-transparent"
      />
      <div aria-hidden="true" className="luxe-noise pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-5xl space-y-5 px-4 py-8 md:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-glow"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/header-lockup-cream.svg"
              alt="ধোঁয়া-মুক্ত পথ"
              width={955}
              height={260}
              loading="lazy"
              decoding="async"
              className="h-9 w-auto"
            />
          </Link>
          <p className="max-w-[52ch] font-noto-bengali text-[15px] leading-[1.7] text-ink-on-dark/90">
            ৪১ দিনের বই, অডিও ও ৩টি অ্যাপ — নেশা থেকে মুক্তির ধাপে ধাপে পথ।
          </p>
        </div>

        <nav aria-label="Footer লিংক">
          <ul className="flex flex-wrap items-center justify-center gap-x-4">
            {links.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className={linkClass} data-place={"place" in link ? link.place : undefined} {...(link.href.includes("wa.me/") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`https://wa.me/${whatsappIntl}`}
                data-place="ফুটার-WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                aria-label={`WhatsApp ${whatsappDisplay}`}
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass} aria-label={`ইমেইল ${SUPPORT_EMAIL}`}>
                ইমেইল
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex justify-center border-t border-gold-royal/20 pt-5">
          <ShareBar
            tone="dark"
            url={SITE_URL}
            message="নেশা ছাড়া যায়। পথটা জানলেই হয়। — ধোঁয়া-মুক্ত পথ"
            className="justify-center"
          />
        </div>

        <div className="space-y-2 border-t border-gold-royal/20 pt-5 text-center">
          <p className="font-noto-bengali text-sm leading-[1.7] text-ink-on-dark-muted">
            © {new Date().getFullYear()} ধোঁয়া-মুক্ত পথ · গতকাল ছিল ধোঁয়ার, আগামীকাল হতে পারে আপনার ঘরের
          </p>
        </div>
      </div>
    </footer>
  );
}
