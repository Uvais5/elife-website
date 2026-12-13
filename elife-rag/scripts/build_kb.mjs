import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = path.resolve(import.meta.dirname, "..", "..");
const elifeDataPath = path.join(rootDir, "src", "data", "elifeData.ts");
const researchDocPath = path.join(rootDir, "elife_clinic_website_research.md");
const dataMod = await import(pathToFileURL(elifeDataPath).href);

const {
  companyInfo,
  elifeSpecialties,
  shopProductCatalog,
  cosmeticsBrands,
  elifePartnerFirms,
  shopCategories,
  shopConcerns,
  allShopBrands,
  faqItems,
} = dataMod;

const documents = [];

/**
 * Splits long policy/research text into overlapping chunks (~250-350 tokens target)
 * approximated cleanly at word boundaries (~180 words per chunk, ~30 word overlap).
 */
function chunkTextByWords(text, maxWords = 180, overlapWords = 30) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return [words.join(" ")];
  const chunks = [];
  let start = 0;
  while (start < words.length) {
    const end = Math.min(start + maxWords, words.length);
    chunks.push(words.slice(start, end).join(" "));
    if (end >= words.length) break;
    start = Math.max(start + maxWords - overlapWords, start + 1);
  }
  return chunks;
}

// 1. Atomic Entity Chunks: Medical Categories (Parent Nodes)
for (const spec of elifeSpecialties) {
  const treatmentListText = (spec.treatments || [])
    .map((t) => `${t.title} (${t.group}, ${t.preTitle}, ${t.price})`)
    .join("; ");

  documents.push({
    id: `medical-category-${spec.slug}`,
    type: "medical_category",
    chunkGranularity: "entity-parent",
    categorySlug: spec.slug,
    title: spec.name,
    subtitle: spec.subtitle,
    route: `/treatments/${spec.slug}`,
    officialUrl: spec.officialUrl,
    priceNote: spec.priceNote,
    shippingNote: spec.shippingNote,
    img: spec.img,
    concerns: [spec.name, spec.subtitle, spec.wheelTitle],
    text: [
      `Medical Solution: ${spec.name} (${spec.subtitle}).`,
      spec.desc,
      `Who it is for: ${spec.suitability}`,
      `Available treatments: ${treatmentListText}.`,
      `Pricing & consultation: ${spec.priceNote}. Delivery: ${spec.shippingNote}.`,
      companyInfo.prescribingNote,
    ].join(" "),
  });

  // 2. Atomic Entity Chunks: Individual Medical Treatment Cards (Child Nodes bound to Parent)
  for (let i = 0; i < (spec.treatments || []).length; i++) {
    const t = spec.treatments[i];
    const cleanSlug = t.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    documents.push({
      id: `medical-item-${spec.slug}-${cleanSlug}-${i}`,
      type: "medical_treatment",
      chunkGranularity: "entity-child",
      parentId: `medical-category-${spec.slug}`,
      categorySlug: spec.slug,
      categoryName: spec.name,
      parentPriceNote: spec.priceNote,
      parentShippingNote: spec.shippingNote,
      group: t.group,
      preTitle: t.preTitle,
      title: t.title,
      price: t.price,
      tag: t.tag || "",
      route: `/treatments/${spec.slug}`,
      officialUrl: t.url,
      img: t.img,
      requiresConsultation: !t.url.includes("shop.elife.clinic"),
      text: [
        `Treatment Option: ${t.title} under ${spec.name} (${t.group} — ${t.preTitle}).`,
        `Price: ${t.price}.`,
        `Indication/Problem: ${spec.name} (${spec.subtitle}). ${spec.desc}`,
        !t.url.includes("shop.elife.clinic")
          ? "Requires online consultation with a Japanese-licensed doctor at an affiliated clinic; supplied only if prescribed."
          : "Available via eLife Official Online Shop (no prescription required).",
      ].join(" "),
    });
  }
}

// 3. Atomic Entity Chunks: Official Shop Products (Non-prescription Doctor's Cosmetics & Supplements)
for (const prod of shopProductCatalog) {
  documents.push({
    id: `shop-product-${prod.slug}`,
    type: "shop_product",
    chunkGranularity: "entity-sku",
    slug: prod.slug,
    brand: prod.brand,
    categoryType: prod.categoryType,
    concerns: prod.concerns,
    title: prod.name,
    price: prod.price,
    comparePrice: prod.comparePrice || "",
    route: `/products/${prod.slug}`,
    collectionUrl: prod.collectionUrl,
    img: prod.img,
    requiresConsultation: false,
    text: [
      `Official Shop Product: ${prod.name} by ${prod.brand} (${prod.categoryType}).`,
      `Price: ${prod.price}${prod.comparePrice ? ` (compare price ${prod.comparePrice})` : ""}.`,
      `Target Concerns / Problems: ${prod.concerns.join(", ")}.`,
      prod.headline,
      prod.description,
      `Note: ${prod.subNote}. Sold via ${prod.collectionUrl} (non-prescription retail product; counselling available).`,
    ].join(" "),
  });
}

