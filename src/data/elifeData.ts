export const WEIGHT_LOSS_VIDEO_URL =
  "https://vidctf--assets.ro.co/jj2wf7627pjc/6JSp9VIELqDRP52QZY7X8h/e888722c5f247e8bb0aaaed768312acd/Hero_module_Ana_Cuba_Macro_Zepbound_Desktop_Update_V2.mp4";
export const SKINCARE_VIDEO_URL = "/videos/skincare.mp4";
export const MENS_HAIRLOSS_VIDEO_URL = "/videos/mens-hairloss.mp4";
export const WOMENS_HAIRLOSS_VIDEO_URL = "/videos/womens-hairloss.mp4";
export const ED_VIDEO_URL = "/videos/ed-treatment.mp4";
export const ANTI_AGING_VIDEO_URL = "/videos/anti-aging.mp4";
export const BIRTH_CONTROL_VIDEO_URL = "/videos/birth-control.mp4";
export const FLU_PREVENTION_VIDEO_URL = "/videos/flu-prevention.mp4";
export const HAY_FEVER_VIDEO_URL = "/videos/hay-fever.mp4";
export const MENOPAUSE_VIDEO_URL = "/videos/menopause-relief.mp4";
export const SUPPLEMENTS_VIDEO_URL = "/videos/supplements.mp4";
export const SLEEP_VIDEO_URL = "/videos/sleep.mp4";
export const CONSULT_DOCTOR_VIDEO_URL = "/videos/consult-doctor.mp4";

export interface ShopProductEntry {
  slug: string;
  name: string;
  brand: "Christina" | "Lekarka" | "plus RESTORE" | "Supplements";
  brandSlug: string;
  categoryType: string;
  concerns: string[];
  price: string;
  comparePrice?: string;
  kpiPrimaryLabel: string;
  kpiPrimaryValue: string;
  kpiSecondaryLabel: string;
  kpiSecondaryValue: string;
  headline: string;
  subNote: string;
  collectionUrl: string;
  img: string;
  description: string;
  highlights: {
    title: string;
    badge: string;
    detail: string;
    tone: "amber" | "cream" | "blue";
  }[];
}

export interface MedicalTreatmentCard {
  group: string;
  preTitle: string;
  title: string;
  price: string;
  tag?: string;
  url: string;
  img: string;
}

export interface MedicalServiceItem {
  id: string;
  slug: string;
  officialUrl: string;
  wheelTitle: string;
  name: string;
  subtitle: string;
  tag: string;
  desc: string;
  suitability: string;
  options: {
    name: string;
    note: string;
    detail: string;
  }[];
  treatments: MedicalTreatmentCard[];
  priceNote: string;
  shippingNote: string;
  img: string;
  video?: string;
}

export interface PillarItem {
  num: string;
  title: string;
  heading: string;
  desc: string;
  tags: string[];
  wheelIndex: number;
  href: string;
}

export interface MegamenuCard {
  tag: string;
  name: string;
  desc: string;
  img: string;
  href: string;
  wheelIndex?: number;
}

export interface MegamenuSection {
  title: string;
  seeAllHref: string;
  seeAllLabel: string;
  cards: MegamenuCard[];
}

export interface ProgramDetail {
  key: string;
  badge: string;
  rightBadge: string;
  ctaLabel: string;
  title: string;
  cardDesc: string;
  img: string;
  video?: string;
  bgClass: string;
  modalTag: string;
  modalTitle: string;
  modalDesc: string;
  href: string;
  items: { name: string; meta: string }[];
  bookingService: string;
}

