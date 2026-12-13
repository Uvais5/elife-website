import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import RoveiaProductLayout from "@/components/RoveiaProductLayout";
import SubpageShell from "@/components/SubpageShell";
import {
  companyInfo,
  elifeSpecialties,
  shopProductCatalog,
} from "@/data/elifeData";

export function generateStaticParams() {
  return shopProductCatalog.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = shopProductCatalog.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Product Not Found — eLife Official Shop" };
  }
  return {
    title: `${product.name} (${product.brand}) — eLife Clinic`,
    description: `${product.price} · ${product.description}`,
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = shopProductCatalog.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const otherTreatments = elifeSpecialties.map((s) => ({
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

  return (
    <RoveiaProductLayout
      eyebrowBrand={`eLife Official Shop · ${product.brand}`}
      headline={product.headline}
      kpiOneLabel={product.kpiPrimaryLabel}
      kpiOneValue={product.kpiPrimaryValue}
      kpiTwoLabel={product.kpiSecondaryLabel}
      kpiTwoValue={product.kpiSecondaryValue}
      heroImg={product.img}
      heroAlt={product.name}
      overviewTitle={`${product.name} · ${product.categoryType}`}
      overviewText={`${product.description} Listed price on shop.elife.clinic/en: ${product.price}${product.comparePrice ? ` (standard price ${product.comparePrice})` : ""}. Target concerns: ${product.concerns.join(", ")}.`}
      processIntro="Carried through eLife's Official Online Shop (shop.elife.clinic/en) with nationwide courier delivery and flexible subscription management."
      processSteps={[
        `Listed under ${product.brand} (${product.categoryType}) on ${product.collectionUrl}.`,
        companyInfo.linePromo,
        `Payments supported: ${companyInfo.payments.join(", ")} (via ${companyInfo.paymentProcessors.join(" and ")}).`,
        companyInfo.subscriptionPolicy,
      ]}
      cards={product.highlights}
      resultOneValue={product.kpiPrimaryValue}
      resultOneLabel={product.kpiPrimaryLabel}
      resultTwoValue="48h"
      resultTwoLabel={`Subscription Pause/Cancel Notice · ${companyInfo.supportHours}`}
      quoteText={`"Retail cosmetics and supplements from shop.elife.clinic/en are separate from doctor-prescribed medications on elife.clinic/en. ${companyInfo.returnsPolicy}"`}
      quoteAuthor={`Official Collection · ${product.collectionUrl}`}
      bookingService={`Doctor's Cosmetics (${product.brand})`}
      otherTreatments={otherTreatments}
    />
  );
}

function ProductFallback() {
  return (
    <div className="min-h-screen bg-[#F5F6F8] pt-36 px-4 sm:px-8">
      <div className="max-w-[1160px] mx-auto space-y-8 animate-pulse">
        <div className="h-12 w-2/3 bg-slate-200 rounded-2xl" />
        <div className="aspect-[16/9] max-w-[960px] mx-auto bg-slate-200 rounded-[28px]" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <SubpageShell>
      <Suspense fallback={<ProductFallback />}>
        <ProductContent params={params} />
      </Suspense>
    </SubpageShell>
  );
}