// 4. Atomic Entity Chunks: Partner Clinics & Brands
for (const firm of elifePartnerFirms) {
  documents.push({
    id: `partner-${firm.id}`,
    type: "partner_firm",
    chunkGranularity: "entity-partner",
    title: firm.wheelName,
    wordmark: firm.wordmark,
    category: firm.category,
    route: firm.href,
    img: firm.img,
    bookingService: firm.bookingService || "",
    text: `Partner Clinic / Brand: ${firm.wheelName} (${firm.category}). ${firm.desc}`,
  });
}

// 5. Topic-Split Company Policies (Avoid bloated single policy document)
const policySections = [
  {
    id: "policy-clinic-physicians",
    title: "eLife Affiliated Medical Clinic, Physicians & Hours",
    route: "/about",
    text: [
      `${companyInfo.legalName}, ${companyInfo.address}. Mission: ${companyInfo.mission}`,
      `Partner Clinic: ${companyInfo.partnerClinic.name} at ${companyInfo.partnerClinic.location}, Director: ${companyInfo.partnerClinic.director} (${companyInfo.partnerClinic.hours}).`,
      `Physicians & Leadership: ${companyInfo.leadership.map((l) => `${l.name} (${l.role}): ${l.bio}`).join(" ")}`,
      companyInfo.prescribingNote,
    ].join(" "),
  },
  {
    id: "policy-consultations-shipping",
    title: "Online Consultation Fees, Availability & Yamato Delivery",
    route: "/guide",
    text: [
      `Consultations: ${companyInfo.consultationFee}; ${companyInfo.doctorAvailability}; customer support ${companyInfo.supportHours}.`,
      `Shipping methods: ${companyInfo.shippingMethods.join(", ")}. ${companyInfo.deliveryTiming}`,
    ].join(" "),
  },
  {
    id: "policy-payments-subscriptions",
    title: "Payment Methods, Returns & Subscription Cancellation",
    route: "/guide",
    text: [
      `Payments: ${companyInfo.payments.join(", ")} via ${companyInfo.paymentProcessors.join(" and ")}.`,
      `${companyInfo.loyaltyNote} ${companyInfo.linePromo}`,
      `Returns & Subscriptions: ${companyInfo.returnsPolicy} ${companyInfo.subscriptionPolicy}`,
    ].join(" "),
  },
];

for (const pol of policySections) {
  documents.push({
    ...pol,
    type: "company_policy",
    chunkGranularity: "topic-split",
  });
}

// 6. Atomic FAQ Chunks
for (let i = 0; i < faqItems.length; i++) {
  const f = faqItems[i];
  documents.push({
    id: `faq-${i}`,
    type: "faq",
    chunkGranularity: "entity-faq",
    title: f.question,
    route: "/guide",
    text: `FAQ: ${f.question} Answer: ${f.answer}`,
  });
}

