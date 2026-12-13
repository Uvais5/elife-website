"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  allShopBrands,
  companyInfo,
  shopCategories,
  shopConcerns,
  shopProductCatalog,
} from "@/data/elifeData";

const brandFilters = [
  "All",
  "Christina",
  "Lekarka",
  "plus RESTORE",
  "Supplements",
] as const;

export default function ProductCatalogClient() {
  const [selectedBrand, setSelectedBrand] =
    useState<(typeof brandFilters)[number]>("All");
  const [selectedConcern, setSelectedConcern] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const concernParam = new URLSearchParams(window.location.search).get(
      "concern"
    );
    if (concernParam && shopConcerns.includes(concernParam)) {
      const id = window.requestAnimationFrame(() => {
        setSelectedConcern(concernParam);
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const filtered = shopProductCatalog.filter((item) => {
    const matchesBrand =
      selectedBrand === "All" || item.brand === selectedBrand;
    const matchesConcern =
      selectedConcern === "All" || item.concerns.includes(selectedConcern);
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.categoryType.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesBrand && matchesConcern && matchesQuery;
  });

  return (
    <div className="space-y-16">
      {/* 1. Promotion & Separation Notice */}
      <div className="rounded-[24px] bg-blue-50/80 border border-blue-200/70 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            eLife Official Online Shop (shop.elife.clinic/en)
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {companyInfo.linePromo}. Non-prescription skincare and wellness
            supplements ship nationwide; prescription medications require an{" "}
            <Link
              href="/treatments"
              className="text-blue-600 underline font-medium"
            >
              online doctor consultation
            </Link>{" "}
            at an affiliated Japanese medical clinic.
          </p>
        </div>
        <a
          href="https://shop.elife.clinic/en"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs font-medium transition-colors text-center"
        >
          Visit shop.elife.clinic →
        </a>
      </div>

      {/* 2. Brand Tabs, Concern Filter & Search Bar */}
      <div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {brandFilters.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedBrand === brand
                    ? "bg-slate-950 text-white shadow-sm"
                    : "bg-[#F4F4F5] text-slate-700 hover:bg-slate-200"
                }`}
              >
                {brand === "All" ? `All Verified SKUs (${shopProductCatalog.length})` : brand}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={selectedConcern}
              onChange={(e) => setSelectedConcern(e.target.value)}
              aria-label="Filter by concern"
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
            >
              <option value="All">All Concerns (12)</option>
              {shopConcerns.map((concern) => (
                <option key={concern} value={concern}>
                  {concern}
                </option>
              ))}
            </select>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Christina, Lekarka, plus RESTORE, NMN..."
              className="w-full sm:w-64 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.slug}
              className="group rounded-[26px] bg-[#F4F4F5] hover:bg-white border border-slate-200/70 hover:shadow-lg transition-all p-6 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/products/${item.slug}`}
                  className="block relative aspect-[4/3] rounded-[18px] bg-white border border-slate-200/60 overflow-hidden mb-5"
                >
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-semibold text-blue-600 border border-slate-200/60">
                    {item.brand}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {item.categoryType}
                  </span>
                </div>

                <h2 className="text-xl font-medium tracking-tight text-slate-900">
                  {item.name}
                </h2>
                <div className="flex items-baseline gap-2.5 mt-1.5">
                  <span className="text-base font-semibold text-blue-600">
                    {item.price}
                  </span>
                  {item.comparePrice && (
                    <span className="text-xs text-slate-400 line-through">
                      {item.comparePrice}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {item.subNote}
                </div>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-4">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.concerns.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 rounded-full bg-white text-[10.5px] font-medium text-slate-600 border border-slate-200/60"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <Link
                  href="/get-started"
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
                >
                  Counselling / Consult →
                </Link>
                <Link
                  href={`/products/${item.slug}`}
                  className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Product Details →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-sm text-slate-500">
            No matching products found. Try clearing your filter or search term.
          </div>
        )}
      </div>

      {/* 3. Full Shop Taxonomy: 15 Product Types & 20 Shop Brands */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200">
        <div className="lg:col-span-5 rounded-[26px] bg-[#F8FAFC] border border-slate-200/70 p-7">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
            Shop Taxonomy (15 Categories)
          </div>
          <h3 className="text-xl font-medium tracking-tight text-slate-900 mb-4">
            Product Types on shop.elife.clinic/en
          </h3>
          <div className="flex flex-wrap gap-2">
            {shopCategories.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[26px] bg-[#F8FAFC] border border-slate-200/70 p-7">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
            Official Storefront Directory ({allShopBrands.length} Brands)
          </div>
          <h3 className="text-xl font-medium tracking-tight text-slate-900 mb-4">
            All Brands Carried at eLife Shop
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {allShopBrands.map((b) => (
              <a
                key={b.brand}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white border border-slate-200/70 px-3.5 py-2.5 flex items-center justify-between gap-2 hover:border-blue-400 transition-colors"
              >
                <span className="font-semibold text-slate-900">{b.brand}</span>
                <span className="text-[11px] text-slate-500 text-right">
                  {b.area} ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
