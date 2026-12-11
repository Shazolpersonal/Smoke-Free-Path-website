/**
 * English Copy - Unified Bundle (Book + 3 Apps + Audiobook & PDF)
 * Standardized App Order: Muhurto Breath, 369 Smoke-Free Path, Podokkhep Smoke-Free Path
 * Scope: Cigarettes, Cannabis, Yaba & All Addictions
 * Author: Shazol Islam
 */

export const HOME_SECTIONS_EN = {
  hero: {
    headline: "Addiction Can Be Left Behind.\nYou Just Need the Right Path.",
    subheadline:
      "41 days, about 20 minutes a day. Read the book, listen to the audio, walk the path in the apps — step by step, not alone.",
    whatsappLine: "Questions before buying? Write to us on WhatsApp. Talk first, then decide.",
    primaryCta: {
      label: "Start Today — ৳369",
      href: "/checkout",
    },
    secondaryCta: {
      label: "Free Preview →",
      href: "/book/",
    },
  },
  youAreNotAlone: {
    heading: "You Are Not Alone",
    thoughts: [
      "“I'll quit everything tomorrow.”",
      "“This is the last puff — I'll never touch it again.”",
      "“Can I ever break out of this addiction cage?”",
    ],
    stat: "66.2% want to quit, yet only 5.5% succeed annually.",
    statSource: "Source: WHO GATS, 2017",
    fatherTeaser:
      "My father's name was Abdul Karim. He drove on the streets of Dhaka for years. After losing repeatedly to the wrong methods, he passed away from lung cancer at 44.",
    authorBridge:
      "I am Shazol Islam. I could not save my father — so I built this path, so no other child has to see such a day.",
    storyLink: {
      label: "Read full story & facts →",
      href: "/story",
    },
  },
  whatYouGet: {
    heading: "Everything Included Together",
    apps: [
      {
        name: "Muhurto Breath",
        description: "Sleepless at night, chest restless — breathing rhythm slowly calms the mind. This is the breathing app.",
        href: "/book/",
      },
      {
        name: "369 Smoke-Free Path",
        description: "Wake up and write by hand why you want to quit today — the day stays tied to that line.",
        href: "/book/",
      },
      {
        name: "Podokkhep Smoke-Free Path",
        description: "A sudden strong craving? SOS emergency help lives here, with your daily progress.",
        href: "/book/#sos",
      },
    ],
    bookLine: "A 13-chapter book, 32 audio tracks and a PDF — read it or listen.",
    bookCta: {
      label: "Read Free Preview & Listen →",
      href: "/book/",
    },
    platformNotice:
      "The 3 apps run on Android only. The book & audio also work on iPhone and computers.",
  },
  howItWorks: {
    heading: "How It Works",
    intro: "About 20 minutes a day. Not much — but every day.",
    steps: [
      "1. When a sudden strong craving hits, the SOS emergency help in the Podokkhep app walks you through those hard three minutes, step by step.",
      "2. Each of the 41 days is already planned for you, so you never wonder what to do today.",
      "3. Writing 3 times in the morning, 6 at noon and 9 at night slowly builds a new habit in the mind.",
    ],
  },
  priceAndPromise: {
    heading: "Price & Promise",
    priceLine: "৳963 → ৳369. For the first 1,800 people.",
    // Order: one day's hidden cost first, then month/year, then one-time ৳369.
    // (The component renders annualCostLine before hiddenCostLine, so text follows that order.)
    annualCostLine:
      "First, one day: repeated shop trips for ৳50 of cigarettes, tea and adda each time — about ৳100 by day's end. On a day you don't smoke, the money stays whole.",
    hiddenCostLine:
      "Then the bigger math: ৳100 a day is about ৳3,000 a month and ৳36,500 a year; 1 pack a day (20 sticks) is over ৳45,000 a year. Against that, this path is ৳369, once.",
    hiddenCostSteps: [
      "Buying ৳50 of cigarettes means going to the shop again and again.",
      "Each trip adds tea, snacks and adda — the day ends at ৳100 spent.",
      "On a smoking day, ৳100 taken out is ৳100 gone; sometimes it even means borrowing.",
      "On a day you don't smoke, that adda doesn't happen — the money stays whole.",
    ],
    refundLine: "Buy it, follow the full 41 days, and if it still does not work for you, just write your 3 reasons and your money is refunded. Your reasons will not be questioned.",
    refundLink: {
      label: "Read Refund Policy",
      href: "/policy/refund",
    },
    deliveryLine: "After payment is matched, the book and apps usually arrive within 6 hours by both email and WhatsApp. I will personally confirm delivery on WhatsApp.",
  },
  reviews: {
    heading: "Early Reader Reflections",
  },
  finalCta: {
    heading: "Not another ‘tomorrow’.\nLet it begin tonight.",
    priceLine: "৳963 → ৳369 · For the first 1,800 people",
    primaryCta: {
      label: "Start Today — ৳369",
      href: "/checkout",
    },
    secondaryCta: {
      label: "Gift to a Loved One",
      href: "/gift",
    },
  },
} as const;