// 7. Topic-Split + Overlapping Chunks from elife_clinic_website_research.md (Clinical Reference)
let researchChunksCount = 0;
if (fs.existsSync(researchDocPath)) {
  const rawMd = fs.readFileSync(researchDocPath, "utf8");
  // Split at ## or ### headings up to section 9 (skipping source URL link lists at end)
  const sections = rawMd.split(/\n(?=###?\s+)/);
  for (let sIdx = 0; sIdx < sections.length; sIdx++) {
    const block = sections[sIdx].trim();
    if (!block) continue;
    const firstLine = block.split("\n")[0].replace(/^#+\s*/, "").trim();
    if (
      firstLine.startsWith("10. Source register") ||
      firstLine.startsWith("Main clinic website") ||
      firstLine.startsWith("Official shop") ||
      firstLine.startsWith("11. Redesign implications") ||
      firstLine.startsWith("7. Image inventory")
    ) {
      continue;
    }
    const cleaned = block
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/`+/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (cleaned.split(/\s+/).length < 25) continue;

    const pieces = chunkTextByWords(cleaned, 180, 35);
    for (let pIdx = 0; pIdx < pieces.length; pIdx++) {
      researchChunksCount++;
      documents.push({
        id: `clinical-guide-${sIdx}-${pIdx}`,
        type: "clinical_guide",
        chunkGranularity: "overlapping-250-350-tok",
        title: `eLife Clinical & Shop Guide: ${firstLine}`,
        route: firstLine.toLowerCase().includes("shop") ? "/products" : "/treatments",
        text: pieces[pIdx],
      });
    }
  }
}

const kbPayload = {
  generatedAt: new Date().toISOString(),
  chunkingPolicy: {
    entityChunks: "Atomic 1-card-per-chunk (~100-250 tokens) for categories, treatments, SKUs, partners, FAQs",
    policyAndGuideChunks: "Heading-split ~180 words (~250-350 tokens) with ~35-word (~45 token) overlap",
  },
  stats: {
    medicalCategories: elifeSpecialties.length,
    medicalTreatments: elifeSpecialties.reduce(
      (sum, s) => sum + (s.treatments?.length || 0),
      0
    ),
    shopProducts: shopProductCatalog.length,
    partnerFirms: elifePartnerFirms.length,
    policyChunks: policySections.length,
    faqs: faqItems.length,
    clinicalGuideChunks: researchChunksCount,
    totalDocuments: documents.length,
  },
  companyInfo,
  shopCategories,
  shopConcerns,
  cosmeticsBrands,
  allShopBrands,
  documents,
};

const outDir = path.join(rootDir, "elife-rag", "data");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "knowledge_base.json");
fs.writeFileSync(outFile, JSON.stringify(kbPayload, null, 2), "utf8");

// Also generate a clean, human-readable Markdown knowledge base file (knowledge_base.md)
const mdLines = [
  "# eLife Clinic Japan — Complete Grounded Knowledge Base",
  "",
  `Generated: ${kbPayload.generatedAt} | Total Indexed Documents: ${kbPayload.stats.totalDocuments}`,
  "",
  "## 1. Company Overview, Affiliated Clinic & Policies",
  `- **Platform:** ${companyInfo.legalName} (${companyInfo.address})`,
  `- **Mission:** ${companyInfo.mission}`,
  `- **Clinical Governance:** ${companyInfo.prescribingNote}`,
  `- **Partner Clinic:** ${companyInfo.partnerClinic.name} (${companyInfo.partnerClinic.location}) — Director: ${companyInfo.partnerClinic.director} (${companyInfo.partnerClinic.hours})`,
  `- **Consultation Fee & Hours:** ${companyInfo.consultationFee}; ${companyInfo.doctorAvailability}; Support: ${companyInfo.supportHours}`,
  `- **Delivery:** ${companyInfo.deliveryTiming} (${companyInfo.shippingMethods.join(", ")})`,
  `- **Payments:** ${companyInfo.payments.join(", ")} via ${companyInfo.paymentProcessors.join(" & ")}`,
  `- **Returns & Subscriptions:** ${companyInfo.returnsPolicy} ${companyInfo.subscriptionPolicy}`,
  "",
  "## 2. Online Medical Services & Treatments (11 Categories / 56 Treatments)",
  "",
];

for (const spec of elifeSpecialties) {
  mdLines.push(`### ${spec.name} (\`/treatments/${spec.slug}\`)`);
  mdLines.push(`- **Tagline:** ${spec.subtitle}`);
  mdLines.push(`- **Pricing Note:** ${spec.priceNote} | **Delivery:** ${spec.shippingNote}`);
  mdLines.push(`- **Overview:** ${spec.desc}`);
  mdLines.push(`- **Who it is for:** ${spec.suitability}`);
  if (spec.treatments && spec.treatments.length > 0) {
    mdLines.push("- **Treatments:**");
    for (const t of spec.treatments) {
      const rxLabel = t.url.includes("shop.elife.clinic")
        ? "Official Shop (No Rx)"
        : "Doctor Consultation Required";
      mdLines.push(`  - **${t.title}** (${t.group} — ${t.preTitle}) — **${t.price}** [${rxLabel}]`);
    }
  }
  mdLines.push("");
}

mdLines.push(`## 3. Official Online Shop — Doctor's Cosmetics & Supplements (${shopProductCatalog.length} SKUs)`);
mdLines.push("_Non-prescription retail skincare & supplements sold via shop.elife.clinic/en._");
mdLines.push("");
for (const prod of shopProductCatalog) {
  mdLines.push(`- **${prod.name}** (${prod.brand} · ${prod.categoryType}) — **${prod.price}** | Route: \`/products/${prod.slug}\` | Concerns: ${prod.concerns.join(", ")} — ${prod.headline}`);
}

mdLines.push("");
mdLines.push(`## 4. Affiliated Clinics, Labs & Skincare Brand Partners (${elifePartnerFirms.length})`);
for (const firm of elifePartnerFirms) {
  mdLines.push(`- **${firm.wheelName}** (${firm.category}) — ${firm.desc}`);
}

mdLines.push("");
mdLines.push("## 5. Frequently Asked Questions");
for (const f of faqItems) {
  mdLines.push(`- **Q: ${f.question}**  \n  A: ${f.answer}`);
}

const outMdFile = path.join(outDir, "knowledge_base.md");
fs.writeFileSync(outMdFile, mdLines.join("\n"), "utf8");
console.log("Generated knowledge_base.json & knowledge_base.md:", kbPayload.stats);
