import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageShell from "@/components/SubpageShell";
import TreatmentBookingButton from "@/components/TreatmentBookingButton";
import {
  allShopBrands,
  companyInfo,
  cosmeticsBrands,
  shopProductCatalog,
} from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Doctor's Cosmetics & Online Shop — eLife Clinic",
  description:
    "Curated brands on shop.elife.clinic/en: CHRISTINA (10 SKUs), Lekarka (3 SKUs), plus RESTORE (7 SKUs), ZO Skin Health, Obagi Medical, and supplements including Pure Placenta D.R., Heliocare 360° Oral, and Methuselah N.M.N.",
};

export default function CosmeticsPage() {
  return (
    <SubpageShell>
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
            shop.elife.clinic/en · Clinic-Curated Brands
          </div>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.08] text-slate-900 max-w-3xl">
            Doctor&apos;s <span className="text-blue-600">Cosmetics</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl leading-relaxed">
            Browse verified storefronts and Yen pricing from eLife&apos;s
            Official Online Shop—including CHRISTINA (20% off first subscription,
            45-day cycle), Lekarka, plus RESTORE, ZO Skin Health, Obagi
            Medical, and clinic supplements. {companyInfo.linePromo}.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TreatmentBookingButton serviceName="Doctor's Cosmetics & Official Shop" />
            <Link
              href="/products"
              className="px-6 py-3 rounded-full bg-white border border-slate-200 hover:border-slate-900 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
            >
              Browse All {shopProductCatalog.length} Verified SKUs →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cosmeticsBrands.map((brand) => {
            const isPackshot = brand.img.includes("/images/products/");
            return (
            <article
              key={brand.brand}
              className="rounded-[28px] overflow-hidden bg-[#F4F4F5] border border-slate-200/70 flex flex-col"
            >
              <div
                className={`relative h-64 ${
                  isPackshot ? "bg-white border-b border-slate-200/70" : "bg-slate-900"
                }`}
              >
                <Image
                  src={brand.img}
                  alt={brand.brand}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className={
                    isPackshot
                      ? "object-contain p-6 pb-16"
                      : "object-cover brightness-[0.82]"
                  }
                />
                <div
                  className={`absolute inset-0 ${
                    isPackshot
                      ? "bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent"
                      : "bg-gradient-to-t from-black/70 via-transparent to-black/15"
                  }`}
                />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="text-xs text-white/80">{brand.area}</div>
                  <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
                    {brand.brand}
                  </h2>
                </div>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {brand.note}
                </p>
                <div className="space-y-2.5">
                  {brand.featuredProducts.map((prod) => {
                    const matched = shopProductCatalog.find(
                      (p) =>
                        p.name === prod.name ||
                        p.name.startsWith(prod.name)
                    );
                    return (
                      <div
                        key={prod.name}
                        className="rounded-2xl bg-white px-4 py-3 border border-slate-200/70 flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {matched && (
                            <div className="relative w-10 h-10 shrink-0 rounded-lg bg-[#F8FAFC] border border-slate-200/60 overflow-hidden">
                              <Image
                                src={matched.img}
                                alt={matched.name}
                                fill
                                sizes="40px"
                                className="object-contain p-1"
                              />
                            </div>
                          )}
                          {matched ? (
                            <Link
                              href={`/products/${matched.slug}`}
                              className="font-semibold text-slate-900 hover:text-blue-600 transition-colors truncate"
                            >
                              {prod.name}
                            </Link>
                          ) : (
                            <span className="font-semibold text-slate-900 truncate">
                              {prod.name}
                            </span>
                          )}
                        </div>
                        <span className="text-blue-600 font-medium text-right shrink-0">
                          {prod.price}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold">
                  <a
                    href={brand.collectionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Official Collection Page ↗
                  </a>
                  <Link
                    href="/products"
                    className="text-slate-600 hover:text-slate-950 transition-colors"
                  >
                    Full Catalog →
                  </Link>
                </div>
              </div>
            </article>
            );
          })}
        </div>

        {/* Complete 20 Official Shop Brands Index */}
        <div className="rounded-[28px] bg-[#F8FAFC] border border-slate-200/80 p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Complete Storefront Index
              </div>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900 mt-1">
                All {allShopBrands.length} Brands on shop.elife.clinic/en
              </h2>
            </div>
            <a
              href="https://shop.elife.clinic/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Open Official Shop ↗
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {allShopBrands.map((b) => (
              <a
                key={b.brand}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white border border-slate-200/70 p-3.5 hover:border-blue-400 transition-colors"
              >
                <div className="font-semibold text-slate-900">{b.brand}</div>
                <div className="text-slate-500 mt-0.5">{b.area}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