export const copyEn = {
  meta: {
    title: "Smoke-Free Path | 41-Day Step-by-Step Path",
    description:
      "Book + 3 Apps + Audiobook & PDF. A 41-day step-by-step path with 13 chapters, 32 audio tracks, and 3 companion apps.",
  },

  homeSections: HOME_SECTIONS_EN,

  hero: {
    headline: HOME_SECTIONS_EN.hero.headline,
    subheadline: HOME_SECTIONS_EN.hero.subheadline,
    supporting: "Book, audio and 3 apps — buy once, yours for life.",
    whatsappLine: HOME_SECTIONS_EN.hero.whatsappLine,
    primaryCta: HOME_SECTIONS_EN.hero.primaryCta.label,
    secondaryCta: HOME_SECTIONS_EN.hero.secondaryCta.label,
    belowCta: "One-time payment. Lifetime access.",
    priceOriginal: "৳963",
    priceDiscount: "৳369",
    priceDiscountPercent: "62% Off",
    priceLabel: "Only ৳369 for the first 1,800 people. Regular price ৳963.",
  },

  painMirror: {
    heading: "Do You Tell Yourself These Things?",
    thoughts: [
      "💭 \"I'll quit everything tomorrow.\"",
      "💭 \"This is the last puff — I swear.\"",
      "💭 \"Maybe my willpower is weak.\"",
      "💭 \"Can I ever break out of this cage?\"",
      "💭 \"What will my family think?\"",
      "💭 \"May Allah guide me out of this.\"",
    ],
    closing:
      "If this quiet struggle feels familiar, this step-by-step path was built for you.",
  },

  reality: {
    heading: "Verified Facts We Often Overlook",
    stats: [
      {
        number: "199,149",
        label:
          "Annual tobacco deaths in Bangladesh — ~545 per day (Tobacco Atlas, 2025)",
      },
      {
        number: "35.3%",
        label:
          "Adult tobacco users — 37.8M (Men 46.0%, Women 25.2%) (WHO GATS, 2017)",
      },
      {
        number: "৳87,544 Cr",
        label:
          "Annual economic cost of tobacco (1.58% of GDP) vs ~৳40,000 Cr tax revenue (DU + Johns Hopkins, 2026; NBR, 2024–25)",
      },
      {
        number: "8,194,605",
        label:
          "Total drug users (4.88% of population) — separate overlapping estimates: ~6.1M cannabis, ~2.3M yaba (BMU / DNC Survey, 2025; published Jan 2026)",
      },
      {
        number: "5.5%",
        label:
          "66.2% want to quit and 44.9% tried in the past year, yet only 5.5% succeed annually (WHO GATS, 2017)",
      },
    ],
    quote:
      "Willpower alone rarely holds —\nLasting freedom needs a clear method.",
  },

  newHope: {
    heading: "You Didn't Fail. The Method Was Missing.",
    intro:
      "Research shows only 3–5% of people stay smoke-free for 6–12 months without structured support (Hughes et al., Addiction, 2004).",
    pillarsHeading:
      "We unified Book + 3 Apps + Audiobook & PDF into one clear system:",
    pillars: [
      "1. Calm through breathing — when restless, Muhurto Breath slowly settles the mind",
      "2. Inner shift — daily 3-6-9 writing and 32 Bengali audio tracks (369 Smoke-Free Path)",
      "3. Step-by-step road — a clear 41-day path, with SOS emergency help in Podokkhep when cravings surge",
    ],
    closing: "Everything works together, offline and distraction-free.",
  },

  threePillars: {
    kicker: "Unified Solution",
    heading: "Book + 3 Apps + Audiobook & PDF",
    subheading:
      "Everything you need to overcome cigarettes, cannabis, yaba, and all addictions in one bundle.",
    bundleLabel: "Included in ৳369 bundle",
    bundleHook:
      "The 3 apps run on Android only.\nThe book & audio also work on iPhone and computers.",
    bundlePrice: "Only ৳369",
    bundleCta: "Start Today — ৳369",
    pillarLabel: "App",
    useCaseLabel: "Use when",
    cards: [
      {
        emoji: "🧘",
        name: "Muhurto Breath",
        tagline: "Calm Through Breathing",
        description:
          "Deep night, no sleep, restlessness in the chest — the rhythm of breathing slowly softens the mind.\nThis is the breathing app, with 12 easy techniques.",
        features: [
          "12 calming breathing techniques with simple guidance",
          "Rain and nature soundscapes for calm and sleep",
          "Works 100% offline",
        ],
        useCase: "Restless, sleepless, needing calm",
        demoLink: "See Free Preview →",
        demoAnchor: "/book/",
        screenshotSrc: "/demos/app-1-poster.svg",
        theme: "blue",
      },
      {
        emoji: "✨",
        name: "369 Smoke-Free Path",
        tagline: "3-6-9 Routine",
        description:
          "First thing after waking: write by hand why you want to quit today.\n3 times morning, 6 noon, 9 night — 41 days of writing that builds a 369-day change.",
        features: [
          "Day resets at 5:00 AM so late nights never break streaks",
          "41 Quranic reflections & daily affirmations",
          "Daily writing that slowly changes mind and habit"
        ],
        useCase: "Deep mindset & habit shift",
        demoLink: "See Free Preview →",
        demoAnchor: "/book/",
        screenshotSrc: "/demos/app-3-poster.svg",
        theme: "gold",
      },
      {
        emoji: "🛣️",
        name: "Podokkhep Smoke-Free Path",
        tagline: "41-Day Tracker & SOS",
        description:
          "Walking past the shop, a sudden strong craving — that is when SOS, emergency help, steps in.\nGet through the hard moment step by step, and watch daily progress grow.",
        features: [
          "41-day structured progress & money tracker",
          "5-step SOS emergency help + 3-minute timer",
          "Trigger & victory diary",
        ],
        useCase: "Daily tracking & craving rescue",
        demoLink: "See Free Preview →",
        demoAnchor: "/book/#sos",
        screenshotSrc: "/demos/app-2-poster.svg",
        theme: "emerald",
      },
    ],
  },

  liveDemo: {
    heading: "See Inside — Read the Preview & Meet the 3 Apps",
    subtext:
      "Read and listen to the intro, chapters 1–3, and the 3-minute SOS guide (emergency help when cravings surge) right now, and explore all 3 apps.",
  },

  story: {
    heading: "Why I Built This Book & Apps — My Father's Story",
    paragraphs: [
      "My father's name was Abdul Karim.",
      "He drove a car on the streets of Dhaka for years.",
      "He picked up his first cigarette at fourteen — trying to stay warm on cold winter nights.",
      "He quit a hundred times.\nA hundred times he went back.",
      "The last words in his diary were:",
      "'I couldn't do it, Ma.\nI don't know if I'll see my daughter's wedding day.'",
      "He couldn't.",
      "At 44 years old — lung cancer.",
      "He passed away three months before my younger sister's wedding.",
      "I built this 41-day book, 32 audio tracks, and 3 companion apps in his memory.",
      "If it helps even one person reclaim their freedom, my father's memory finds peace.",
    ],
    signature: "— Shazol Islam",
    role: "(Author & Creator of 'Smoke-Free Path')",
    note: "",
  },

  priceComparison: {
    heading: "Do the Math Yourself",
    items: [
      { label: "1 pack (20 sticks, NBR 2026–27 govt rate)", value: "৳124" },
      { label: "Retail estimate (৳7/stick, 20 sticks)", value: "৳140" },
      { label: "1 week estimate (at ৳124/day)", value: "৳868" },
      { label: "1 month estimate (at ৳124/day)", value: "৳3,720" },
      { label: "1 year estimate (৳45,260 govt / ৳51,100 retail)", value: "৳45,260" },
    ],
    stepNote:
      "Do the math step by step: first one day's hidden cost, then the month and the year — two separate sums, don't mix them up.",
    divider: "─────────────────────────",
    appPriceHeading: "Book + 3 Apps + Audiobook & PDF Bundle:",
    benefits: [
      "✨ Only ৳369 for the first 1,800 people. Regular price ৳963.",
      "✨ One-time payment. Lifetime access. No subscription.",
      "✨ 13 Chapters + Intro + Appendix, 32 Audio Tracks & Printable PDF",
      "✨ The 3 apps run on Android only. The book & audio also work on iPhone and computers.",
    ],
    quote: "Trade a few days of spending for a clear 41-day path.",
  },

  promise: {
    heading: "🛡️ Our 41-Day Promise",
    subHeading: "Follow the full 41 days — if it does not work for you, your money is refunded.",
    intro:
      "Buy it, follow the full 41 days, and if it still does not work for you, just write your 3 reasons and your money is refunded.\nYour reasons will not be questioned; we only match the payment details and send the refund.",
    thenHeading: "Simple & Fair:",
    benefits: [
      "✓ Follow the full 41 days after buying",
      "✓ If it still does not work for you, write your 3 reasons for a full refund",
      "✓ No questions about your reasons — only payment details are matched"
    ],
    whyHeading: "Why this promise?",
    whyBody: "Because we only want this to genuinely help you.",
    cta: "Read Refund Policy",
  },

  islamic: {
    heading: "Your Body is a Trust",
    arabicQuote: "وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ",
    translation: "And do not throw yourselves into destruction with your own hands.",
    source: "— Surah Al-Baqarah, 2:195",
    body: "Breaking free from cigarettes, cannabis, yaba, or any addiction is protecting the trust Allah placed in you — and loving your family.\nAnd gifting this to a loved one is not just giving a book — it is standing beside them while they fight alone. As long as they benefit, the good of it remains yours too, InshaAllah.",
    cta: "Gift to a Loved One 🎁",
  },

  finalCta: {
    heading: HOME_SECTIONS_EN.finalCta.heading,
    body: "Only ৳369 for the first 1,800 people (regular price ৳963). One-time payment. Lifetime access.",
    primaryCta: HOME_SECTIONS_EN.finalCta.primaryCta.label,
    secondaryCta: HOME_SECTIONS_EN.finalCta.secondaryCta.label,
    microtext: "৳963 → ৳369 · First 1,800 customers · Lifetime Access",
    deliveryNote:
      "After payment is matched, delivery usually arrives within 6 hours by both email and WhatsApp. Shazol Islam will personally confirm on WhatsApp.",
    whatsappLine: HOME_SECTIONS_EN.hero.whatsappLine,
  },

  common: {
    share: "Share",
    language: "বাংলা",
    buyNow: "Start Today",
    giftNow: "Gift Now",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    readMore: "Read More",
    close: "Close",
  },
} as const;

export type CopyEn = typeof copyEn;
