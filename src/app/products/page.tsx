import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ProductCatalogClient from "@/components/ProductCatalogClient";
import SubpageShell from "@/components/SubpageShell";

export const metadata: Metadata = {
  title: "Official Online Shop & Doctor's Cosmetics — eLife Clinic",
  description:
    "Browse verified SKUs and Yen pricing from eLife's Official Online Shop (shop.elife.clinic/en): Christina, Lekarka, plus RESTORE, Pure Placenta D.R., Heliocare 360°, and Methuselah N.M.N.",
};

function CatalogFallback() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
      {[1, 2, 3].map((k) => (
        <div key={k} className="h-80 rounded-[26px] bg-slate-100" />
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <SubpageShell>
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
            shop.elife.clinic/en · Verified Storefront Catalog
          </div>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.08] text-slate-900 max-w-3xl">
            Doctor&apos;s Cosmetics &amp;{" "}
            <span className="text-blue-600">Wellness Shop</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl leading-relaxed">
            Explore curated medical-grade skincare and supplements across 20
            official brands and 12 skin &amp; wellness concerns. Christina
            subscriptions offer 20% off your first order on a 45-day delivery
            cycle. Need prescription care?{" "}
            <Link
              href="/treatments"
              className="text-blue-600 underline font-medium"
            >
              View Online Medical Services
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1280px] mx-auto">
        <Suspense fallback={<CatalogFallback />}>
          <ProductCatalogClient />
        </Suspense>
      </section>
    </SubpageShell>
  );
}