export interface ShopBrandSummary {
  brand: string;
  area: string;
  collectionUrl: string;
  note: string;
  featuredProducts: { name: string; price: string }[];
  img: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HighlightCard {
  title: string;
  subtitle: string;
  body: string;
  img: string;
  alt: string;
}

export interface PartnerFirmItem {
  id: string;
  wheelName: string;
  wordmark: string;
  category: string;
  desc: string;
  href: string;
  img: string;
  bookingService?: string;
}

export interface SitemapGroup {
  section: string;
  description: string;
  links: { label: string; href: string; note: string }[];
}

export const companyInfo = {
  brand: "eLife Clinic",
  legalName: "elife株式会社 (elife Inc.)",
  address: "3-11-6 Nishigotanda, Shinagawa-ku, Sunwest Yamate Building 4F, Tokyo 141-0031",
  mission:
    "Your Wellness is Our Mission — Our mission is to provide the most accessible, affordable, personalized telehealth solutions in Japan.",
  partnerClinic: {
    name: "Wellness Plus Clinic (By Appointment Only)",
    location: "4F, VORT Gotanda, 1-27-5 Nishigotanda, Shinagawa-ku, Tokyo 141-0031",
    director: "Dr. Masayuki Oshima",
    hours:
      "Tue & Thu: 11:00–22:00 · Wed & Fri: 11:00–20:00 · Sat: 10:00–19:00 · Closed: Sun & Mon",
  },
  leadership: [
    {
      name: "Dr. Masayuki Oshima",
      role: "Director, Wellness Plus Clinic · Chairman & Medical Director, eClinic Association",
      bio: "Board-certified plastic and reconstructive surgeon with clinical experience at Niigata University Medical and Dental Hospital, Yamagata Prefectural Central Hospital, and Niigata Prefectural Central Hospital.",
    },
    {
      name: "Dr. Ayako Sekine",
      role: "Director, Violet Injection Clinic · Former Director, Ginza Medical Clinic",
      bio: "Board-certified plastic and reconstructive surgeon trained at the University of Miami Hospital with USMLE Step 1 & 2 certifications; licensed in Japan since 2014 (Showa University Hospital & Chiba Children's Hospital).",
    },
    {
      name: "Kazuma Yasui",
      role: "Chief Financial Officer (CFO)",
      bio: "Previously at Sumitomo Corp and Goldman Sachs Investment Banking Division (IBD); B.A. in Economics from Kyoto University and MBA from Columbia University.",
    },
    {
      name: "Masahiro Yasu",
      role: "Management & Operations",
      bio: "Kyoto University nuclear fusion graduate; formerly led career media product planning, HRTech, NLP & machine learning at Recruit Co., Ltd., EVP at Opn, Inc., and board member at Coconala Tech, Inc.",
    },
  ],
  sourceUrl: "https://elife.clinic/en",
  shopUrl: "https://shop.elife.clinic/en",
  headline: "Anytime. Anywhere. Free consultations.",
  consultationFee: "Consultation fee included / consultations described as free",
  doctorAvailability: "24/7, 365 days a year (appointment availability as stated on the site)",
  supportHours: "9:30 a.m.–6:30 p.m.",
  prescribingNote:
    "Prescriptions are issued by Japanese-licensed doctors at affiliated medical clinics. Medication is delivered only if prescribed by a doctor.",
  payments: ["Visa", "Mastercard", "JCB", "American Express", "Diners Club", "Paidy"],
  paymentProcessors: ["GMO Payment Gateway", "Stripe"],
  shippingMethods: [
    "Yamato Transport Neko Post",
    "Kuroneko Yu-Packet",
    "Takkyubin Compact",
    "Takkyubin",
    "Cool delivery for medicines requiring refrigeration",
  ],
  deliveryTiming:
    "Same-day dispatch may apply when consultation and payment are completed by the stated cut-off times; actual delivery depends on destination.",
  returnsPolicy:
    "Prescription medicines cannot be returned, exchanged, or cancelled after prescription confirmation. Non-prescription items also have a restrictive return/cancellation policy.",
  subscriptionPolicy:
    "Cancellation is stated to be possible at least 48 hours before the payment date without a cancellation fee.",
  loyaltyNote: "Loyalty cash-back programme",
  linePromo: "Official shop advertises a ¥3,000 gift card for adding the official LINE account (subject to current terms).",
  aboutLinks: [
    { label: "About eLife (Official Info)", href: "/about", external: "https://elife.clinic/en/info" },
    { label: "FAQ", href: "/guide", external: "https://elife.clinic/en/faq" },
    { label: "Blog / Publications", href: "/about#publications", external: "https://elife.clinic/en/publications" },
    { label: "News", href: "/about#publications", external: "https://elife.clinic/en/news" },
    { label: "Media Partners", href: "/about#publications", external: "https://elife.clinic/en/partners" },
  ],
};

export const shopCategories: string[] = [
  "ePass",
  "Special / value sets",
  "Cleansing and facial cleansers",
  "Peeling and exfoliation",
  "Toners and lotions",
  "Serums",
  "Creams and gels",
  "Lip care",
  "Eye and neck care",
  "Face masks and packs",
  "UV care / sun protection",
  "Supplements",
  "Makeup",
  "Eyelash serums",
  "Hair-care products",
];

export const shopConcerns: string[] = [
  "Diet",
  "Age spots and hyperpigmentation",
  "Itching and redness",
  "Fine lines / dry skin",
  "Anti-aging",
  "Firmness / glow",
  "Acne and acne scars",
  "Dark circles",
  "Large pores",
  "Sensitive skin",
  "Moisturizing",
  "Skin brightening",
];

export const allShopBrands: { brand: string; area: string; url: string }[] = [
  { brand: "ZO Skin Health", area: "Professional skincare", url: "https://shop.elife.clinic/collections/zo-skin" },
  { brand: "Obagi Medical", area: "Medical skincare", url: "https://shop.elife.clinic/collections/obagi-obagi-medical" },
  { brand: "Christina", area: "Professional skincare; hydration & treatment collections", url: "https://shop.elife.clinic/collections/christina" },
  { brand: "Lekarka", area: "Doctor's cosmetics / active skincare", url: "https://shop.elife.clinic/collections/lekarka" },
  { brand: "plus RESTORE", area: "Medical-channel skincare, gentle & post-treatment care", url: "https://shop.elife.clinic/collections/plus-restore" },
  { brand: "HELIOCARE", area: "Oral and topical UV-protection products", url: "https://shop.elife.clinic/collections/supplements" },
  { brand: "Pure Placenta DR", area: "Placenta supplement", url: "https://shop.elife.clinic/collections/supplements" },
  { brand: "Methuselah NMN", area: "NMN supplement", url: "https://shop.elife.clinic/collections/supplements" },
  { brand: "Wakasapri for Pro.", area: "Supplement range", url: "https://shop.elife.clinic/collections/supplements" },
  { brand: "Clinical Skin", area: "Clinical skincare", url: "https://shop.elife.clinic" },
  { brand: "NAVISION DR", area: "Doctor-oriented skincare", url: "https://shop.elife.clinic" },
  { brand: "REVISION", area: "Skincare", url: "https://shop.elife.clinic" },
  { brand: "M-Dear", area: "Skincare", url: "https://shop.elife.clinic" },
  { brand: "Luscious Lips", area: "Lip care", url: "https://shop.elife.clinic" },
  { brand: "Crystal Tomato", area: "Beauty supplement / skincare brand", url: "https://shop.elife.clinic" },
  { brand: "Collage", area: "Skincare", url: "https://shop.elife.clinic" },
  { brand: "Beautiful Skin", area: "Skincare", url: "https://shop.elife.clinic" },
  { brand: "BARNEYS NEW YORK BEAUTY", area: "Beauty products", url: "https://shop.elife.clinic" },
  { brand: "Natumedica", area: "Supplements / wellness", url: "https://shop.elife.clinic" },
  { brand: "Blueprint", area: "Wellness / supplement brand", url: "https://shop.elife.clinic" },
];

export const heroSlides = [
  {
    badge: "Weight Loss · GLP-1, Semaglutide & Tirzepatide",
    caption: "Doctor-led consultation · Only if prescribed",
    bookingService: "Weight Loss",
    img: "/images/hero-glp1.jpg",
    video: WEIGHT_LOSS_VIDEO_URL,
  },
  {
    badge: "Medical Skincare · Acne, Dark Spots & Melasma",
    caption: "Prescription skincare · Bilingual doctors available",
    bookingService: "Medical Skincare",
    img: "/images/skincare-derm.jpg",
    video: SKINCARE_VIDEO_URL,
  },
  {
    badge: "Men's Hair Loss (AGA) · Crown & Hairline Care",
    caption: "Individual medicines & sets · Discreet delivery",
    bookingService: "Men's Hair Loss",
    img: "/images/hair-regrowth.jpg",
    video: MENS_HAIRLOSS_VIDEO_URL,
  },
  {
    badge: "ED Treatment / Men's Sexual Health",
    caption: "ED, TRT & HIV prevention information · 100% online",
    bookingService: "ED Treatment / Men's Sexual Health",
    img: "/images/ed-vitality.jpg",
    video: ED_VIDEO_URL,
  },
];

export const elifeSpecialties: MedicalServiceItem[] = [
  {
    id: "weight-loss",
    slug: "weight-loss",
    officialUrl: "https://elife.clinic/en/category/diet",
    wheelTitle: "Weight Loss",
    name: "Weight Loss",
    subtitle: "GLP-1, Semaglutide & Tirzepatide",
    tag: "Medical Weight Loss · elife.clinic/en/category/diet",
    desc: "Long-term weight-management support through online medical consultation. Explains weight-loss medicines affecting appetite, metabolism, fat absorption, and blood-sugar control—including GLP-1 options referencing Semaglutide (Ozempic/Rybelsus) and Tirzepatide (Mounjaro). Delivered only if prescribed by a doctor.",
    suitability:
      "Designed for people who struggle with restrictive diets, exercise routines, or time for in-person clinic visits; results depend on continued treatment and healthy lifestyle practices.",
    options: [
      {
        name: "GLP-1 & Semaglutide-Related Options",
        note: "Ozempic / Rybelsus references",
        detail: "Prescription-related treatments evaluated during your online consultation; exact eligibility and pricing are shown in the live treatment selector.",
      },
      {
        name: "Tirzepatide-Related Options",
        note: "Mounjaro reference",
        detail: "Dual-pathway weight-management option; supplied only if prescribed by a Japanese-licensed physician.",
      },
      {
        name: "Other Weight-Management Options",
        note: "Doctor-led assessment",
        detail: "Additional prescription options discussed alongside clinical comparison content during your medical evaluation.",
      },
    ],
    treatments: [
      {
        group: "GLP-1 Medication",
        preTitle: "Injectable GLP-1",
        title: "Zepbound®",
        price: "Starting at ¥1,033/day",
        url: "https://elife.clinic/en/product/zepbound",
        img: "/images/medical/diet-zepbound.webp",
      },
      {
        group: "GLP-1 Medication",
        preTitle: "Injectable GLP-1",
        title: "Wegovy®",
        price: "Starting at ¥833/day",
        url: "https://elife.clinic/en/product/wegovy",
        img: "/images/medical/diet-wegovy.webp",
      },
      {
        group: "GLP-1 Medication",
        preTitle: "Injectable GLP-1 + GIP",
        title: "Mounjaro®",
        price: "Starting at ¥999/day",
        url: "https://elife.clinic/en/product/mounjaro",
        img: "/images/medical/diet-mounjaro.webp",
      },
      {
        group: "GLP-1 Medication",
        preTitle: "Injectable GLP-1",
        title: "Ozempic®",
        price: "Starting at ¥786/day",
        url: "https://elife.clinic/en/product/ozempic",
        img: "/images/medical/diet-ozempic.webp",
      },
      {
        group: "GLP-1 Medication",
        preTitle: "Oral GLP-1",
        title: "Rybelsus®",
        price: "Starting at ¥223/day",
        url: "https://elife.clinic/en/product/rybelsus",
        img: "/images/medical/diet-rybelsus.webp",
      },
      {
        group: "GLP-1 Medication",
        preTitle: "Injectable GLP-1",
        title: "Saxenda®",
        price: "Starting at ¥658/day",
        tag: "Sold out",
        url: "https://elife.clinic/en/product/saxenda",
        img: "/images/medical/diet-saxenda.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "SGLT-2 Inhibitors",
        title: "Forxiga, Canaglu, etc.",
        price: "Starting at ¥192/day",
        url: "https://elife.clinic/en/product/sglt2",
        img: "/images/medical/diet-forxiga-canaglu-etc.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "Herbal Medicine",
        title: "Kampo",
        price: "Starting at ¥136/day",
        url: "https://elife.clinic/en/product/bofutsushosan",
        img: "/images/medical/diet-kampo.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "Supplement",
        title: "GLP-1 Probiotic",
        price: "Starting at ¥333/day",
        url: "https://shop.elife.clinic/en/products/pendulum",
        img: "/images/medical/diet-glp-1-probiotic.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "Supplement",
        title: "BE-MAX Acti-Shape",
        price: "Starting at ¥234/day",
        url: "https://shop.elife.clinic/collections/supplements/products/be-max-acti-shape-jelly",
        img: "/images/medical/diet-be-max-acti-shape.webp",
      },
    ],
    priceNote: "Starting at ¥136/day · Consultation fee included",
    shippingNote: "Yamato Transport (cool delivery for refrigerated medicines)",
    img: "/images/hero-glp1.jpg",
    video: WEIGHT_LOSS_VIDEO_URL,
  },
  {
    id: "medical-skincare",
    slug: "medical-skincare",
    officialUrl: "https://elife.clinic/en/category/skin",
    wheelTitle: "Medical Skincare",
    name: "Medical Skincare",
    subtitle: "Prescription Dermatology",
    tag: "Medical Skincare · elife.clinic/en/category/skin",
    desc: "Doctor-led skincare using prescription-required medication for skin irritation, acne, dark spots, and melasma. Distinct from the non-prescription cosmetics sold separately in the official online shop.",
    suitability:
      "Suitable for people with persistent acne, age-related skin concerns, or limited time for in-person clinic visits—with bilingual doctors, free consultations, and follow-ups.",
    options: [
      {
        name: "Prescription Acne & Irritation Care",
        note: "Doctor-assessed treatment plans",
        detail: "Targeted prescription medicines determined through online medical review.",
      },
      {
        name: "Dark Spots & Melasma Regimens",
        note: "Prescription skincare",
        detail: "Personalized medical skincare options distinct from retail shop cosmetics.",
      },
      {
        name: "Non-Prescription Shop Skincare (Separate)",
        note: "shop.elife.clinic/en",
        detail: "Retail doctor's cosmetics from Christina, Lekarka, plus RESTORE, ZO Skin Health, and Obagi Medical.",
      },
    ],
    treatments: [
      {
        group: "Skincare Treatments",
        preTitle: "For acne & anti-aging",
        title: "Tretinoin Cream",
        price: "Starting at ¥217/day",
        tag: "NEW",
        url: "https://elife.clinic/en/product/tretinoin-cream",
        img: "/images/medical/skin-tretinoin-cream.webp",
      },
      {
        group: "Skincare Treatments",
        preTitle: "Treats Irritation",
        title: "Skincare Basic Set",
        price: "Starting at ¥134/day",
        url: "https://elife.clinic/en/product/skincare-basic-set",
        img: "/images/medical/skin-skincare-basic-set.webp",
      },
      {
        group: "Skincare Treatments",
        preTitle: "For Severe Acne",
        title: "Isotretinoin",
        price: "Starting at ¥320/day",
        url: "https://elife.clinic/en/product/isotretinoin",
        img: "/images/medical/skin-isotretinoin.webp",
      },
      {
        group: "Skincare Treatments",
        preTitle: "Treats Hyperpigmentation & Melasma",
        title: "Spot & Dullness Correction Set",
        price: "Starting at ¥184/day",
        url: "https://elife.clinic/en/product/skincare-spotdullness-correction",
        img: "/images/medical/skin-spot-dullness-correction-set.webp",
      },
      {
        group: "Skincare Treatments",
        preTitle: "Treats Wrinkles, Sagging, and Dullness",
        title: "Healing and Repair Set",
        price: "Starting at ¥184/day",
        url: "https://elife.clinic/en/product/skincare-healing-and-repair",
        img: "/images/medical/skin-healing-and-repair-set.webp",
      },
      {
        group: "Skincare Treatments",
        preTitle: "Treats Acne and Rough Skin",
        title: "Skin Renewal Boost Set",
        price: "Starts at ¥184/day",
        url: "https://elife.clinic/en/product/skincare-renewal-boost",
        img: "/images/medical/skin-skin-renewal-boost-set.webp",
      },
    ],
    priceNote: "Starting at ¥134/day · Consultation fee included",
    shippingNote: "Yamato Transport (Neko Post, Compact, or Takkyubin)",
    img: "/images/skincare-derm.jpg",
    video: SKINCARE_VIDEO_URL,
  },
  {
    id: "hormone-replacement-therapy",
    slug: "hormone-replacement-therapy",
    officialUrl: "https://elife.clinic/en/category/hrt",
    wheelTitle: "HRT & Menopause",
    name: "Hormone Replacement Therapy",
    subtitle: "Perimenopause & Menopause Care",
    tag: "HRT · elife.clinic/en/category/hrt",
    desc: "Women's hormone replacement therapy (HRT) supplementing or replacing hormones that decline with age to help reduce symptoms associated with perimenopause and menopause.",
    suitability:
      "For women experiencing perimenopausal or menopausal hormonal shifts seeking online consultation with bilingual doctors and discreet home delivery.",
    options: [
      {
        name: "HRT Treatment Options",
        note: "Clinician-confirmed strengths",
        detail: "Exact prescription products and strengths are confirmed in the live treatment selector and by the prescribing doctor.",
      },
      {
        name: "Find What's Right For You Assessment",
        note: "Smartphone or PC questionnaire",
        detail: "Guided intake reviewing symptom profile prior to your 1-on-1 medical consultation.",
      },
    ],
    treatments: [
      {
        group: "Treatment Options",
        preTitle: "Estrogen Tablets",
        title: "Estriel® 1mg",
        price: "Starting at ¥99/day",
        url: "https://elife.clinic/en/product/estriel",
        img: "/images/medical/hrt-estriel-1mg.webp",
      },
      {
        group: "Treatment Options",
        preTitle: "Female Testosterone Cream",
        title: "AndroFeme® 1",
        price: "Starting at ¥331/day",
        url: "https://elife.clinic/en/product/androfeme",
        img: "/images/medical/hrt-androfeme-1.webp",
      },
    ],
    priceNote: "Starting at ¥99/day · Consultation fee included",
    shippingNote: "Yamato Transport discreet delivery",
    img: "/images/womens-health.jpg",
    video: MENOPAUSE_VIDEO_URL,
  },
  {
    id: "ed-treatment",
    slug: "ed-treatment",
    officialUrl: "https://elife.clinic/en/category/ed",
    wheelTitle: "ED & Men's Health",
    name: "ED Treatment / Men's Sexual Health",
    subtitle: "ED, TRT & HIV Prevention",
    tag: "Men's Sexual Health · elife.clinic/en/category/ed",
    desc: "Men's sexual-health services covering erectile dysfunction (ED) treatment, testosterone replacement therapy (TRT), HIV prevention information, and other men's-health treatments via online consultation and discreet delivery.",
    suitability:
      "For men seeking confidential smartphone or PC assessment with Japanese-licensed doctors without visiting a physical clinic.",
    options: [
      {
        name: "ED Prescription Medicines",
        note: "Doctor assessment",
        detail: "Confirmed in the live treatment selector after medical questionnaire and doctor consultation.",
      },
      {
        name: "TRT & Men's-Health Treatments",
        note: "Hormone & wellness evaluation",
        detail: "Referenced in the men's sexual-health service; current availability confirmed during live intake.",
      },
      {
        name: "HIV Prevention Information",
        note: "Sexual-health guidance",
        detail: "Covered alongside ED and men's-health services during confidential online consultations.",
      },
    ],
    treatments: [
      {
        group: "ED Treatment Medication",
        preTitle: "Sildenafil 50mg",
        title: "Generic for Viagra®",
        price: "Starting at ¥790/pill",
        url: "https://elife.clinic/en/product/sildenafil",
        img: "/images/medical/ed-generic-for-viagra.webp",
      },
      {
        group: "ED Treatment Medication",
        preTitle: "For Longer-Lasting Results",
        title: "Generic for Cialis®",
        price: "Starting at ¥1,090/pill",
        url: "https://elife.clinic/en/product/tadalafil20",
        img: "/images/medical/ed-generic-for-cialis.webp",
      },
      {
        group: "ED Treatment Medication",
        preTitle: "For Quick Results",
        title: "Generic for Levitra®",
        price: "Starting at ¥1,490/pill",
        url: "https://elife.clinic/en/product/vardenafil",
        img: "/images/medical/ed-generic-for-levitra.webp",
      },
      {
        group: "ED Treatment Medication",
        preTitle: "Film Type",
        title: "Viagra® OD Film 50mg",
        price: "Starting at ¥740/sheet",
        url: "https://elife.clinic/en/product/viagra-film",
        img: "/images/medical/ed-viagra-od-film-50mg.webp",
      },
      {
        group: "ED Treatment Medication",
        preTitle: "For ED and Premature Ejaculation",
        title: "Tadaros-D",
        price: "Starting at ¥495/pill",
        url: "https://elife.clinic/en/product/tadarosd",
        img: "/images/medical/ed-tadaros-d.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "Testosterone Cream",
        title: "GLOWMIN®",
        price: "Starting at ¥166/day",
        tag: "NEW",
        url: "https://shop.elife.clinic/en/products/glomin",
        img: "/images/medical/ed-glowmin.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "HIV PrEP",
        title: "Alafevir EM",
        price: "Starting at ¥184/day",
        tag: "NEW",
        url: "https://elife.clinic/en/product/alafevirem",
        img: "/images/medical/ed-alafevir-em.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "Testosterone Replacement Therapy",
        title: "AndroForte® 5 Cream",
        price: "Starting at ¥495/day",
        url: "https://elife.clinic/en/product/androforte",
        img: "/images/medical/ed-androforte-5-cream.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "For Anti-Aging",
        title: "Tadalafil 5mg",
        price: "Starting at ¥176/day",
        url: "https://elife.clinic/en/product/tadalafil5",
        img: "/images/medical/ed-tadalafil-5mg.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "For Premature Ejaculation",
        title: "Poxet",
        price: "Starting at ¥585/pill",
        url: "https://elife.clinic/en/product/poxet",
        img: "/images/medical/ed-poxet.webp",
      },
      {
        group: "Other Treatments",
        preTitle: "Testosterone Replacement Therapy",
        title: "Cernos Capsules",
        price: "Starting at ¥342/day",
        url: "https://elife.clinic/en/product/cernos",
        img: "/images/medical/ed-cernos-capsules.webp",
      },
    ],
    priceNote: "Starting at ¥495/pill · Consultation fee included",
    shippingNote: "Yamato Transport discreet doorstep delivery",
    img: "/images/ed-vitality.jpg",
    video: ED_VIDEO_URL,
  },
  {
    id: "mens-hair-loss",
    slug: "mens-hair-loss",
    officialUrl: "https://elife.clinic/en/category/aga",
    wheelTitle: "Men's Hair Loss",
    name: "Men's Hair Loss",
    subtitle: "Androgenetic Alopecia (AGA)",
    tag: "AGA · elife.clinic/en/category/aga",
    desc: "Online treatment options for androgenetic alopecia (AGA), explaining how testosterone conversion to DHT affects hair follicles and causes thinning at the crown and hairline. Offers individual medicines and customizable combination sets/plans.",
    suitability:
      "For men experiencing progressive hair loss or thinning at the crown or hairline who prefer discreet online consultations and home delivery.",
    options: [
      {
        name: "Individual Hair-Loss Medicines",
        note: "Medical eligibility review",
        detail: "Exact current medicine list and SKU pricing confirmed in the live treatment selector after doctor review.",
      },
      {
        name: "Customizable Combination Sets & Plans",
        note: "Personalized AGA care",
        detail: "Tailored combinations of AGA medications prescribed only if deemed appropriate by a physician.",
      },
    ],
    treatments: [
      {
        group: "Individual Medications",
        preTitle: "Combo formulation",
        title: "Oral Tablet Minoxidil + Finasteride",
        price: "Starting at ¥166/day",
        tag: "NEW",
        url: "https://elife.clinic/en/product/minwin-f",
        img: "/images/medical/aga-oral-tablet-minoxidil-finasteride.webp",
      },
      {
        group: "Individual Medications",
        preTitle: "Advanced formulation",
        title: "Topical Minoxidil + Finasteride",
        price: "Starting at ¥166/day",
        tag: "NEW",
        url: "https://elife.clinic/en/product/marxtop-f",
        img: "/images/medical/aga-topical-minoxidil-finasteride.webp",
      },
      {
        group: "Individual Medications",
        preTitle: "Extra Strength Hair Loss Prevention",
        title: "Dutasteride",
        price: "Starting at ¥128/day",
        url: "https://elife.clinic/en/product/dutasteride",
        img: "/images/medical/aga-dutasteride.webp",
      },
      {
        group: "Individual Medications",
        preTitle: "Hair Loss Prevention",
        title: "Finasteride",
        price: "Starting at ¥167/day",
        url: "https://elife.clinic/en/product/finasteride",
        img: "/images/medical/aga-finasteride.webp",
      },
      {
        group: "Individual Medications",
        preTitle: "For Hair Growth",
        title: "Minoxidil",
        price: "Starting at ¥128/day",
        url: "https://elife.clinic/en/product/noxidil",
        img: "/images/medical/aga-minoxidil.webp",
      },
      {
        group: "Sets & Plans",
        preTitle: "More Effective Results",
        title: "Dutasteride Minoxidil 5mg",
        price: "Starting at ¥224/day",
        url: "https://elife.clinic/en/product/dutasteride-noxidil",
        img: "/images/medical/aga-dutasteride-minoxidil-5mg.webp",
      },
      {
        group: "Sets & Plans",
        preTitle: "More Effective Results",
        title: "Dutasteride Minoxidil 10mg",
        price: "Starting at ¥290/day",
        url: "https://elife.clinic/en/product/dutasteride-noxidil",
        img: "/images/medical/aga-dutasteride-minoxidil-10mg.webp",
      },
      {
        group: "Sets & Plans",
        preTitle: "Less Side Effects",
        title: "Finasteride Minoxidil 5mg",
        price: "Starting at ¥271/day",
        url: "https://elife.clinic/en/product/finasteride-noxidil",
        img: "/images/medical/aga-finasteride-minoxidil-5mg.webp",
      },
      {
        group: "Sets & Plans",
        preTitle: "Less Side Effects",
        title: "Finasteride Minoxidil 10mg",
        price: "Starting at ¥352/day",
        url: "https://elife.clinic/en/product/finasteride-noxidil",
        img: "/images/medical/aga-finasteride-minoxidil-10mg.webp",
      },
    ],
    priceNote: "Starting at ¥128/day · Consultation fee included",
    shippingNote: "Yamato Transport Neko Post / Takkyubin",
    img: "/images/hair-regrowth.jpg",
    video: MENS_HAIRLOSS_VIDEO_URL,
  },
  {
    id: "womens-hair-loss",
    slug: "womens-hair-loss",
    officialUrl: "https://elife.clinic/en/category/faga",
    wheelTitle: "Women's Hair Loss",
    name: "Women's Hair Loss",
    subtitle: "Female Pattern Hair Loss (FPHL)",
    tag: "FAGA · elife.clinic/en/category/faga",
    desc: "Online treatment for female androgenetic alopecia / female pattern hair loss (FPHL), addressing thinning linked to hormonal changes, PCOS, and menopause-related fluctuations—as well as hair loss affecting younger women.",
    suitability:
      "For women noticing diffuse thinning or hormonal hair-density changes around menopause or earlier, with private online doctor evaluation.",
    options: [
      {
        name: "Women's Hair-Loss Treatment Options",
        note: "Doctor-assessed plans",
        detail: "Exact medicines and plans confirmed through the live treatment selector and clinician evaluation.",
      },
    ],
    treatments: [
      {
        group: "Treatments",
        preTitle: "All-in-One Care Plan",
        title: "Pantogar® + Minoxidil",
        price: "Starting at ¥344/day",
        url: "https://elife.clinic/en/product/pantogar-noxidil",
        img: "/images/medical/faga-pantogar-minoxidil.webp",
      },
      {
        group: "Treatments",
        preTitle: "For Hair Growth",
        title: "Minoxidil",
        price: "Starting at ¥128/day",
        url: "https://elife.clinic/en/product/noxidil",
        img: "/images/medical/faga-minoxidil.webp",
      },
      {
        group: "Treatments",
        preTitle: "Hair + Nail Supplement",
        title: "Pantogar® Capsules",
        price: "Starting at ¥300/day",
        url: "https://elife.clinic/en/product/pantogar",
        img: "/images/medical/faga-pantogar-capsules.webp",
      },
    ],
    priceNote: "Starting at ¥128/day · Consultation fee included",
    shippingNote: "Yamato Transport discreet delivery",
    img: "/images/womens-faga.jpg",
    video: WOMENS_HAIRLOSS_VIDEO_URL,
  },
  {
    id: "anti-aging",
    slug: "anti-aging",
    officialUrl: "https://elife.clinic/en/category/anti-aging",
    wheelTitle: "Anti-Aging",
    name: "Anti-Aging",
    subtitle: "Placenta Extract & NMN",
    tag: "Anti-Aging · elife.clinic/en/category/anti-aging",
    desc: "Beauty, wellness, and long-term health support addressing dullness, reduced skin firmness, fatigue, and lower stamina. Clearly distinguishes doctor-led telemedicine treatments from non-prescription shop supplements like Pure Placenta D.R. and Methuselah N.M.N.",
    suitability:
      "For adults interested in long-term wellness, skin firmness, and vitality—either via doctor-led care or non-prescription shop products.",
    options: [
      {
        name: "Doctor-Led Anti-Aging Treatments",
        note: "Placenta- & NMN-related medical options",
        detail: "Available only after online medical consultation and doctor prescription.",
      },
      {
        name: "Non-Prescription Shop Supplements",
        note: "shop.elife.clinic/collections/supplements",
        detail: "Pure Placenta D.R. (¥19,980, compare ¥32,500) and Methuselah N.M.N. (¥59,980, compare ¥74,980).",
      },
    ],
    treatments: [
      {
        group: "Telemedicine",
        preTitle: "Prevents glucose-related aging",
        title: "SGLT2 Inhibitors",
        price: "Starting at ¥366/day",
        url: "https://elife.clinic/en/product/antiaging-sglt2",
        img: "/images/medical/anti-aging-sglt2-inhibitors.webp",
      },
      {
        group: "Telemedicine",
        preTitle: "Promotes cellular longevity",
        title: "Metformin",
        price: "Starting at ¥53/day",
        url: "https://elife.clinic/en/product/antiaging-metformin",
        img: "/images/medical/anti-aging-metformin.webp",
      },
      {
        group: "Telemedicine",
        preTitle: "Healthy blood flow and vitality",
        title: "Tadalafil 5mg",
        price: "Starting at ¥176/day",
        url: "https://elife.clinic/en/product/antiaging-tadalafil5",
        img: "/images/medical/anti-aging-tadalafil-5mg.webp",
      },
      {
        group: "Telemedicine",
        preTitle: "Testosterone Replacement Therapy",
        title: "Androforte® 5 Cream",
        price: "Starting at ¥664/day",
        url: "https://elife.clinic/en/product/antiaging-androforte",
        img: "/images/medical/anti-aging-androforte-5-cream.webp",
      },
      {
        group: "Telemedicine",
        preTitle: "Testosterone Replacement Therapy",
        title: "Cernos Capsules",
        price: "Starting at ¥342/day",
        url: "https://elife.clinic/en/product/antiaging-cernos",
        img: "/images/medical/anti-aging-cernos-capsules.webp",
      },
      {
        group: "elife Official Shop (No Prescription Required)",
        preTitle: "Boosts energy and improves skin",
        title: "Placenta Supplements",
        price: "¥19,980 (Official Shop)",
        url: "https://shop.elife.clinic/en/products/pure-placenta-d-r",
        img: "/images/medical/anti-aging-placenta-supplements.webp",
      },
      {
        group: "elife Official Shop (No Prescription Required)",
        preTitle: "For fatigue and immune support",
        title: "N.M.N. Supplements",
        price: "From ¥59,980 (Official Shop)",
        url: "https://shop.elife.clinic/en/search?q=NMN",
        img: "/images/medical/anti-aging-n-m-n-supplements.webp",
      },
    ],
    priceNote: "Starting at ¥53/day · Shop SKUs clearly separated",
    shippingNote: "Yamato Transport nationwide delivery",
    img: "/images/anti-aging-nmn.jpg",
    video: ANTI_AGING_VIDEO_URL,
  },
  {
    id: "birth-control",
    slug: "birth-control",
    officialUrl: "https://elife.clinic/en/category/bc",
    wheelTitle: "Birth Control",
    name: "Birth Control",
    subtitle: "Online Contraceptive Care",
    tag: "Birth Control · Linked from Medical Services Navigation",
    desc: "Online medical consultation and prescription-based birth control care accessible from your smartphone or PC. Linked from the English Medical Services navigation (sharing the Medical Skincare category route on elife.clinic/en).",
    suitability:
      "For women seeking convenient, 24/7 appointment booking with Japanese-licensed or English-speaking physicians and discreet delivery.",
    options: [
      {
        name: "Doctor-Assessed Contraceptive Plans",
        note: "Medical questionnaire & consultation",
        detail: "Prescription issued only if approved by an affiliated Japanese-licensed doctor.",
      },
    ],
    treatments: [
      {
        group: "Treatment Options",
        preTitle: "Daily pill",
        title: "Birth Control Pills",
        price: "Starting at ¥107/day",
        url: "https://elife.clinic/en/product/birth-control-pills",
        img: "/images/medical/bc-birth-control-pills.webp",
      },
      {
        group: "Treatment Options",
        preTitle: "Emergency Contraception",
        title: "ella® Morning-after Pill",
        price: "¥13,980/pill",
        url: "https://elife.clinic/en/product/ella",
        img: "/images/medical/bc-ella-morning-after-pill.webp",
      },
    ],
    priceNote: "Starting at ¥107/day · 24/7 online booking",
    shippingNote: "Yamato Transport discreet delivery",
    img: "/images/womens-health.jpg",
    video: BIRTH_CONTROL_VIDEO_URL,
  },
  {
    id: "flu-prevention",
    slug: "flu-prevention",
    officialUrl: "https://elife.clinic/en/category/flu-prevention",
    wheelTitle: "Flu Prevention",
    name: "Flu Prevention",
    subtitle: "48-Hour Post-Contact Window",
    tag: "Flu Prevention · elife.clinic/en/category/flu-prevention",
    desc: "Online consultation for preventive influenza medication options discussed in relation to exposure to influenza and the stated 48-hour post-contact context, intended to reduce the chance of developing symptoms after exposure.",
    suitability:
      "For individuals seeking prompt online doctor assessment after influenza contact without waiting in crowded clinics.",
    options: [
      {
        name: "Flu-Prevention Prescription Options",
        note: "48-hour post-contact context",
        detail: "Specific drug names, availability, and eligibility are confirmed with the current treatment selector and clinician.",
      },
    ],
    treatments: [
      {
        group: "Treatment Options",
        preTitle: "Oseltamivir 75mg",
        title: "Generic for Tamiflu®",
        price: "¥7,980/10 pills",
        url: "https://elife.clinic/en/product/oseltamivir",
        img: "/images/medical/flu-prevention-generic-for-tamiflu.webp",
      },
      {
        group: "Treatment Options",
        preTitle: "Single-Dose Flu Prevention",
        title: "Xofluza®",
        price: "¥10,980/2 pills",
        url: "https://elife.clinic/en/product/xofluza",
        img: "/images/medical/flu-prevention-xofluza.webp",
      },
    ],
    priceNote: "Starting at ¥7,980/10 pills · Prompt dispatch subject to cut-off",
    shippingNote: "Yamato Transport nationwide delivery",
    img: "/images/seasonal-care.jpg",
    video: FLU_PREVENTION_VIDEO_URL,
  },
  {
    id: "hay-fever",
    slug: "hay-fever",
    officialUrl: "https://elife.clinic/en/category/hay-fever",
    wheelTitle: "Hay Fever",
    name: "Hay Fever Treatment",
    subtitle: "Kafunsho · Cedar & Cypress Pollen",
    tag: "Hay Fever · elife.clinic/en/category/hay-fever",
    desc: "Online treatment for seasonal allergic rhinitis / Japanese pollen allergy (kafunsho), addressing cedar and cypress pollen allergens through general antihistamine action and customizable treatment plans.",
    suitability:
      "For people experiencing severe seasonal symptoms, preparing ahead of pollen season, or unable to visit a clinic in person.",
    options: [
      {
        name: "Customizable Hay-Fever / Allergic-Rhinitis Plans",
        note: "Antihistamine action",
        detail: "Current medicine names and strengths are confirmed in the live treatment selector and doctor consultation.",
      },
    ],
    treatments: [
      {
        group: "Treatment Options",
        preTitle: "Non-drowsy formula",
        title: "Bilanoa® OD",
        price: "Starting at ¥100/day",
        url: "https://elife.clinic/en/product/bilanoa-od",
        img: "/images/medical/hay-fever-bilanoa-od.webp",
      },
      {
        group: "Treatment Options",
        preTitle: "Relief for stubborn allergies",
        title: "Generic for Xyzal®",
        price: "Starting at ¥45/day",
        url: "https://elife.clinic/en/product/levocetirizine",
        img: "/images/medical/hay-fever-generic-for-xyzal.webp",
      },
    ],
    priceNote: "Starting at ¥45/day · 24/7 online booking",
    shippingNote: "Yamato Transport nationwide delivery",
    img: "/images/seasonal-care.jpg",
    video: HAY_FEVER_VIDEO_URL,
  },
  {
    id: "sleep",
    slug: "sleep",
    officialUrl: "https://elife.clinic/en/category/sleep",
    wheelTitle: "Sleep",
    name: "Sleep",
    subtitle: "Sleep Difficulties & Support",
    tag: "Sleep · elife.clinic/en/category/sleep",
    desc: "Online support for people experiencing difficulty falling asleep, waking during the night, or early waking—discussing contributors like stress, aging, and lifestyle/environmental changes, plus how poor sleep affects energy, focus, mood, and daily life.",
    suitability:
      "For adults experiencing ongoing sleep difficulties seeking private online assessment with Japanese-licensed doctors.",
    options: [
      {
        name: "Sleep-Related Prescription Options",
        note: "Doctor-led suitability review",
        detail: "Exact medicines and suitability are determined individually through the doctor-led consultation process.",
      },
    ],
    treatments: [
      {
        group: "Treatment Options",
        preTitle: "Sleep aid medicine",
        title: "Vorzzz®",
        price: "Starting at ¥213/day",
        url: "https://elife.clinic/en/product/vorzzz",
        img: "/images/medical/sleep-vorzzz.webp",
      },
      {
        group: "Treatment Options",
        preTitle: "Sleep aid medicine",
        title: "Dayvigo®",
        price: "Starting at ¥200/day",
        url: "https://elife.clinic/en/product/dayvigo",
        img: "/images/medical/sleep-dayvigo.webp",
      },
    ],
    priceNote: "Starting at ¥200/day · 24/7 booking",
    shippingNote: "Yamato Transport nationwide delivery",
    img: "/images/sleep-longevity.jpg",
    video: SLEEP_VIDEO_URL,
  },
];

export const shopProductCatalog: ShopProductEntry[] = [
  // 5.1 Christina (10 exact SKUs)
  {
    slug: "christina-theraskin-hyaluronic-serum",
    name: "CHRISTINA THERASKIN Hyaluronic Serum 30 ml",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Serums",
    concerns: ["Fine lines / dry skin", "Moisturizing", "Firmness / glow"],
    price: "¥8,250",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥8,250",
    kpiSecondaryLabel: "Collection",
    kpiSecondaryValue: "Christina",
    headline: "Hydrating hyaluronic-acid serum from Christina's clinical line.",
    subNote: "Hydrating / hyaluronic-acid serum (30 ml)",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-theraskin-hyaluronic-serum.png",
    description:
      "Hydrating hyaluronic-acid serum available via the official eLife shop Christina collection. First-subscription 20% discount coupon may be offered with counselling.",
    highlights: [
      { title: "Listed Price", badge: "¥8,250", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Serum · 30 ml", detail: "Hydrating hyaluronic-acid formula", tone: "cream" },
      { title: "Shop Channel", badge: "Non-Prescription", detail: "Sold via shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-unstress-total-serenity-serum",
    name: "UNSTRESS Total Serenity Serum",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Serums",
    concerns: ["Sensitive skin", "Itching and redness", "Moisturizing"],
    price: "¥14,300",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥14,300",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Serum",
    headline: "Calming UNSTRESS serum from Christina.",
    subNote: "Christina UNSTRESS collection serum",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-unstress-total-serenity-serum.png",
    description:
      "Serum from the Christina UNSTRESS skincare collection on shop.elife.clinic.",
    highlights: [
      { title: "Listed Price", badge: "¥14,300", detail: "Official shop price at capture", tone: "amber" },
      { title: "Collection", badge: "UNSTRESS", detail: "Christina professional skincare", tone: "cream" },
      { title: "Delivery Note", badge: "45-Day Cadence", detail: "Select Christina subscriptions deliver every 45 days", tone: "blue" },
    ],
  },
  {
    slug: "christina-unstress-stabilizing-toner-i",
    name: "UNSTRESS Stabilizing Toner I",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Toners and lotions",
    concerns: ["Sensitive skin", "Itching and redness"],
    price: "¥7,700",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥7,700",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Toner",
    headline: "Stabilizing facial toner from Christina UNSTRESS.",
    subNote: "Christina UNSTRESS toner",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-unstress-stabilizing-toner-i.png",
    description:
      "Toner from the Christina UNSTRESS collection available in the official eLife online shop.",
    highlights: [
      { title: "Listed Price", badge: "¥7,700", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Toner", detail: "Toners and lotions category", tone: "cream" },
      { title: "Counselling Offer", badge: "20% Off Sub", detail: "First-subscription coupon shown with counselling", tone: "blue" },
    ],
  },
  {
    slug: "christina-unstress-gentle-cleansing-milk",
    name: "UNSTRESS Gentle Cleansing Milk",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Cleansing and facial cleansers",
    concerns: ["Sensitive skin", "Moisturizing"],
    price: "¥7,700",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥7,700",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Cleanser",
    headline: "Gentle cleansing milk from Christina UNSTRESS.",
    subNote: "Cleansing milk",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-unstress-gentle-cleansing-milk.png",
    description:
      "Gentle cleansing milk listed in the official eLife shop Christina collection.",
    highlights: [
      { title: "Listed Price", badge: "¥7,700", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Cleansing Milk", detail: "Cleansing and facial cleansers", tone: "cream" },
      { title: "Collection", badge: "Christina", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-unstress-harmonizing-night-cream-i",
    name: "UNSTRESS Harmonizing Night Cream I",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Creams and gels",
    concerns: ["Fine lines / dry skin", "Moisturizing", "Sensitive skin"],
    price: "¥14,300",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥14,300",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Night Cream",
    headline: "Harmonizing overnight cream from Christina UNSTRESS.",
    subNote: "Night cream",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-unstress-harmonizing-night-cream-i.png",
    description:
      "Night cream listed in the official eLife shop Christina UNSTRESS collection.",
    highlights: [
      { title: "Listed Price", badge: "¥14,300", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Night Cream", detail: "Creams and gels category", tone: "cream" },
      { title: "Collection", badge: "Christina", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-biophyto-herbal-complex",
    name: "BIOPHYTO Herbal Complex",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Peeling and exfoliation",
    concerns: ["Acne and acne scars", "Large pores", "Firmness / glow"],
    price: "¥12,100",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥12,100",
    kpiSecondaryLabel: "Line",
    kpiSecondaryValue: "BIOPHYTO",
    headline: "Botanical skincare treatment from Christina BIOPHYTO.",
    subNote: "Skincare treatment product",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-biophyto-herbal-complex.png",
    description:
      "Skincare treatment product in the Christina BIOPHYTO collection on shop.elife.clinic.",
    highlights: [
      { title: "Listed Price", badge: "¥12,100", detail: "Official shop price at capture", tone: "amber" },
      { title: "Line", badge: "BIOPHYTO", detail: "Christina treatment product", tone: "cream" },
      { title: "Shop Link", badge: "Official Shop", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-absolute-detox-serum",
    name: "Absolute Detox Serum",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Serums",
    concerns: ["Firmness / glow", "Acne and acne scars"],
    price: "¥9,900",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥9,900",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Serum",
    headline: "Clarifying serum from Christina.",
    subNote: "Christina skincare serum",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-absolute-detox-serum.png",
    description:
      "Detox serum listed in the official eLife shop Christina collection.",
    highlights: [
      { title: "Listed Price", badge: "¥9,900", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Serum", detail: "Serums category", tone: "cream" },
      { title: "Collection", badge: "Christina", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-fresshing-toner",
    name: "Fresshing Toner (フレッシングトナー)",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Toners and lotions",
    concerns: ["Large pores", "Acne and acne scars"],
    price: "¥6,600",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥6,600",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Toner",
    headline: "Refreshing facial toner from Christina.",
    subNote: "Christina toner (フレッシングトナー)",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-fresshing-toner.jpg",
    description:
      "Facial toner listed in the official eLife shop Christina collection.",
    highlights: [
      { title: "Listed Price", badge: "¥6,600", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Toner", detail: "Toners and lotions", tone: "cream" },
      { title: "Collection", badge: "Christina", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-mild-facial-cleanser",
    name: "Mild Facial Cleanser",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Cleansing and facial cleansers",
    concerns: ["Sensitive skin", "Acne and acne scars"],
    price: "¥6,600",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥6,600",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Cleanser",
    headline: "Mild daily facial cleanser from Christina.",
    subNote: "Facial cleanser",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-mild-facial-cleanser.png",
    description:
      "Mild facial cleanser listed in the official eLife shop Christina collection.",
    highlights: [
      { title: "Listed Price", badge: "¥6,600", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Cleanser", detail: "Cleansing and facial cleansers", tone: "cream" },
      { title: "Collection", badge: "Christina", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },
  {
    slug: "christina-zaatar-cream",
    name: "Zaatar Cream (ザタークリーム)",
    brand: "Christina",
    brandSlug: "christina",
    categoryType: "Creams and gels",
    concerns: ["Itching and redness", "Sensitive skin", "Moisturizing"],
    price: "¥8,800",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥8,800",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Cream",
    headline: "Botanical skincare cream from Christina.",
    subNote: "Zaatar Cream (ザタークリーム)",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    img: "/images/products/christina-zaatar-cream.png",
    description:
      "Skincare cream listed in the official eLife shop Christina collection.",
    highlights: [
      { title: "Listed Price", badge: "¥8,800", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Cream", detail: "Creams and gels category", tone: "cream" },
      { title: "Collection", badge: "Christina", detail: "shop.elife.clinic/collections/christina", tone: "blue" },
    ],
  },

  // 5.2 Lekarka (3 exact SKUs)
  {
    slug: "lekarka-drex-brightly-moist-shine-bubble",
    name: "DREX Brightly Moist Shine Bubble",
    brand: "Lekarka",
    brandSlug: "lekarka",
    categoryType: "Cleansing and facial cleansers",
    concerns: ["Skin brightening", "Moisturizing"],
    price: "¥4,180",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥4,180",
    kpiSecondaryLabel: "Brand",
    kpiSecondaryValue: "Lekarka",
    headline: "Foaming facial cleanser with skincare ingredients by Lekarka.",
    subNote: "Foaming facial cleanser / cleansing foam",
    collectionUrl: "https://shop.elife.clinic/collections/lekarka",
    img: "/images/products/lekarka-drex-brightly-moist-shine-bubble.jpg",
    description:
      "Foaming facial cleanser formulated with skincare ingredients from Lekarka's doctor's cosmetics line.",
    highlights: [
      { title: "Listed Price", badge: "¥4,180", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Cleansing Foam", detail: "Cleansing foam with skincare ingredients", tone: "cream" },
      { title: "Collection", badge: "Lekarka", detail: "shop.elife.clinic/collections/lekarka", tone: "blue" },
    ],
  },
  {
    slug: "lekarka-illuminate-powder",
    name: "Illuminate Powder",
    brand: "Lekarka",
    brandSlug: "lekarka",
    categoryType: "Makeup",
    concerns: ["Firmness / glow", "Skin brightening"],
    price: "¥7,150",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥7,150",
    kpiSecondaryLabel: "Brand",
    kpiSecondaryValue: "Lekarka",
    headline: "Soft-focus finishing powder usable over makeup or skincare.",
    subNote: "Finishing powder / soft-focus cosmetic",
    collectionUrl: "https://shop.elife.clinic/collections/lekarka",
    img: "/images/products/lekarka-illuminate-powder.png",
    description:
      "Soft-focus finishing powder from Lekarka designed to be applied over either makeup or skincare.",
    highlights: [
      { title: "Listed Price", badge: "¥7,150", detail: "Official shop price at capture", tone: "amber" },
      { title: "Usage", badge: "Makeup / Skincare", detail: "Soft-focus finishing powder", tone: "cream" },
      { title: "Collection", badge: "Lekarka", detail: "shop.elife.clinic/collections/lekarka", tone: "blue" },
    ],
  },
  {
    slug: "lekarka-stem-bright-essence-w",
    name: "Stem Bright Essence W",
    brand: "Lekarka",
    brandSlug: "lekarka",
    categoryType: "Serums",
    concerns: ["Skin brightening", "Firmness / glow", "Fine lines / dry skin"],
    price: "¥7,260",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥7,260",
    kpiSecondaryLabel: "Brand",
    kpiSecondaryValue: "Lekarka",
    headline: "Hydrating brightening essence supporting clarity and firmness.",
    subNote: "Hydrating brightening serum",
    collectionUrl: "https://shop.elife.clinic/collections/lekarka",
    img: "/images/products/lekarka-stem-bright-essence-w.jpg",
    description:
      "Hydrating brightening serum from Lekarka supporting skin clarity, firmness, dryness, and dullness.",
    highlights: [
      { title: "Listed Price", badge: "¥7,260", detail: "Official shop price at capture", tone: "amber" },
      { title: "Focus", badge: "Clarity & Firmness", detail: "Targets dryness and dullness", tone: "cream" },
      { title: "Collection", badge: "Lekarka", detail: "shop.elife.clinic/collections/lekarka", tone: "blue" },
    ],
  },

  // 5.3 plus RESTORE (7 exact SKUs)
  {
    slug: "plus-restore-nano-hq-cream-ex-4",
    name: "Nano HQ Cream EX 4%",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "Creams and gels",
    concerns: ["Age spots and hyperpigmentation", "Skin brightening"],
    price: "¥1,980",
    comparePrice: "¥4,200",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥1,980",
    kpiSecondaryLabel: "Series",
    kpiSecondaryValue: "Medical-Only",
    headline: "Medical-institution-only skincare cream from plus RESTORE.",
    subNote: "Medical-only series (sale/price display ¥4,200 also shown)",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-nano-hq-cream-ex-4.png",
    description:
      "Skincare cream presented in plus RESTORE's medical-institution-only series; some medical-channel items include a free online counselling CTA.",
    highlights: [
      { title: "Listed Price", badge: "¥1,980", detail: "Compare/display price ¥4,200 shown", tone: "amber" },
      { title: "Channel", badge: "Medical-Only Series", detail: "Free online counselling CTA available", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },
  {
    slug: "plus-restore-nano-hq-cream-1-9",
    name: "Nano HQ Cream 1.9%",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "Creams and gels",
    concerns: ["Age spots and hyperpigmentation", "Sensitive skin"],
    price: "¥2,980",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥2,980",
    kpiSecondaryLabel: "Brand",
    kpiSecondaryValue: "plus RESTORE",
    headline: "Low-irritation brightening skincare cream from plus RESTORE.",
    subNote: "Gentle skincare cream",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-nano-hq-cream-1-9.png",
    description:
      "Gentle skincare cream from plus RESTORE designed for low-irritation routines.",
    highlights: [
      { title: "Listed Price", badge: "¥2,980", detail: "Official shop price at capture", tone: "amber" },
      { title: "Positioning", badge: "Low-Irritation", detail: "Gentle medical-channel skincare", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },
  {
    slug: "plus-restore-melasma-treatment-set",
    name: "plus RESTORE Melasma Treatment Set (choose cleanser set)",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "Special / value sets",
    concerns: ["Age spots and hyperpigmentation", "Skin brightening"],
    price: "¥10,192",
    kpiPrimaryLabel: "Bundle Price",
    kpiPrimaryValue: "¥10,192",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Value Set",
    headline: "Curated melasma skincare bundle with cleanser choice.",
    subNote: "Skincare bundle / treatment set",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-melasma-treatment-set.png",
    description:
      "Skincare treatment bundle from plus RESTORE allowing customers to select their preferred cleanser pairing.",
    highlights: [
      { title: "Listed Price", badge: "¥10,192", detail: "Official bundle price at capture", tone: "amber" },
      { title: "Format", badge: "Choose Cleanser", detail: "Skincare bundle / treatment set", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },
  {
    slug: "plus-restore-ra-cream",
    name: "RA Cream",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "Creams and gels",
    concerns: ["Anti-aging", "Fine lines / dry skin"],
    price: "¥4,980",
    comparePrice: "¥5,150",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥4,980",
    kpiSecondaryLabel: "Compare Price",
    kpiSecondaryValue: "¥5,150",
    headline: "Targeted skincare cream from plus RESTORE.",
    subNote: "Skincare cream (compare price ¥5,150)",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-ra-cream.png",
    description:
      "Skincare cream available in the plus RESTORE collection on shop.elife.clinic.",
    highlights: [
      { title: "Listed Price", badge: "¥4,980", detail: "Compare price ¥5,150 shown", tone: "amber" },
      { title: "Product Type", badge: "Cream", detail: "Creams and gels category", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },
  {
    slug: "plus-restore-daily-vitamin-a-set",
    name: "Daily Vitamin A Skin Improvement Set",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "Special / value sets",
    concerns: ["Anti-aging", "Firmness / glow"],
    price: "¥14,025",
    kpiPrimaryLabel: "Bundle Price",
    kpiPrimaryValue: "¥14,025",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Value Set",
    headline: "Daily Vitamin A skincare bundle from plus RESTORE.",
    subNote: "Skincare bundle",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-daily-vitamin-a-set.png",
    description:
      "Skincare bundle in the plus RESTORE collection on shop.elife.clinic.",
    highlights: [
      { title: "Listed Price", badge: "¥14,025", detail: "Official bundle price at capture", tone: "amber" },
      { title: "Format", badge: "Value Set", detail: "Daily Vitamin A routine", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },
  {
    slug: "plus-restore-cleansing-soap-foam-peel-care",
    name: "Cleansing Soap Foam Peel Care",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "Cleansing and facial cleansers",
    concerns: ["Large pores", "Acne and acne scars"],
    price: "¥3,980",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥3,980",
    kpiSecondaryLabel: "Product Type",
    kpiSecondaryValue: "Foam Cleanser",
    headline: "Foaming exfoliating cleanser from plus RESTORE.",
    subNote: "Foaming cleanser with exfoliating ingredients",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-cleansing-soap-foam-peel-care.png",
    description:
      "Gentle foaming cleanser with exfoliating ingredients from plus RESTORE.",
    highlights: [
      { title: "Listed Price", badge: "¥3,980", detail: "Official shop price at capture", tone: "amber" },
      { title: "Product Type", badge: "Peel Care Foam", detail: "Cleansers & exfoliation", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },
  {
    slug: "plus-restore-uv-lotion-spf50",
    name: "UV Lotion SPF50+ / PA++++",
    brand: "plus RESTORE",
    brandSlug: "plus-restore",
    categoryType: "UV care / sun protection",
    concerns: ["Sensitive skin", "Age spots and hyperpigmentation"],
    price: "¥2,980",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥2,980",
    kpiSecondaryLabel: "Protection",
    kpiSecondaryValue: "SPF50+ PA++++",
    headline: "High-protection UV lotion from plus RESTORE.",
    subNote: "Sunscreen / UV lotion",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    img: "/images/products/plus-restore-uv-lotion-spf50.png",
    description:
      "Gentle, medical-channel UV protection lotion rated SPF50+ / PA++++ from plus RESTORE.",
    highlights: [
      { title: "Listed Price", badge: "¥2,980", detail: "Official shop price at capture", tone: "amber" },
      { title: "Rating", badge: "SPF50+ / PA++++", detail: "UV care / sun protection", tone: "cream" },
      { title: "Collection", badge: "plus RESTORE", detail: "shop.elife.clinic/collections/plus-restore", tone: "blue" },
    ],
  },

  // 5.4 Supplements collection (4 exact SKUs)
  {
    slug: "pure-placenta-dr",
    name: "Pure Placenta D.R. (ピュアプラセンタD.R.)",
    brand: "Supplements",
    brandSlug: "supplements",
    categoryType: "Supplements",
    concerns: ["Anti-aging", "Firmness / glow"],
    price: "¥19,980",
    comparePrice: "¥32,500",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥19,980",
    kpiSecondaryLabel: "Compare Price",
    kpiSecondaryValue: "¥32,500",
    headline: "Placenta supplement promoted in eLife's anti-aging collection.",
    subNote: "Anti-aging / placenta supplement (compare ¥32,500)",
    collectionUrl: "https://shop.elife.clinic/en/collections/supplements",
    img: "/images/products/pure-placenta-dr.png",
    description:
      "Non-prescription placenta supplement sold through shop.elife.clinic's supplements collection (supplement copy is not proof of medical efficacy).",
    highlights: [
      { title: "Listed Price", badge: "¥19,980", detail: "Compare price ¥32,500 shown", tone: "amber" },
      { title: "Category", badge: "Placenta Supplement", detail: "Non-prescription shop product", tone: "cream" },
      { title: "Collection", badge: "Supplements", detail: "shop.elife.clinic/en/collections/supplements", tone: "blue" },
    ],
  },
  {
    slug: "heliocare-360-oral",
    name: "Heliocare 360° Oral",
    brand: "Supplements",
    brandSlug: "supplements",
    categoryType: "UV care / sun protection",
    concerns: ["Age spots and hyperpigmentation", "Anti-aging"],
    price: "¥5,980",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥5,980",
    kpiSecondaryLabel: "Brand",
    kpiSecondaryValue: "Heliocare",
    headline: "Oral UV-protection supplement from Heliocare.",
    subNote: "Oral UV-protection supplement (“oral sunscreen”)",
    collectionUrl: "https://shop.elife.clinic/collections/supplements",
    img: "/images/products/heliocare-360-oral.png",
    description:
      "Oral UV-protection supplement featured under Heliocare and Supplements in the official eLife shop.",
    highlights: [
      { title: "Listed Price", badge: "¥5,980", detail: "Single pack price at capture", tone: "amber" },
      { title: "Category", badge: "Oral UV Care", detail: "UV care / sun protection", tone: "cream" },
      { title: "3-Pack Option", badge: "¥25,440", detail: "Heliocare 360° Oral 3-pack also listed", tone: "blue" },
    ],
  },
  {
    slug: "heliocare-360-oral-3-pack",
    name: "Heliocare 360° Oral 3-pack",
    brand: "Supplements",
    brandSlug: "supplements",
    categoryType: "UV care / sun protection",
    concerns: ["Age spots and hyperpigmentation", "Anti-aging"],
    price: "¥25,440",
    kpiPrimaryLabel: "3-Pack Shop Price",
    kpiPrimaryValue: "¥25,440",
    kpiSecondaryLabel: "Brand",
    kpiSecondaryValue: "Heliocare",
    headline: "Multi-pack oral UV-protection supplement from Heliocare.",
    subNote: "Multi-pack of oral UV-protection supplement",
    collectionUrl: "https://shop.elife.clinic/collections/supplements",
    img: "/images/products/heliocare-360-oral-3-pack.jpg",
    description:
      "Multi-pack bundle of Heliocare 360° Oral available in the official eLife shop supplements collection.",
    highlights: [
      { title: "Listed Price", badge: "¥25,440", detail: "3-pack price at capture", tone: "amber" },
      { title: "Category", badge: "UV Care Bundle", detail: "Multi-pack oral UV supplement", tone: "cream" },
      { title: "Collection", badge: "Supplements", detail: "shop.elife.clinic/collections/supplements", tone: "blue" },
    ],
  },
  {
    slug: "methuselah-nmn",
    name: "Methuselah N.M.N.",
    brand: "Supplements",
    brandSlug: "supplements",
    categoryType: "Supplements",
    concerns: ["Anti-aging", "Diet"],
    price: "¥59,980",
    comparePrice: "¥74,980",
    kpiPrimaryLabel: "Listed Shop Price",
    kpiPrimaryValue: "¥59,980",
    kpiSecondaryLabel: "Compare Price",
    kpiSecondaryValue: "¥74,980",
    headline: "NMN supplement promoted in eLife's anti-aging category.",
    subNote: "NMN supplement (compare price ¥74,980)",
    collectionUrl: "https://shop.elife.clinic/en/collections/supplements",
    img: "/images/products/methuselah-nmn.jpg",
    description:
      "Non-prescription NMN supplement listed in the official eLife shop supplements collection.",
    highlights: [
      { title: "Listed Price", badge: "¥59,980", detail: "Compare price ¥74,980 shown", tone: "amber" },
      { title: "Category", badge: "NMN Supplement", detail: "Promoted in anti-aging category", tone: "cream" },
      { title: "Collection", badge: "Supplements", detail: "shop.elife.clinic/en/collections/supplements", tone: "blue" },
    ],
  },
];

export const cosmeticsBrands: ShopBrandSummary[] = [
  {
    brand: "Christina",
    area: "Professional skincare; hydration and treatment collections",
    collectionUrl: "https://shop.elife.clinic/collections/christina",
    note: "First-subscription 20% discount coupon shown with counselling; select items deliver every 45 days (cancellation available after 2nd delivery).",
    featuredProducts: [
      { name: "CHRISTINA THERASKIN Hyaluronic Serum 30 ml", price: "¥8,250" },
      { name: "UNSTRESS Total Serenity Serum", price: "¥14,300" },
      { name: "BIOPHYTO Herbal Complex", price: "¥12,100" },
      { name: "Absolute Detox Serum", price: "¥9,900" },
    ],
    img: "/images/products/christina-theraskin-hyaluronic-serum.png",
  },
  {
    brand: "Lekarka",
    area: "Doctor's cosmetics / active skincare",
    collectionUrl: "https://shop.elife.clinic/collections/lekarka",
    note: "Doctor's cosmetics line stocked on the official eLife online shop.",
    featuredProducts: [
      { name: "DREX Brightly Moist Shine Bubble", price: "¥4,180" },
      { name: "Illuminate Powder", price: "¥7,150" },
      { name: "Stem Bright Essence W", price: "¥7,260" },
    ],
    img: "/images/products/lekarka-drex-brightly-moist-shine-bubble.jpg",
  },
  {
    brand: "plus RESTORE",
    area: "Medical-channel skincare, gentle & post-treatment care",
    collectionUrl: "https://shop.elife.clinic/collections/plus-restore",
    note: "Gentle, low-irritation line including a medical-institution-only series; select items include a free online counselling CTA.",
    featuredProducts: [
      { name: "Nano HQ Cream EX 4% (Medical-Only)", price: "¥1,980 (¥4,200 disp.)" },
      { name: "plus RESTORE Melasma Treatment Set", price: "¥10,192" },
      { name: "Daily Vitamin A Skin Improvement Set", price: "¥14,025" },
      { name: "UV Lotion SPF50+ / PA++++", price: "¥2,980" },
    ],
    img: "/images/products/plus-restore-melasma-treatment-set.png",
  },
  {
    brand: "Supplements & Heliocare",
    area: "Placenta, NMN & oral UV-protection supplements",
    collectionUrl: "https://shop.elife.clinic/en/collections/supplements",
    note: "Non-prescription shop supplements; also features Imuno Gold SS, Wakasapri for Pro., Crystal Tomato, Natumedica, and Blueprint.",
    featuredProducts: [
      { name: "Pure Placenta D.R.", price: "¥19,980 (compare ¥32,500)" },
      { name: "Heliocare 360° Oral", price: "¥5,980" },
      { name: "Heliocare 360° Oral 3-pack", price: "¥25,440" },
      { name: "Methuselah N.M.N.", price: "¥59,980 (compare ¥74,980)" },
    ],
    img: "/images/products/pure-placenta-dr.png",
  },
  {
    brand: "ZO Skin Health & Obagi Medical",
    area: "Professional & medical skincare collections",
    collectionUrl: "https://shop.elife.clinic/collections/zo-skin",
    note: "Promoted in the clinic homepage & footer. At capture, ZO Skin Health displayed an out-of-stock notice and the Obagi Medical English collection showed no active filtered products; inspect the live official shop for current stock.",
    featuredProducts: [
      { name: "ZO Skin Health (ZO by Zein Obagi)", price: "Check live shop stock" },
      { name: "Obagi Medical", price: "Check live shop collection" },
    ],
    img: "/images/seasonal-care.jpg",
  },
];

export const pillarData: PillarItem[] = [
  {
    num: "01",
    title: "Online Medical Care",
    heading: "01 · Online Medical Care (Telemedicine)",
    desc: "Doctor-led consultations via smartphone or PC across Weight Loss, Medical Skincare, HRT, ED/Men's Sexual Health, Men's & Women's Hair Loss, Anti-Aging, Birth Control, Flu Prevention, Hay Fever, and Sleep. Prescriptions are issued only by Japanese-licensed doctors.",
    tags: ["¥0 Consultation", "Bilingual Doctors", "Only If Prescribed"],
    wheelIndex: 0,
    href: "/treatments",
  },
  {
    num: "02",
    title: "Doctor's Cosmetics",
    heading: "02 · Official Shop: Doctor's Cosmetics",
    desc: "Separate non-prescription retail store (shop.elife.clinic/en) featuring Christina, Lekarka, plus RESTORE, ZO Skin Health, Obagi Medical, Clinical Skin, NAVISION DR, REVISION, M-Dear, Luscious Lips, and 15 skincare categories.",
    tags: ["Christina", "Lekarka", "plus RESTORE"],
    wheelIndex: 1,
    href: "/cosmetics",
  },
  {
    num: "03",
    title: "Supplements & UV Care",
    heading: "03 · Supplements & Oral UV Care",
    desc: "Non-prescription wellness & beauty supplements including Pure Placenta D.R. (¥19,980), Methuselah N.M.N. (¥59,980), Heliocare 360° Oral (¥5,980 / 3-pack ¥25,440), Wakasapri for Pro., Crystal Tomato, Natumedica, and Blueprint.",
    tags: ["Pure Placenta D.R.", "Heliocare 360°", "Methuselah N.M.N."],
    wheelIndex: 6,
    href: "/products",
  },
];

export const megamenuData: Record<string, MegamenuSection> = {
  treatments: {
    title: "Medical Services (Doctor-Led Telemedicine)",
    seeAllHref: "/treatments",
    seeAllLabel: "View All 11 Medical Services",
    cards: [
      {
        tag: "WEIGHT & METABOLISM",
        name: "Weight Loss",
        desc: "GLP-1, Semaglutide (Ozempic/Rybelsus) & Tirzepatide (Mounjaro) consultation.",
        img: "/images/hero-glp1.jpg",
        href: "/treatments/weight-loss",
        wheelIndex: 0,
      },
      {
        tag: "DERMATOLOGY & HAIR",
        name: "Skincare, AGA & FAGA",
        desc: "Doctor-led acne, melasma, male AGA & female pattern hair loss care.",
        img: "/images/skincare-derm.jpg",
        href: "/treatments/medical-skincare",
        wheelIndex: 1,
      },
      {
        tag: "MEN'S, HRT & SEASONAL",
        name: "ED, HRT, Sleep, Flu & Hay Fever",
        desc: "Confidential online care across 11 medical categories, 24/7.",
        img: "/images/womens-health.jpg",
        href: "/treatments",
        wheelIndex: 3,
      },
    ],
  },
  products: {
    title: "Official Online Shop (shop.elife.clinic/en)",
    seeAllHref: "/products",
    seeAllLabel: "Browse 24 Shop Products",
    cards: [
      {
        tag: "DOCTOR'S COSMETICS",
        name: "Christina, Lekarka & plus RESTORE",
        desc: "20 verified skincare SKUs from ¥1,980 to ¥14,300.",
        img: "/images/products/christina-theraskin-hyaluronic-serum.png",
        href: "/products",
      },
      {
        tag: "SUPPLEMENTS & UV",
        name: "Pure Placenta D.R., NMN & Heliocare",
        desc: "Pure Placenta D.R. ¥19,980, Heliocare 360° Oral ¥5,980 & Methuselah N.M.N.",
        img: "/images/products/pure-placenta-dr.png",
        href: "/cosmetics",
      },
      {
        tag: "ALL 20 BRANDS",
        name: "ZO Skin, Obagi & Shop Brands",
        desc: "15 product types & 12 skin concerns on shop.elife.clinic.",
        img: "/images/seasonal-care.jpg",
        href: "/cosmetics",
      },
    ],
  },
  guide: {
    title: "Patient Care Guide & Site Map",
    seeAllHref: "/sitemap",
    seeAllLabel: "Open Full Site Map",
    cards: [
      {
        tag: "OPERATIONS & POLICIES",
        name: "Booking, Yamato Shipping & Returns",
        desc: "24/7 appointments, 9:30–18:30 support, Paidy/cards & 48h sub cancellation.",
        img: "/images/sleep-longevity.jpg",
        href: "/guide",
      },
      {
        tag: "ABOUT ELIFE",
        name: "About eLife, News & Partners",
        desc: "Bilingual doctors, affiliated Japanese clinics, publications & careers.",
        img: "/images/womens-health.jpg",
        href: "/about",
      },
      {
        tag: "ARCHITECTURE",
        name: "Complete eLife Site Map",
        desc: "Navigate all 11 medical services, 24 shop SKUs, guide & legal pages.",
        img: "/images/hero-glp1.jpg",
        href: "/sitemap",
      },
    ],
  },
};

export const featuredPrograms: ProgramDetail[] = [
  {
    key: "diet",
    badge: "01 · Medical Weight Loss (elife.clinic/en/category/diet)",
    rightBadge: "10 Treatments · Starting at ¥136/day",
    ctaLabel: "Explore weight loss",
    title: "Weight Loss",
    cardDesc:
      "Doctor-led online weight management including GLP-1 and GIP options (Zepbound®, Wegovy®, Mounjaro®, Ozempic®, Rybelsus®), SGLT-2 inhibitors, Kampo, and Probiotics.",
    img: "/images/services/weight-loss.webp",
    video: WEIGHT_LOSS_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "01 · Medical Weight Loss",
    modalTitle: "Weight Loss Solutions",
    modalDesc:
      "Consult Japanese-licensed doctors online across 10 prescription and supportive options; medication is dispensed only if prescribed.",
    href: "/treatments/weight-loss",
    items: [
      { name: "Zepbound® / Mounjaro® / Wegovy®", meta: "Injectable GLP-1 & GIP · From ¥833–¥1,033/day" },
      { name: "Rybelsus® (Oral GLP-1)", meta: "Starting at ¥223/day" },
      { name: "Forxiga / Kampo", meta: "SGLT-2 & Herbal medicine · From ¥136/day" },
      { name: "GLP-1 Probiotic / Acti-Shape", meta: "Supportive supplements · From ¥234/day" },
    ],
    bookingService: "Weight Loss",
  },
  {
    key: "skin",
    badge: "02 · Medical Skincare (elife.clinic/en/category/skin)",
    rightBadge: "6 Rx Treatments · Starting at ¥134/day",
    ctaLabel: "Explore medical skincare",
    title: "Medical Skincare",
    cardDesc:
      "Prescription dermatology for acne, irritation, hyperpigmentation, and melasma—featuring Tretinoin Cream, Isotretinoin, Spot & Dullness Correction, and Healing & Repair Sets.",
    img: "/images/services/medical-skincare.webp",
    video: SKINCARE_VIDEO_URL,
    bgClass: "bg-amber-950",
    modalTag: "02 · Medical Skincare",
    modalTitle: "Prescription Skincare & Clinical Sets",
    modalDesc:
      "Bilingual doctors evaluate persistent acne, dark spots, and dullness online with home delivery across Japan.",
    href: "/treatments/medical-skincare",
    items: [
      { name: "Tretinoin Cream & Isotretinoin", meta: "Starting at ¥217/day – ¥320/day" },
      { name: "Skincare Basic Set", meta: "Treats irritation · Starting at ¥134/day" },
      { name: "Spot & Dullness Correction Set", meta: "Melasma & spots · Starting at ¥184/day" },
      { name: "Healing & Repair / Renewal Sets", meta: "Starting at ¥184/day" },
    ],
    bookingService: "Medical Skincare",
  },
  {
    key: "aga",
    badge: "03 · Men's Hair Loss (elife.clinic/en/category/aga)",
    rightBadge: "9 Treatments & Plans · Starting at ¥128/day",
    ctaLabel: "Explore men's hair loss",
    title: "Men's Hair Loss",
    cardDesc:
      "Individual AGA medications and combination sets—Oral & Topical Minoxidil + Finasteride (MINWIN-F / MARXTOP-F), Dutasteride, Finasteride, and Minoxidil 5mg/10mg plans.",
    img: "/images/services/men-s-hair-loss.webp",
    video: MENS_HAIRLOSS_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "03 · Men's Hair Loss (AGA)",
    modalTitle: "Individual Medications & Combination Sets",
    modalDesc:
      "Target DHT & follicle regrowth at the crown and hairline after online assessment by an affiliated Japanese physician.",
    href: "/treatments/mens-hair-loss",
    items: [
      { name: "Oral & Topical Minoxidil + Finasteride", meta: "Combo / Advanced · Starting at ¥166/day" },
      { name: "Dutasteride / Finasteride / Minoxidil", meta: "Individual options · Starting at ¥128/day" },
      { name: "Dutasteride + Minoxidil 5mg / 10mg", meta: "Starting at ¥224/day – ¥290/day" },
      { name: "Finasteride + Minoxidil 5mg / 10mg", meta: "Starting at ¥271/day – ¥352/day" },
    ],
    bookingService: "Men's Hair Loss",
  },
  {
    key: "ed",
    badge: "04 · ED Treatment (elife.clinic/en/category/ed)",
    rightBadge: "11 Options · Starting at ¥495/pill",
    ctaLabel: "Explore ED & men's health",
    title: "ED Treatment",
    cardDesc:
      "Confidential online care for ED, premature ejaculation, testosterone therapy (TRT), and HIV PrEP—including Generic Viagra®, Cialis®, Levitra®, Viagra® OD Film, Tadaros-D, and AndroForte®.",
    img: "/images/services/ed-treatment.webp",
    video: ED_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "04 · ED & Men's Sexual Health",
    modalTitle: "ED, TRT & Confidential Men's Health",
    modalDesc:
      "Evaluated privately online by Japanese-licensed physicians and shipped in discreet packaging via Yamato Transport.",
    href: "/treatments/ed-treatment",
    items: [
      { name: "Generic Viagra® / Cialis® / Levitra®", meta: "Starting at ¥790 – ¥1,490/pill" },
      { name: "Viagra® OD Film 50mg & Tadaros-D", meta: "Starting at ¥740/sheet & ¥495/pill" },
      { name: "GLOWMIN® & AndroForte® 5 Cream", meta: "Testosterone creams · From ¥166/day" },
      { name: "Alafevir EM (HIV PrEP) & Poxet", meta: "Starting at ¥184/day & ¥585/pill" },
    ],
    bookingService: "ED Treatment / Men's Sexual Health",
  },
  {
    key: "cosmetics",
    badge: "05 · Doctor's Cosmetics (shop.elife.clinic/en)",
    rightBadge: "20 Official Shop Brands",
    ctaLabel: "Explore doctor's cosmetics",
    title: "Doctor's Cosmetics",
    cardDesc:
      "Non-prescription medical-grade skincare from CHRISTINA, Lekarka, plus RESTORE, ZO Skin Health, and Obagi Medical—sold separately via our Official Online Shop with 20% off first Christina subscriptions.",
    img: "/images/services/doctor-s-cosmetics.webp",
    bgClass: "bg-slate-900",
    modalTag: "05 · Official Shop: Doctor's Cosmetics",
    modalTitle: "Clinic-Exclusive Cosmetics",
    modalDesc:
      "Shop verified skincare SKUs across 15 product types and 12 concerns with free online counselling support.",
    href: "/cosmetics",
    items: [
      { name: "CHRISTINA (THERASKIN & UNSTRESS)", meta: "From ¥6,600 – ¥14,300 · 20% off 1st sub" },
      { name: "Lekarka (DREX, Illuminate, Stem Bright)", meta: "From ¥4,180 – ¥7,260" },
      { name: "plus RESTORE (Nano HQ, Melasma Set)", meta: "From ¥1,980 – ¥14,025" },
      { name: "ZO Skin Health & Obagi Medical", meta: "Featured brands on shop.elife.clinic" },
    ],
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    key: "supplements",
    badge: "06 · Supplements (shop.elife.clinic/collections/supplements)",
    rightBadge: "Oral UV, Placenta & NMN",
    ctaLabel: "Explore supplements",
    title: "Supplements",
    cardDesc:
      "Doctor-curated supplements from the Official Online Shop including Pure Placenta D.R. (¥19,980), Heliocare 360° Oral (¥5,980 / 3-pack ¥25,440), Methuselah N.M.N. (¥59,980), Wakasapri, and Crystal Tomato.",
    img: "/images/services/supplements.webp",
    video: SUPPLEMENTS_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "06 · Official Shop Supplements",
    modalTitle: "Beauty, UV & Longevity Supplements",
    modalDesc:
      "Non-prescription retail supplements shipped nationwide with Visa, Mastercard, JCB, Amex, Diners, and Paidy.",
    href: "/products",
    items: [
      { name: "Pure Placenta D.R.", meta: "¥19,980 (compare ¥32,500)" },
      { name: "Heliocare 360° Oral", meta: "¥5,980 · 3-pack ¥25,440" },
      { name: "Methuselah N.M.N.", meta: "¥59,980 (compare ¥74,980)" },
      { name: "Wakasapri, Blueprint & Natumedica", meta: "Carried on shop.elife.clinic" },
    ],
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    key: "hrt",
    badge: "07 · Menopause Relief / HRT (elife.clinic/en/category/hrt)",
    rightBadge: "Estriel® 1mg & AndroFeme® 1 · From ¥99/day",
    ctaLabel: "Explore menopause relief",
    title: "Menopause Relief",
    cardDesc:
      "Women's hormone replacement therapy (HRT) supplementing declining estrogen and testosterone to relieve perimenopausal and menopausal symptoms—featuring Estriel® 1mg and AndroFeme® 1.",
    img: "/images/services/menopause-relief.webp",
    video: MENOPAUSE_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "07 · Menopause Relief (HRT)",
    modalTitle: "Online Hormone Replacement Therapy",
    modalDesc:
      "Private consultations with bilingual doctors supporting perimenopause and menopause hormonal balance.",
    href: "/treatments/hormone-replacement-therapy",
    items: [
      { name: "Estriel® 1mg (Estrogen Tablets)", meta: "Starting at ¥99/day" },
      { name: "AndroFeme® 1 (Female Testosterone Cream)", meta: "Starting at ¥331/day" },
      { name: "Bilingual Physician Review", meta: "24/7 booking · Consultation fee included" },
      { name: "Discreet Doorstep Delivery", meta: "Shipped via Yamato Transport if prescribed" },
    ],
    bookingService: "Hormone Replacement Therapy",
  },
  {
    key: "faga",
    badge: "08 · Women's Hair Loss (elife.clinic/en/category/faga)",
    rightBadge: "FAGA / FPHL · Starting at ¥128/day",
    ctaLabel: "Explore women's hair care",
    title: "Women's Hair Loss",
    cardDesc:
      "Targeted online treatments for female pattern hair loss (FPHL) linked to hormonal shifts, PCOS, or menopause—including Pantogar® + Minoxidil All-in-One Plan, Minoxidil, and Pantogar® Capsules.",
    img: "/images/services/women-s-hair-loss.webp",
    video: WOMENS_HAIRLOSS_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "08 · Women's Hair Loss (FAGA)",
    modalTitle: "Female Pattern Hair Loss Plans",
    modalDesc:
      "Clinician-assessed plans addressing diffuse thinning and hormone-related hair loss with discreet delivery.",
    href: "/treatments/womens-hair-loss",
    items: [
      { name: "Pantogar® + Minoxidil All-in-One Plan", meta: "Starting at ¥344/day" },
      { name: "Minoxidil", meta: "For hair growth · Starting at ¥128/day" },
      { name: "Pantogar® Capsules", meta: "Hair + nail supplement · Starting at ¥300/day" },
      { name: "Online Medical Assessment", meta: "Consultation fee included · 24/7 booking" },
    ],
    bookingService: "Women's Hair Loss",
  },
  {
    key: "flu",
    badge: "09 · Flu Prevention (elife.clinic/en/category/flu-prevention)",
    rightBadge: "48-Hour Post-Contact Window · From ¥7,980",
    ctaLabel: "Explore flu prevention",
    title: "Flu Prevention",
    cardDesc:
      "Prompt online doctor evaluation for preventive influenza medication within the 48-hour post-contact window—featuring Generic for Tamiflu® (Oseltamivir 75mg) and single-dose Xofluza®.",
    img: "/images/services/flu-prevention.webp",
    video: FLU_PREVENTION_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "09 · Flu Prevention",
    modalTitle: "Preventive Influenza Options",
    modalDesc:
      "Consult a Japanese-licensed physician online after influenza contact without waiting in crowded clinics.",
    href: "/treatments/flu-prevention",
    items: [
      { name: "Generic for Tamiflu® (Oseltamivir 75mg)", meta: "¥7,980 / 10 pills" },
      { name: "Xofluza® (Single-Dose Flu Prevention)", meta: "¥10,980 / 2 pills" },
      { name: "48-Hour Exposure Window Review", meta: "Assessed during online doctor consultation" },
      { name: "Prompt Yamato Dispatch", meta: "Same-day dispatch subject to cut-off times" },
    ],
    bookingService: "Flu Prevention",
  },
  {
    key: "bc",
    badge: "10 · Birth Control (elife.clinic/en/category/bc)",
    rightBadge: "Daily Pills & ella® · From ¥107/day",
    ctaLabel: "Explore birth control",
    title: "Birth Control",
    cardDesc:
      "Accessible online contraception consultations with Japanese-licensed doctors—covering daily Birth Control Pills (Starting at ¥107/day) and ella® Emergency Contraception Morning-after Pill (¥13,980/pill).",
    img: "/images/services/birth-control.webp",
    video: BIRTH_CONTROL_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "10 · Birth Control",
    modalTitle: "Daily Pills & Emergency Contraception",
    modalDesc:
      "Private 24/7 online booking and discreet Yamato delivery across Japan when prescribed.",
    href: "/treatments/birth-control",
    items: [
      { name: "Birth Control Pills (Daily Pill)", meta: "Starting at ¥107/day" },
      { name: "ella® Morning-after Pill", meta: "Emergency contraception · ¥13,980/pill" },
      { name: "24/7 Online Doctor Booking", meta: "English & Japanese doctors available" },
      { name: "Discreet Home Delivery", meta: "Packaged confidentially via Yamato Transport" },
    ],
    bookingService: "Birth Control",
  },
  {
    key: "anti-aging",
    badge: "11 · Anti-Aging (elife.clinic/en/category/anti-aging)",
    rightBadge: "Metformin, SGLT2 & NMN · From ¥53/day",
    ctaLabel: "Explore anti-aging",
    title: "Anti-Aging",
    cardDesc:
      "Cellular longevity and vitality care combining doctor-led telemedicine options (Metformin, SGLT2 Inhibitors, Tadalafil 5mg, Androforte® 5, Cernos) with Placenta and N.M.N. shop supplements.",
    img: "/images/services/anti-aging.webp",
    video: ANTI_AGING_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "11 · Anti-Aging & Longevity",
    modalTitle: "Telemedicine Longevity & Official Shop Supplements",
    modalDesc:
      "Clearly distinguishes doctor-prescribed telemedicine longevity regimens from non-prescription retail supplements.",
    href: "/treatments/anti-aging",
    items: [
      { name: "Metformin & SGLT2 Inhibitors", meta: "Starting at ¥53/day & ¥366/day" },
      { name: "Tadalafil 5mg / Androforte® / Cernos", meta: "Vitality & TRT · From ¥176/day" },
      { name: "Placenta & N.M.N. Supplements", meta: "Official Shop (no prescription required)" },
      { name: "Included Medical Consultation", meta: "Prescriptions issued only by doctors" },
    ],
    bookingService: "Anti-Aging",
  },
  {
    key: "hay-fever",
    badge: "12 · Hay Fever Treatment (elife.clinic/en/category/hay-fever)",
    rightBadge: "Kafunsho Relief · From ¥45/day",
    ctaLabel: "Explore hay fever care",
    title: "Hay Fever Treatment",
    cardDesc:
      "Seasonal allergic rhinitis (kafunsho) relief targeting cedar and cypress pollen symptoms with non-drowsy Bilanoa® OD (Starting at ¥100/day) and Generic for Xyzal® (Starting at ¥45/day).",
    img: "/images/services/hay-fever-treatment.webp",
    video: HAY_FEVER_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "12 · Hay Fever Treatment",
    modalTitle: "Cedar & Cypress Pollen Allergy Relief",
    modalDesc:
      "Prepare ahead of pollen season or get rapid online antihistamine prescriptions from home.",
    href: "/treatments/hay-fever",
    items: [
      { name: "Bilanoa® OD (Non-Drowsy Formula)", meta: "Starting at ¥100/day" },
      { name: "Generic for Xyzal®", meta: "Relief for stubborn allergies · Starting at ¥45/day" },
      { name: "24/7 Online Consultation", meta: "Avoid waiting rooms during peak season" },
      { name: "Nationwide Delivery", meta: "Shipped via Yamato Transport" },
    ],
    bookingService: "Hay Fever Treatment",
  },
  {
    key: "sleep",
    badge: "13 · Sleep (elife.clinic/en/category/sleep)",
    rightBadge: "Vorzzz® & Dayvigo® · From ¥200/day",
    ctaLabel: "Explore sleep support",
    title: "Sleep",
    cardDesc:
      "Private medical support for difficulty falling asleep, night waking, or early waking—offering Vorzzz® (Starting at ¥213/day) and Dayvigo® (Starting at ¥200/day) evaluated online by licensed physicians.",
    img: "/images/services/sleep.webp",
    video: SLEEP_VIDEO_URL,
    bgClass: "bg-slate-900",
    modalTag: "13 · Sleep & Restorative Care",
    modalTitle: "Sleep Aid Medical Options",
    modalDesc:
      "Doctor-led clinical suitability reviews addressing sleep onset and sleep maintenance challenges.",
    href: "/treatments/sleep",
    items: [
      { name: "Dayvigo®", meta: "Sleep aid medicine · Starting at ¥200/day" },
      { name: "Vorzzz®", meta: "Sleep aid medicine · Starting at ¥213/day" },
      { name: "Confidential Smartphone Visit", meta: "Bilingual doctors available 24/7" },
      { name: "Discreet Home Delivery", meta: "Delivered only if prescribed by a doctor" },
    ],
    bookingService: "Sleep",
  },
];

export const careHighlightCards: HighlightCard[] = [
  {
    title: "Free Consultations Included",
    subtitle: "Anytime. Anywhere.",
    body: "Consultations are described as free across eLife's medical service pages, connecting you with Japanese-licensed doctors at affiliated medical clinics via smartphone or PC.",
    img: "/images/hero-glp1.jpg",
    alt: "Free online medical consultations",
  },
  {
    title: "Bilingual & English-Speaking Doctors",
    subtitle: "24/7 Appointment Booking",
    body: "Doctor appointments are available 24 hours a day, 365 days a year, with English-speaking and bilingual physicians alongside 9:30 a.m.–6:30 p.m. customer support.",
    img: "/images/womens-health.jpg",
    alt: "Bilingual doctor consultations",
  },
  {
    title: "Discreet Yamato Delivery",
    subtitle: "Only If Prescribed",
    body: "Dispatched via Yamato Transport (Neko Post, Kuroneko Yu-Packet, Takkyubin Compact, Takkyubin, or cool delivery for refrigerated medicines) after doctor prescription.",
    img: "/images/ed-vitality.jpg",
    alt: "Discreet Yamato delivery",
  },
  {
    title: "Doctor's Cosmetics & Supplements",
    subtitle: "shop.elife.clinic/en",
    body: "Explore non-prescription retail skincare and wellness brands—Christina, Lekarka, plus RESTORE, ZO Skin Health, Obagi Medical, Heliocare, Pure Placenta D.R., and Methuselah N.M.N.",
    img: "/images/doctors-cosmetics.jpg",
    alt: "Official eLife online shop",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "How much does an online consultation cost at eLife?",
    answer:
      "The consultation fee is included and consultations are described as free on eLife's medical pages. Prescription medicines are supplied only if prescribed by a Japanese-licensed doctor at an affiliated medical clinic.",
  },
  {
    question: "Are English-speaking doctors and 24/7 appointments available?",
    answer:
      "Yes. eLife promotes 24/7, 365-day doctor appointment availability via smartphone or PC with English-speaking and bilingual doctors. Customer support hours are 9:30 a.m.–6:30 p.m.",
  },
  {
    question: "How are medications shipped and when does same-day dispatch apply?",
    answer:
      "Shipments use Yamato Transport services including Neko Post, Kuroneko Yu-Packet, Takkyubin Compact, and Takkyubin, with cool delivery for medicines requiring refrigeration. Same-day dispatch may apply when consultation and payment are completed by the stated cut-off times; actual delivery depends on destination.",
  },
  {
    question: "What payment methods and loyalty benefits are supported?",
    answer:
      "Accepted payment methods shown on the site are Visa, Mastercard, JCB, American Express, Diners Club, and Paidy, processed via GMO Payment Gateway and Stripe. eLife also promotes a loyalty cash-back programme.",
  },
  {
    question: "What is the return and subscription cancellation policy?",
    answer:
      "Prescription medicines cannot be returned, exchanged, or cancelled after prescription confirmation, and non-prescription shop items also have a restrictive return/cancellation policy. Subscriptions can be cancelled at least 48 hours before the payment date without a cancellation fee (note: select Christina subscriptions deliver every 45 days and require two deliveries before cancellation).",
  },
  {
    question: "What is the difference between eLife medical care and the official shop?",
    answer:
      "eLife Clinic (elife.clinic/en) provides doctor-led telemedicine where prescription medicines are supplied only if prescribed by a doctor. The official online shop (shop.elife.clinic/en) is a separate retail experience selling non-prescription doctor's cosmetics, skincare, and supplements.",
  },
];

export const elifeSitemap: SitemapGroup[] = [
  {
    section: "Core Platform",
    description: "Medical telemedicine portal and official retail shop architecture.",
    links: [
      { label: "Home (eLife Clinic)", href: "/", note: "Anytime. Anywhere. Free consultations." },
      { label: "Get Started (Online Intake)", href: "/get-started", note: "Medical questionnaire & appointment booking" },
      { label: "All 11 Medical Services", href: "/treatments", note: "Doctor-led telemedicine categories" },
      { label: "Official Shop Catalog (24 SKUs)", href: "/products", note: "Verified retail items from shop.elife.clinic/en" },
      { label: "Doctor's Cosmetics & Shop Brands", href: "/cosmetics", note: "Christina, Lekarka, plus RESTORE, Supplements, ZO Skin & Obagi" },
    ],
  },
  {
    section: "Medical Services (/treatments/[slug])",
    description: "Every medical category listed in elife_clinic_website_research.md.",
    links: [
      { label: "Weight Loss", href: "/treatments/weight-loss", note: "elife.clinic/en/category/diet · GLP-1, Semaglutide & Tirzepatide" },
      { label: "Medical Skincare", href: "/treatments/medical-skincare", note: "elife.clinic/en/category/skin · Acne, irritation, dark spots & melasma" },
      { label: "Hormone Replacement Therapy (HRT)", href: "/treatments/hormone-replacement-therapy", note: "elife.clinic/en/category/hrt · Perimenopause & menopause" },
      { label: "ED Treatment / Men's Sexual Health", href: "/treatments/ed-treatment", note: "elife.clinic/en/category/ed · ED, TRT & HIV prevention info" },
      { label: "Men's Hair Loss (AGA)", href: "/treatments/mens-hair-loss", note: "elife.clinic/en/category/aga · DHT, crown & hairline care" },
      { label: "Women's Hair Loss (FPHL)", href: "/treatments/womens-hair-loss", note: "elife.clinic/en/category/faga · Hormonal, PCOS & menopause" },
      { label: "Anti-Aging", href: "/treatments/anti-aging", note: "elife.clinic/en/category/anti-aging · Placenta, NMN & shop distinction" },
      { label: "Birth Control", href: "/treatments/birth-control", note: "Linked from Medical Services navigation" },
      { label: "Flu Prevention", href: "/treatments/flu-prevention", note: "elife.clinic/en/category/flu-prevention · 48-hr post-contact context" },
      { label: "Hay Fever Treatment", href: "/treatments/hay-fever", note: "elife.clinic/en/category/hay-fever · Cedar & cypress kafunsho" },
      { label: "Sleep", href: "/treatments/sleep", note: "elife.clinic/en/category/sleep · Sleep difficulties support" },
    ],
  },
  {
    section: "Shop Products (/products/[slug])",
    description: "All 24 identifiable retail SKUs & Yen prices from sections 5.1–5.4.",
    links: shopProductCatalog.map((item) => ({
      label: `${item.name} (${item.price})`,
      href: `/products/${item.slug}`,
      note: `${item.brand} · ${item.categoryType}`,
    })),
  },
  {
    section: "About, Guide & Compliance",
    description: "Operational facts, publications, and Japanese telemedicine disclosures.",
    links: [
      { label: "Consultation, Shipping & Returns Guide", href: "/guide", note: "Yamato delivery, GMO/Stripe, Paidy & 48h sub cancellation" },
      { label: "About eLife, Publications & Partners", href: "/about", note: "Affiliated clinics, bilingual doctors, news & careers" },
      { label: "Interactive Visual Site Map", href: "/sitemap", note: "Complete index of medical & shop pages" },
      { label: "Privacy Policy", href: "/privacy", note: "Patient questionnaire & medical data handling" },
      { label: "Terms of Service", href: "/terms", note: "Telemedicine & shop usage rules" },
      { label: "Specified Commercial Transaction Act", href: "/legal", note: "Statement based on the Specified Commercial Transaction Act" },
    ],
  },
];

export const elifePartnerFirms: PartnerFirmItem[] = [
  {
    id: "wellness-plus-clinic",
    wheelName: "Wellness Plus Clinic",
    wordmark: "WELLNESS PLUS",
    category: "Partner Clinic · Gotanda, Tokyo",
    desc: "Wellness Plus Clinic (4F VORT Gotanda, Shinagawa-ku) is eLife's Tokyo partner clinic led by board-certified plastic & reconstructive surgeon Dr. Masayuki Oshima, supporting affiliated medical consultations and individualized prescriptions.",
    href: "/about",
    img: "/images/partners/elife-clinic-care.webp",
    bookingService: "Weight Loss",
  },
  {
    id: "eclinic-association",
    wheelName: "eClinic Association",
    wordmark: "eCLINIC NETWORK",
    category: "Affiliated Medical Association",
    desc: "Chaired by Dr. Masayuki Oshima (Chairman & Medical Director since 2023), the eClinic General Incorporated Association connects patients across Japan with safe, evidence-based telehealth consultations and physician oversight.",
    href: "/about",
    img: "/images/partners/elife-mission.webp",
    bookingService: "Medical Skincare",
  },
  {
    id: "violet-injection-clinic",
    wheelName: "Violet Clinic",
    wordmark: "VIOLET CLINIC",
    category: "Physician Leadership · Tokyo",
    desc: "Directed by Dr. Ayako Sekine (USMLE-certified plastic & reconstructive surgeon and former Director of Ginza Medical Clinic), bringing clinical regenerative medicine and aesthetic dermatology expertise to eLife's medical network.",
    href: "/about",
    img: "/images/womens-health.jpg",
    bookingService: "Anti-Aging",
  },
  {
    id: "christina-partner",
    wheelName: "CHRISTINA",
    wordmark: "CHRISTINA",
    category: "Doctor's Cosmetics · 60 Countries",
    desc: "Christina has provided clinical skin-improvement cosmetics used across 60 countries for over 40 years—spanning THERASKIN, UNSTRESS, and BIOPHYTO regimens curated through eLife's Official Online Shop.",
    href: "/cosmetics",
    img: "/images/services/christina.webp",
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    id: "lekarka-partner",
    wheelName: "Lekarka",
    wordmark: "LEKARKA",
    category: "Doctor's Cosmetics · Japan",
    desc: "Japanese doctor's cosmetics developed with unique formulations containing undiluted human stem cell culture fluid—featuring DREX Brightly Moist Shine Bubble, Illuminate Powder, and Stem Bright Essence W.",
    href: "/cosmetics",
    img: "/images/services/lekarka.webp",
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    id: "plus-restore-partner",
    wheelName: "plus RESTORE",
    wordmark: "plus RESTORE",
    category: "Medical-Channel Skincare",
    desc: "Low-impact, hypoallergenic skincare selected specifically for sensitive skin and pre/post-treatment recovery—featuring Nano HQ Cream EX 4%, Melasma Treatment Set, and UV Lotion SPF50+.",
    href: "/cosmetics",
    img: "/images/services/plus-restore.webp",
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    id: "obagi-medical-partner",
    wheelName: "Obagi Medical",
    wordmark: "OBAGI MEDICAL",
    category: "Pharmaceutical Skincare",
    desc: "A medical skincare brand pursuing skin health through cutting-edge dermatological research and pharmaceutical-grade ingredients carried via eLife's Official Online Shop.",
    href: "/cosmetics",
    img: "/images/services/obagi-medical.webp",
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    id: "zo-skin-health-partner",
    wheelName: "ZO Skin Health",
    wordmark: "ZO SKIN HEALTH",
    category: "Clinical Dermatology · Zein Obagi",
    desc: "Physician-guided corrective skincare promoted across eLife Clinic's skincare portal and Official Online Shop to bridge daily home care with clinical medical outcomes.",
    href: "/cosmetics",
    img: "/images/services/medical-skincare.webp",
    bookingService: "Medical Skincare",
  },
  {
    id: "heliocare-partner",
    wheelName: "Heliocare 360°",
    wordmark: "HELIOCARE",
    category: "Oral UV Protection · Supplements",
    desc: "Heliocare offers specialized oral and topical sun-protection formulas trusted by dermatology clinics to defend skin against broad-spectrum UV exposure alongside daily skincare.",
    href: "/products",
    img: "/images/services/heliocare.webp",
    bookingService: "Doctor's Cosmetics & Official Shop",
  },
  {
    id: "longevity-supplements-partner",
    wheelName: "Pure Placenta & NMN",
    wordmark: "LONGEVITY LABS",
    category: "Clinical Supplements · shop.elife.clinic",
    desc: "Non-prescription clinical supplements including Pure Placenta D.R. (¥19,980), Methuselah N.M.N. (¥59,980), Wakasapri for Pro., Crystal Tomato, Natumedica, and Blueprint shipped nationwide.",
    href: "/products",
    img: "/images/services/supplements.webp",
    bookingService: "Anti-Aging",
  },
];
