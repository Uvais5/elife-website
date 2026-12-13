"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  companyInfo,
  shopConcerns,
  shopProductCatalog,
} from "@/data/elifeData";

interface OfficialShopShowcaseProps {
  onOpenBooking?: (serviceName: string) => void;
}

const showcaseTabs = [
  "Featured",
  "Christina",
  "Lekarka",
  "plus RESTORE",
  "Supplements",
] as const;

const featuredSlugs = new Set([
  "christina-theraskin-hyaluronic-serum",
  "christina-unstress-total-serenity-serum",
  "lekarka-drex-brightly-moist-shine-bubble",
  "lekarka-stem-bright-essence-w",
  "plus-restore-nano-hq-cream-ex-4",
  "plus-restore-melasma-treatment-set",
  "pure-placenta-dr",
  "heliocare-360-oral",
  "methuselah-nmn",
]);

export default function OfficialShopShowcase({
  onOpenBooking,
}: OfficialShopShowcaseProps) {
  const [activeTab, setActiveTab] =
    useState<(typeof showcaseTabs)[number]>("Featured");
  const [selectedConcern, setSelectedConcern] = useState<string>("All");

  const visibleItems = shopProductCatalog.filter((item) => {
    const matchesConcern =
      selectedConcern === "All" || item.concerns.includes(selectedConcern);
    if (!matchesConcern) return false;
    if (selectedConcern !== "All") return true;
    return activeTab === "Featured"
      ? featuredSlugs.has(item.slug)
      : item.brand === activeTab;
  });

  return (
    <section
      id="official-shop"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-[1380px] mx-auto"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Official Online Shop · shop.elife.clinic/en
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.03em] text-slate-900 mt-2">
            Doctor&apos;s Cosmetics &amp; Supplements
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <Link
            href={
              selectedConcern === "All"
                ? "/products"
                : `/products?concern=${encodeURIComponent(selectedConcern)}`
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs sm:text-sm font-medium transition-colors"
          >
            <span>Browse All {shopProductCatalog.length} Products</span>
            <span>→</span>
          </Link>
          <Link
            href="/cosmetics"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#F4F4F5] hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium transition-colors"
          >
            Explore 20 Shop Brands
          </Link>
        </div>
      </div>

      {/* Brand & Concern Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-9 pb-6 border-b border-slate-200/80">
        <div className="flex flex-wrap gap-2">
          {showcaseTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setSelectedConcern("All");
                setActiveTab(tab);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedConcern === "All" && activeTab === tab
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-[#F4F4F5] text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab === "Featured"
                ? `Featured (${shopProductCatalog.filter((p) => featuredSlugs.has(p.slug)).length})`
                : tab}
            </button>
          ))}

          <select
            value={selectedConcern}
            onChange={(e) => setSelectedConcern(e.target.value)}
            aria-label="Filter products by problem or concern"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
          >
            <option value="All">Filter by Concern (12)</option>
            {shopConcerns.map((concern) => (
              <option key={concern} value={concern}>
                {concern}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-slate-500 max-w-md">
          {companyInfo.linePromo} · Separate from doctor-prescribed medications
          on elife.clinic/en.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <article
            key={item.slug}
            className="group rounded-[26px] bg-[#F4F4F5] hover:bg-white border border-slate-200/70 hover:shadow-xl transition-all p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <Link
                href={`/products/${item.slug}`}
                className="block relative aspect-[4/3] rounded-[20px] bg-white border border-slate-200/60 overflow-hidden mb-5"
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-50/95 text-[10.5px] font-semibold text-blue-600 border border-slate-200/70">
                  {item.brand}
                </span>
              </Link>

              <div className="text-xs font-medium text-slate-500">
                {item.categoryType}
              </div>

              <h3 className="text-xl sm:text-[22px] font-medium tracking-tight text-slate-900 mt-1 line-clamp-2">
                <Link
                  href={`/products/${item.slug}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {item.name}
                </Link>
              </h3>

              <div className="flex items-baseline gap-2.5 mt-2">
                <span className="text-lg font-semibold text-blue-600">
                  {item.price}
                </span>
                {item.comparePrice && (
                  <span className="text-sm text-slate-400 line-through">
                    {item.comparePrice}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {item.concerns.slice(0, 3).map((concern) => (
                  <Link
                    key={concern}
                    href={`/products?concern=${encodeURIComponent(concern)}`}
                    className="px-2 py-0.5 rounded-full bg-white hover:border-blue-400 text-[10.5px] font-medium text-slate-600 border border-slate-200/60 transition-colors"
                  >
                    {concern}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-slate-200/80 flex items-center justify-between text-xs">
              {onOpenBooking ? (
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(`Doctor's Cosmetics (${item.brand})`)
                  }
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors cursor-pointer"
                >
                  Book Counselling →
                </button>
              ) : (
                <Link
                  href="/get-started"
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
                >
                  Book Counselling →
                </Link>
              )}
              <Link
                href={`/products/${item.slug}`}
                className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                View Product →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
