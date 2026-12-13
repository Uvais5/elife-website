import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import RoveiaProductLayout, {
  RoveiaShowcaseCard,
} from "@/components/RoveiaProductLayout";
import SubpageShell from "@/components/SubpageShell";
import {
  companyInfo,
  elifeSpecialties,
  shopProductCatalog,
  type ShopProductEntry,
} from "@/data/elifeData";

export function generateStaticParams() {
  return elifeSpecialties.map((spec) => ({ slug: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = elifeSpecialties.find((s) => s.slug === slug);
  if (!spec) {
    return { title: "Medical Service Not Found — eLife Clinic" };
  }
  return {
    title: `${spec.name} (${spec.subtitle}) — eLife Clinic`,
    description: spec.desc,
  };
}

const tones: RoveiaShowcaseCard["tone"][] = ["amber", "cream", "blue"];

const slugConcernMap: Record<string, string[]> = {
  "weight-loss": ["Diet"],
  "medical-skincare": [
    "Acne and acne scars",
    "Age spots and hyperpigmentation",
    "Sensitive skin",
    "Large pores",
    "Moisturizing",
    "Skin brightening",
    "Fine lines / dry skin",
    "Itching and redness",
  ],
  "anti-aging": ["Anti-aging", "Firmness / glow"],
  "hormone-replacement-therapy": ["Anti-aging", "Fine lines / dry skin"],
  "womens-hair-loss": ["Anti-aging"],
};

function getRelatedProductsForSlug(slug: string): ShopProductEntry[] {
  const targetConcerns = slugConcernMap[slug];
  if (!targetConcerns) return [];
  return shopProductCatalog
    .filter((prod) =>
      prod.concerns.some((concern) => targetConcerns.includes(concern))
    )
    .slice(0, 9);
}

async function TreatmentContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const specIndex = elifeSpecialties.findIndex((s) => s.slug === slug);
  if (specIndex === -1) {
    notFound();
  }

  const spec = elifeSpecialties[specIndex];
  const relatedProducts = getRelatedProductsForSlug(spec.slug);

  const otherTreatments = elifeSpecialties
    .filter((s) => s.slug !== spec.slug)
    .map((s) => ({
      slug: s.slug,
      title: s.name,
      subtitle: s.subtitle,
      metricOneValue: "Included",
      metricOneLabel: "Doctor Consult",
      metricTwoValue: "24/7",
      metricTwoLabel: "Online Booking",
      summary: s.desc,
      img: s.img,
    }));

  const cards: RoveiaShowcaseCard[] = spec.options
    .slice(0, 3)
    .map((opt, i) => ({
      title: opt.name,
      badge: opt.note,
      detail: opt.detail,
      tone: tones[i % 3],
    }));

  while (cards.length < 3) {
    cards.push({
      title: "Japanese-Licensed Physicians",
      badge: companyInfo.consultationFee,
      detail: companyInfo.prescribingNote,
      tone: tones[cards.length % 3],
    });
  }

  return (
    <RoveiaProductLayout
      eyebrowBrand={`eLife Medical Service · ${spec.name}`}
      headline={`Online ${spec.name} consultations, anywhere in Japan.`}
      kpiOneLabel="Consultation Fee"
      kpiOneValue="Included"
      kpiTwoLabel="Doctor Availability"
      kpiTwoValue="24/7"
      heroImg={spec.img}
      heroVideo={spec.video}
      heroAlt={spec.name}
      overviewTitle={spec.subtitle}
      overviewText={`${spec.desc} ${companyInfo.prescribingNote}`}
      processIntro={`Every ${spec.name.toLowerCase()} consultation is handled online through eLife Clinic's medical service platform with bilingual booking support (${companyInfo.supportHours}).`}
      processSteps={[
        "Choose your preferred service and 24/7 appointment time online.",
        "Speak with a Japanese-licensed doctor at an affiliated clinic via online consultation.",
        `If a prescription is issued, ${spec.shippingNote} (${companyInfo.deliveryTiming}).`,
        companyInfo.subscriptionPolicy,
      ]}
      cards={cards}
      suitability={spec.suitability}
      officialPortalUrl={spec.officialUrl}
      medicalTreatments={spec.treatments}
      relatedProducts={relatedProducts}
      relatedHeading={`Shop & Counselling Support for ${spec.name}`}
      resultOneValue="Included"
      resultOneLabel={companyInfo.consultationFee}
      resultTwoValue="24/7"
      resultTwoLabel={`Doctor Appointments · Support ${companyInfo.supportHours}`}
      quoteText={`"Medical consultations are provided through affiliated Japanese medical clinics. Prescription medications are supplied only if prescribed by a licensed physician following your consultation."`}
      quoteAuthor={`Clinical Governance · Official Portal (${spec.officialUrl})`}
      bookingService={spec.name}
      otherTreatments={otherTreatments}
    />
  );
}

function TreatmentFallback() {
  return (
    <div className="min-h-screen bg-[#F5F6F8] pt-36 px-4 sm:px-8">
      <div className="max-w-[1160px] mx-auto space-y-8 animate-pulse">
        <div className="h-12 w-2/3 bg-slate-200 rounded-2xl" />
        <div className="aspect-[16/9] max-w-[960px] mx-auto bg-slate-200 rounded-[28px]" />
      </div>
    </div>
  );
}

export default function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <SubpageShell>
      <Suspense fallback={<TreatmentFallback />}>
        <TreatmentContent params={params} />
      </Suspense>
    </SubpageShell>
  );
}
