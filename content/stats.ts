/**
 * Verified Statistics & Sources for Bangladesh Tobacco & Substance Use
 * Every statistic carries its verified source and year beside it.
 * Note: Personal cigarette spending is framed strictly as a calculator ("হিসাব করে দেখুন"), never as a research claim.
 * Note: All Bengali strings use Bengali numerals strictly; cannabis/yaba counts are separate overlapping estimates (never summed).
 */

export interface VerifiedStatItem {
  id: string;
  category: string;
  number: string;
  label: string;
  source: string;
  year: string;
  sourceUrl?: string;
  isCalculator?: boolean;
}

export interface StatSourceRef {
  id: string;
  name: string;
  year: string;
  url: string;
}

export const STAT_SOURCES: readonly StatSourceRef[] = [
  {
    id: "tobacco-atlas",
    name: "Tobacco Atlas — বাংলাদেশ",
    year: "২০২৫",
    url: "https://tobaccoatlas.org/factsheets/bangladesh/",
  },
  {
    id: "who-gats",
    name: "WHO Global Adult Tobacco Survey (GATS) — বাংলাদেশ",
    year: "২০১৭",
    url: "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
  {
    id: "du-jhu",
    name: "ঢাকা বিশ্ববিদ্যালয় + জনস হপকিন্স গবেষণা",
    year: "২০২৬",
    url: "https://www.economicsforhealth.org/files/research/1068/clean-economic-cost-of-tobacco-march-3-md2.pdf",
  },
  {
    id: "bmu-dnc",
    name: "BMU / মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর জরিপ",
    year: "২০২৫ (প্রকাশ: জানুয়ারি ২০২৬)",
    url: "https://unb.com.bd/category/Bangladesh/82-lakh-users-of-recreational-drugs-in-bangladesh-survey/178108",
  },
  {
    id: "globocan",
    name: "GLOBOCAN (IARC / WHO) — বাংলাদেশ",
    year: "২০২৪",
    url: "https://gco.iarc.who.int/media/globocan/factsheets/populations/50-bangladesh-fact-sheet.pdf",
  },
] as const;

export const TOP_5_STATS: readonly VerifiedStatItem[] = [
  {
    id: "tobacco-annual-deaths",
    category: "তামাকে মৃত্যু",
    number: "১,৯৯,১৪৯ জন",
    label: "তামাকের কারণে বছরে মৃত্যু: প্রায় ১,৯৯,১৪৯ জন — দিনে প্রায় ৫৪৫ জন",
    source: "Tobacco Atlas",
    year: "২০২৫",
    sourceUrl: "https://tobaccoatlas.org/factsheets/bangladesh/",
  },
  {
    id: "adult-tobacco-users",
    category: "তামাক ব্যবহারকারী",
    number: "৩৫.৩%",
    label:
      "তামাক ব্যবহারকারী প্রাপ্তবয়স্ক: ৩৫.৩% — প্রায় ৩ কোটি ৭৮ লাখ (পুরুষ ৪৬.০%, নারী ২৫.২%)",
    source: "WHO GATS (সর্বশেষ জাতীয় জরিপ)",
    year: "২০১৭",
    sourceUrl:
      "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
  {
    id: "economic-cost-vs-tax",
    category: "অর্থনৈতিক ক্ষতি",
    number: "৮৭,৫৪৪ কোটি",
    label:
      "তামাকের বার্ষিক অর্থনৈতিক ক্ষতি: ৮৭,৫৪৪ কোটি টাকা (জিডিপির ১.৫৮%) — অথচ কর আসে প্রায় ৪০,০০০ কোটি টাকার মতো",
    source:
      "ঢাকা বিশ্ববিদ্যালয় + জনস হপকিন্স (২০২৪ হিসাব); কর: জাতীয় রাজস্ব বোর্ড (২০২৪–২৫ অর্থবছর)",
    year: "২০২৬",
    sourceUrl:
      "https://www.economicsforhealth.org/files/research/1068/clean-economic-cost-of-tobacco-march-3-md2.pdf",
  },
  {
    id: "all-drug-users",
    category: "মাদক ব্যবহারকারী",
    number: "৮১,৯৪,৬০৫ জন",
    label:
      "সব ধরনের মাদক ব্যবহারকারী: ৮১,৯৪,৬০৫ জন (জনসংখ্যার ৪.৮৮%) — আলাদা আলাদা হিসাবে গাঁজা প্রায় ৬১ লাখ ও ইয়াবা প্রায় ২৩ লাখ (একজন একাধিক মাদক ব্যবহার করতে পারেন, তাই আলাদা হিসাব যোগ করা হয় না)",
    source: "BMU / মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর জরিপ (প্রকাশ: জানুয়ারি ২০২৬)",
    year: "২০২৫",
    sourceUrl:
      "https://unb.com.bd/category/Bangladesh/82-lakh-users-of-recreational-drugs-in-bangladesh-survey/178108",
  },
  {
    id: "quit-attempt-gap",
    category: "ছাড়ার চেষ্টায় সফলতা",
    number: "মাত্র ৫.৫%",
    label:
      "ছাড়তে চান ৬৬.২%, গত ১ বছরে চেষ্টা করেছেন ৪৪.৯%, কিন্তু বছরে সফল হয়েছেন মাত্র ৫.৫%",
    source: "WHO GATS",
    year: "২০১৭",
    sourceUrl:
      "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
] as const;

export const VERIFIED_STATS: readonly VerifiedStatItem[] = [
  ...TOP_5_STATS,
  {
    id: "tobacco-daily-deaths",
    category: "দৈনিক মৃত্যু",
    number: "প্রায় ৫৪৫ জন",
    label: "তামাকজনিত রোগে বাংলাদেশে প্রতিদিন মৃত্যু",
    source: "Tobacco Atlas",
    year: "২০২৫",
    sourceUrl: "https://tobaccoatlas.org/factsheets/bangladesh/",
  },
  {
    id: "tobacco-share-all-deaths",
    category: "মোট মৃত্যুর অংশ",
    number: "১৮.২৭%",
    label: "বাংলাদেশের সব মৃত্যুর ১৮.২৭% ঘটে তামাকের কারণে (২০২৩-এর হিসাব)",
    source: "Tobacco Atlas",
    year: "২০২৫",
    sourceUrl: "https://tobaccoatlas.org/factsheets/bangladesh/",
  },
  {
    id: "adult-smokers-gats",
    category: "ধূমপায়ী প্রাপ্তবয়স্ক",
    number: "১৮.০%",
    label: "ধূমপায়ী প্রাপ্তবয়স্ক ১৮.০% — প্রায় ১ কোটি ৯২ লাখ (পুরুষ ৩৬.২%)",
    source: "WHO GATS",
    year: "২০১৭",
    sourceUrl:
      "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
  {
    id: "male-tobacco-use",
    category: "পুরুষ তামাক ব্যবহারকারী",
    number: "৪৬.০%",
    label: "প্রাপ্তবয়স্ক পুরুষদের মধ্যে তামাক ব্যবহারের হার",
    source: "WHO GATS",
    year: "২০১৭",
    sourceUrl:
      "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
  {
    id: "female-tobacco-use",
    category: "নারী তামাক ব্যবহারকারী",
    number: "২৫.২%",
    label: "প্রাপ্তবয়স্ক নারীদের মধ্যে তামাক ব্যবহারের হার (মূলত ধোঁয়াবিহীন তামাক)",
    source: "WHO GATS",
    year: "২০১৭",
    sourceUrl:
      "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
  {
    id: "modeled-smokers-atlas",
    category: "মডেল হিসাব ধূমপায়ী",
    number: "২ কোটি ১৩ লাখ",
    label: "বাংলাদেশে ধূমপায়ীর সংখ্যা মডেল হিসাব (২০২২-এর হিসাব)",
    source: "Tobacco Atlas",
    year: "২০২৫",
    sourceUrl: "https://tobaccoatlas.org/factsheets/bangladesh/",
  },
  {
    id: "health-sector-cost",
    category: "স্বাস্থ্য খাতের ক্ষতি",
    number: "৭৩,০৬৩ কোটি টাকা",
    label:
      "স্বাস্থ্য খাতের ক্ষতি (সরাসরি চিকিৎসা ৩০,৭৭১ কোটি + কর্মক্ষমতা হারানো ৪২,২৯২ কোটি টাকা)",
    source: "ঢাকা বিশ্ববিদ্যালয় + জনস হপকিন্স",
    year: "২০২৬",
    sourceUrl:
      "https://www.economicsforhealth.org/files/research/1068/clean-economic-cost-of-tobacco-march-3-md2.pdf",
  },
  {
    id: "tobacco-tax-revenue",
    category: "তামাক কর রাজস্ব",
    number: "প্রায় ৪০,০০০ কোটি টাকা",
    label: "তামাক থেকে সরকারি কর রাজস্ব, যা ৮৭,৫৪৪ কোটি টাকার ক্ষতির অর্ধেকেরও কম",
    source: "জাতীয় রাজস্ব বোর্ড (NBR)",
    year: "২০২৪–২৫ অর্থবছর",
  },
  {
    id: "cheap-cigarette-pack",
    category: "কম দামের প্যাকেট",
    number: "৳৬২ (১০ শলাকা)",
    label: "কম দামের সিগারেট ১০ শলাকার প্যাকেট ৳৬২ — সে হিসাবে ২০ শলাকা = ৳১২৪",
    source: "জাতীয় রাজস্ব বোর্ড (NBR)",
    year: "২০২৬–২৭ অর্থবছর",
  },
  {
    id: "annual-pack-calculator",
    category: "বছরের হিসাব (ক্যালকুলেটর)",
    number: "৳৪৫,২৬০ / ৳৫১,১০০",
    label:
      "হিসাব করে দেখুন: ১ প্যাকেট = ২০ শলাকা, ৳১২৪/দিন, বছরে ৳৪৫,২৬০ (সরকারি দামে) / ৳৫১,১০০ (খুচরা, প্রতি শলাকা ৳৭)",
    source: "ব্যক্তিগত খরচের হিসাব (গবেষণা নয়)",
    year: "২০২৬",
    isCalculator: true,
  },
  {
    id: "cannabis-users",
    category: "গাঁজা ব্যবহারকারী (আলাদা হিসাব)",
    number: "৬০,৭৯,৯১৪ জন",
    label:
      "বাংলাদেশে গাঁজা ব্যবহারকারীর আলাদা আনুমানিক হিসাব (প্রায় ৬১ লাখ; একাধিক মাদক ব্যবহারকারীরা এতে ওভারল্যাপ হতে পারেন)",
    source: "BMU / মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর জরিপ (প্রকাশ: জানুয়ারি ২০২৬)",
    year: "২০২৫",
    sourceUrl:
      "https://unb.com.bd/category/Bangladesh/82-lakh-users-of-recreational-drugs-in-bangladesh-survey/178108",
  },
  {
    id: "yaba-users",
    category: "ইয়াবা ব্যবহারকারী (আলাদা হিসাব)",
    number: "২২,৯২,৭০৫ জন",
    label:
      "বাংলাদেশে ইয়াবা ব্যবহারকারীর আলাদা আনুমানিক হিসাব (প্রায় ২৩ লাখ; একাধিক মাদক ব্যবহারকারীরা এতে ওভারল্যাপ হতে পারেন)",
    source: "BMU / মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর জরিপ (প্রকাশ: জানুয়ারি ২০২৬)",
    year: "২০২৫",
    sourceUrl:
      "https://unb.com.bd/category/Bangladesh/82-lakh-users-of-recreational-drugs-in-bangladesh-survey/178108",
  },
  {
    id: "seized-yaba-ats",
    category: "জব্দ ইয়াবা/ATS",
    number: "৪,৩৫,৬২,৮১১টি",
    label: "জব্দ করা ইয়াবা/ATS — আগের বছরের চেয়ে ৯০.৬% বেশি",
    source: "মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর",
    year: "২০২৫",
  },
  {
    id: "drug-cases-accused",
    category: "মাদক মামলা ও আসামি",
    number: "৪,৩৫,৩৪৭টি মামলা",
    label: "মাদক মামলা ৪,৩৫,৩৪৭টি এবং আসামি ৫,৪৭,৪৩৯ জন",
    source: "সরকারি তথ্য",
    year: "২০২১–২০২৫",
  },
  {
    id: "unaided-quit-rate",
    category: "সাহায্য ছাড়া টিকে থাকা",
    number: "১০০ জনে ৩–৫ জন",
    label: "কোনো সাহায্য ছাড়া ৬–১২ মাস ধূমপানমুক্ত টিকে থাকেন মাত্র ৩–৫%",
    source: "Hughes et al., Addiction",
    year: "২০০৪",
  },
  {
    id: "gradual-vs-cold-turkey",
    category: "ধীরে বনাম এক কোপে বন্ধ",
    number: "দীর্ঘমেয়াদে পার্থক্য নেই",
    label: "ধীরে কমানো বনাম একবারে বন্ধে দীর্ঘমেয়াদে বড় পার্থক্য নেই (২২টি ট্রায়াল পর্যালোচনা)",
    source: "Cochrane Review",
    year: "২০১৯",
  },
  {
    id: "minutes-per-cigarette-uk",
    category: "প্রতি সিগারেটে আয়ু",
    number: "প্রায় ২০ মিনিট",
    label: "প্রতি সিগারেটে আয়ু কমে প্রায় ২০ মিনিট (যুক্তরাজ্যের গবেষণা, বাংলাদেশের নয়)",
    source: "Jackson et al., Addiction (UK)",
    year: "২০২৫",
  },
  {
    id: "lung-cancer-globocan",
    category: "ফুসফুসের ক্যান্সার",
    number: "২১,৬৯৫ রোগী / ২০,৫০২ মৃত্যু",
    label: "বাংলাদেশে বছরে ফুসফুসের ক্যান্সারে নতুন রোগী ২১,৬৯৫ জন ও মৃত্যু ২০,৫০২ জন",
    source: "GLOBOCAN (IARC / WHO)",
    year: "২০২৪",
    sourceUrl:
      "https://gco.iarc.who.int/media/globocan/factsheets/populations/50-bangladesh-fact-sheet.pdf",
  },
  {
    id: "secondhand-smoke-home",
    category: "ঘরে পরোক্ষ ধোঁয়া",
    number: "৩৯.০%",
    label: "ঘরে পরোক্ষ ধোঁয়ার শিকার ৩৯.০% — প্রায় ৪ কোটি ৮ লাখ মানুষ",
    source: "WHO GATS",
    year: "২০১৭",
    sourceUrl:
      "https://www.who.int/bangladesh/news/detail/19-09-2019-dissemination-of-findings-of-the-global-adult-tobacco-survey-(gats)-bangladesh-2017",
  },
] as const;

/**
 * Legacy-compatible summary object using ONLY verified statistics (no unsourced claims).
 */
export const healthStats = {
  annualDeaths: 199149,
  dailyDeaths: 545,
  adultTobaccoPercent: 35.3,
  adultSmokersPercent: 18.0,
  economicCostCroreBdt: 87544,
  drugUsersTotal: 8194605,
  quitAttemptPercent: 44.9,
  quitSuccessPercent: 5.5,
  cheapPackPriceBdt: 62,
  dailyPack20Bdt: 124,
  calculatorAnnualMinBdt: 45260,
  calculatorAnnualMaxBdt: 51100,
} as const;

export type HealthStats = typeof healthStats;
