"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { MedicalTreatmentCard, ShopProductEntry } from "@/data/elifeData";

export interface RoveiaShowcaseCard {
  title: string;
  badge: string;
  detail: string;
  tone: "amber" | "cream" | "blue";
}

export interface RoveiaOtherCard {
  slug: string;
  title: string;
  subtitle: string;
  metricOneValue: string;
  metricOneLabel: string;
  metricTwoValue: string;
  metricTwoLabel: string;
  summary: string;
  img: string;
}

interface RoveiaProductLayoutProps {
  eyebrowBrand: string;
  headline: string;
  kpiOneLabel: string;
  kpiOneValue: string;
  kpiTwoLabel: string;
  kpiTwoValue: string;
  heroImg: string;
  heroVideo?: string;
  heroAlt: string;
  overviewTitle: string;
  overviewText: string;
  processIntro: string;
  processSteps: string[];
  cards: RoveiaShowcaseCard[];
  resultOneValue: string;
  resultOneLabel: string;
  resultTwoValue: string;
  resultTwoLabel: string;
  quoteText: string;
  quoteAuthor: string;
  bookingService: string;
  suitability?: string;
  officialPortalUrl?: string;
  medicalTreatments?: MedicalTreatmentCard[];
  relatedProducts?: ShopProductEntry[];
  relatedHeading?: string;
  otherTreatments: RoveiaOtherCard[];
}

const cardToneClasses: Record<RoveiaShowcaseCard["tone"], string> = {
  amber:
    "bg-gradient-to-br from-[#F97316] via-[#EA580C] to-[#C2410C] text-white",
  cream:
    "bg-gradient-to-br from-[#FBF4EC] via-[#F3E4D3] to-[#E9D2BA] text-slate-900",
  blue: "bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#1E3A8A] text-white",
};

const stepHeadings = [
  "Select Service & Slot",
  "Online Doctor Consultation",
  "Prescription & Discreet Delivery",
  "Subscription & Support Flexibility",
];

export default function RoveiaProductLayout({
  eyebrowBrand,
  headline,
  kpiOneLabel,
  kpiOneValue,
  kpiTwoLabel,
  kpiTwoValue,
  heroImg,
  heroVideo,
  heroAlt,
  overviewTitle,
  overviewText,
  processIntro,
  processSteps,
  cards,
  resultOneValue,
  resultOneLabel,
  resultTwoValue,
  resultTwoLabel,
  quoteText,
  quoteAuthor,
  bookingService,
  suitability,
  officialPortalUrl,
  medicalTreatments,
  relatedProducts,
  relatedHeading,
  otherTreatments,
}: RoveiaProductLayoutProps) {
  const groupedTreatments = (medicalTreatments || []).reduce<
    { group: string; items: MedicalTreatmentCard[] }[]
  >((acc, item) => {
    const existing = acc.find((g) => g.group === item.group);
    if (existing) {
      existing.items.push(item);
    } else {
      acc.push({ group: item.group, items: [item] });
    }
    return acc;
  }, []);
  const [carouselPage, setCarouselPage] = useState(0);

  const triggerBooking = () => {
    window.dispatchEvent(
      new CustomEvent("elife:open-booking", { detail: bookingService })
    );
  };

  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(otherTreatments.length / pageSize) - 1);
  const visibleOthers = otherTreatments.slice(
    carouselPage * pageSize,
    carouselPage * pageSize + pageSize
  );

  return (
    <div className="bg-[#F5F6F8] text-slate-900">
      {/* 1. Top Atmospheric Hero + 2 Pastel KPI Cards */}
      <section className="relative pt-32 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-8 overflow-hidden bg-gradient-to-br from-[#F5F7FA] via-[#E5ECF7] to-[#F4F5F7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[620px] h-[420px] rounded-full blur-[90px] opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(147, 197, 253, 0.55), transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="text-2xl sm:text-[28px] font-medium tracking-tight text-[#5C3A21] mb-4">
              {eyebrowBrand}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.035em] leading-[1.08] text-slate-950">
              {headline}
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-[#CFE1F9] px-6 py-5 flex items-center gap-5 shadow-2xs">
              <svg
                className="w-10 h-7 text-blue-600 shrink-0"
                viewBox="0 0 36 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="2 18 12 10 19 14 32 5" />
                <polyline points="26 5 32 5 32 11" />
              </svg>
              <div>
                <div className="text-xs font-medium text-slate-700">
                  {kpiOneLabel}
                </div>
                <div className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-950 mt-0.5">
                  {kpiOneValue}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#DCECE4] px-6 py-5 flex items-center gap-5 shadow-2xs">
              <svg
                className="w-10 h-7 text-emerald-600 shrink-0"
                viewBox="0 0 36 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="2 18 12 10 19 14 32 5" />
                <polyline points="26 5 32 5 32 11" />
              </svg>
              <div>
                <div className="text-xs font-medium text-slate-700">
                  {kpiTwoLabel}
                </div>
                <div className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-950 mt-0.5">
                  {kpiTwoValue}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Centered Rounded Hero Showcase Image / Video */}
      <div className="max-w-[960px] mx-auto px-4 sm:px-8 -mt-10 relative z-20">
        <div
          className={`relative aspect-[16/9] rounded-[24px] sm:rounded-[30px] overflow-hidden shadow-2xl ${
            heroImg.includes("/images/products/")
              ? "bg-white border border-slate-200/80"
              : "bg-slate-900"
          }`}
        >
          {heroVideo ? (
            <video
              src={heroVideo}
              poster={heroImg}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src={heroImg}
              alt={heroAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className={
                heroImg.includes("/images/products/")
                  ? "object-contain p-6 sm:p-10"
                  : "object-cover"
              }
            />
          )}
        </div>
      </div>

      {/* 3. Main 2-Column Body + Sticky Right CTA Card */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-20">
          {/* Overview */}
          <div>
            <h2 className="text-4xl sm:text-[48px] font-normal tracking-[-0.03em] text-slate-950 mb-4">
              {overviewTitle}
            </h2>
            <p className="text-base sm:text-[18px] text-slate-600 leading-[1.65] max-w-2xl font-light">
              {overviewText}
            </p>
          </div>

          {/* Live Grouped Treatments & Product Cards (Matches elife.clinic/en/category/*) */}
          {groupedTreatments.length > 0 && (
            <div id="solution-treatments" className="space-y-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200/80 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                    Treatments &amp; Available Formulations
                  </span>
                  <h2 className="text-3xl sm:text-[42px] font-normal tracking-[-0.03em] text-slate-950 mt-1">
                    Treatments
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  {medicalTreatments?.length} documented options · Doctor evaluation required for Rx
                </span>
              </div>

              {groupedTreatments.map((grp) => (
                <div key={grp.group} className="space-y-5">
                  <h3 className="text-xl sm:text-2xl font-normal tracking-tight text-slate-900">
                    {grp.group}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {grp.items.map((item, idx) => (
                      <article
                        key={`${grp.group}-${item.title}-${idx}`}
                        className="group rounded-[24px] bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-xl transition-all p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <span className="text-[11px] font-medium text-slate-500 leading-tight">
                              {item.preTitle}
                            </span>
                            {item.tag && (
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide shrink-0 ${
                                  item.tag.toLowerCase().includes("sold")
                                    ? "bg-slate-200 text-slate-700"
                                    : "bg-rose-500 text-white"
                                }`}
                              >
                                {item.tag}
                              </span>
                            )}
                          </div>

                          <h4 className="text-lg font-medium tracking-tight text-slate-950 leading-snug">
                            {item.title}
                          </h4>
                          <div className="text-xs font-semibold text-blue-600 mt-1">
                            {item.price}
                          </div>

                          <div className="relative aspect-[4/3] rounded-2xl bg-[#F4F7FB] overflow-hidden my-4">
                            <Image
                              src={item.img}
                              alt={item.title}
                              fill
                              sizes="(max-width: 640px) 100vw, 280px"
                              className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        </div>

                        <div className="space-y-2 pt-1">
                          <button
                            type="button"
                            onClick={triggerBooking}
                            className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-blue-600 text-white text-xs font-medium transition-colors cursor-pointer"
                          >
                            Book Doctor Consultation →
                          </button>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-2 px-4 rounded-xl border border-slate-200 hover:border-slate-900 text-slate-700 text-xs font-medium transition-colors"
                          >
                            Learn more on eLife ↗
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}

              <div className="text-center space-y-4 pt-2">
                <p className="text-[11.5px] text-slate-500 max-w-xl mx-auto leading-relaxed">
                  *Prices listed above are based on the minimum amount for each
                  treatment. eLife connects customers with affiliated Japanese
                  medical institutions; examinations, prescribing, and
                  dispensing are handled by licensed physicians.
                </p>
                <button
                  type="button"
                  onClick={triggerBooking}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0F172A] hover:bg-blue-600 text-white text-xs sm:text-sm font-medium shadow-md transition-colors cursor-pointer"
                >
                  <span>Find what&apos;s right for you</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          )}

          {/* Vertical Numbered Timeline "Our Process" (Matches Recording 00:48 - 00:51) */}
          <div>
            <h2 className="text-4xl sm:text-[48px] font-normal tracking-[-0.03em] text-slate-950 mb-3">
              Our Process
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mb-10 font-light">
              {processIntro}
            </p>

            <div className="relative pl-10 space-y-12 mb-14 before:content-[''] before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-px before:bg-slate-300">
              {processSteps.map((step, i) => (
                <div key={step} className="relative">
                  <span className="absolute -left-10 top-1 w-7 h-7 rounded-full bg-slate-950 text-white text-xs font-semibold flex items-center justify-center shadow-xs">
                    {i + 1}
                  </span>
                  <div className="text-xs font-medium text-slate-400 mb-1">
                    Step {i + 1}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-normal tracking-tight text-slate-950 mb-2">
                    {stepHeadings[i] || `Clinical Stage ${i + 1}`}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            {/* 3-Column Visual Product / Dosage Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {cards.slice(0, 3).map((card) => (
                <div
                  key={card.title}
                  onClick={triggerBooking}
                  className={`${cardToneClasses[card.tone]} rounded-2xl p-6 min-h-[240px] flex flex-col justify-between shadow-md hover:-translate-y-1 transition-transform cursor-pointer`}
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider opacity-80 mb-2">
                      eLife Solution Option
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs opacity-85 mt-2.5 leading-relaxed">
                      {card.detail}
                    </p>
                  </div>
                  <div className="pt-4">
                    <span className="inline-block px-3.5 py-1.5 rounded-full bg-black/15 backdrop-blur-xs text-xs font-semibold">
                      {card.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {suitability && (
              <div className="mt-8 rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    Who This Solution Is For · Online Consultation
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {suitability}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={triggerBooking}
                    className="px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Book Consultation →
                  </button>
                  {officialPortalUrl && (
                    <a
                      href={officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-full bg-[#F4F4F5] hover:bg-slate-200 text-slate-800 text-xs font-medium transition-colors"
                    >
                      Official Portal ↗
                    </a>
                  )}
                </div>
              </div>
            )}

            {relatedProducts && relatedProducts.length > 0 && (
              <div className="mt-12 pt-10 border-t border-slate-200/80">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                      {relatedHeading || "Recommended Products & Counselling"}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-950 mt-1">
                      Products Available for This Concern
                    </h3>
                  </div>
                  <Link
                    href="/products"
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    View Full Product Catalog →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedProducts.map((prod) => (
                    <div
                      key={prod.slug}
                      className="group rounded-2xl bg-white border border-slate-200/75 hover:shadow-md transition-all p-4 flex flex-col justify-between"
                    >
                      <div>
                        <Link
                          href={`/products/${prod.slug}`}
                          className="block relative aspect-[4/3] rounded-xl bg-[#F8FAFC] border border-slate-200/50 overflow-hidden mb-3"
                        >
                          <Image
                            src={prod.img}
                            alt={prod.name}
                            fill
                            sizes="(max-width: 640px) 100vw, 240px"
                            className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                        <div className="text-[10.5px] font-semibold text-blue-600">
                          {prod.brand} · {prod.categoryType}
                        </div>
                        <Link
                          href={`/products/${prod.slug}`}
                          className="block text-sm font-medium text-slate-950 hover:text-blue-600 transition-colors mt-1 line-clamp-2"
                        >
                          {prod.name}
                        </Link>
                        <div className="flex items-baseline gap-2 mt-1.5">
                          <span className="text-sm font-semibold text-blue-600">
                            {prod.price}
                          </span>
                          {prod.comparePrice && (
                            <span className="text-[11px] text-slate-400 line-through">
                              {prod.comparePrice}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11.5px]">
                        <button
                          type="button"
                          onClick={triggerBooking}
                          className="text-slate-600 hover:text-blue-600 font-medium cursor-pointer"
                        >
                          Consult →
                        </button>
                        <Link
                          href={`/products/${prod.slug}`}
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          View Product →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Soft-Blue Results & Clinical Quote Box */}
          <div className="rounded-[28px] bg-[#DCE8FA] p-5 sm:p-7 relative">
            <span className="hidden sm:flex absolute -top-2.5 left-1/2 -translate-x-1/2 text-blue-600 font-bold text-lg">
              +
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 sm:p-7">
                <div className="text-4xl sm:text-5xl font-normal tracking-tight text-slate-950">
                  {resultOneValue}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-2">
                  {resultOneLabel}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-7">
                <div className="text-4xl sm:text-5xl font-normal tracking-tight text-slate-950">
                  {resultTwoValue}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-2">
                  {resultTwoLabel}
                </div>
              </div>
            </div>

            <div className="mt-4 bg-white rounded-2xl p-6 sm:p-8 flex gap-4 items-start">
              <span className="text-4xl font-serif leading-none text-slate-200 select-none">
                “
              </span>
              <div>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {quoteText}
                </p>
                <p className="text-xs font-medium text-slate-500 mt-4">
                  {quoteAuthor}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Floating Blue Grid CTA Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
          <div className="cta-grid-card rounded-[26px] p-7 shadow-lg relative overflow-hidden border border-blue-200/70">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 flex flex-col items-end gap-1.5 opacity-85"
            >
              <span className="w-5 h-5 rounded-full bg-blue-500/80 shadow-sm rotate-12 block" />
              <span className="w-7 h-3.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 shadow-sm -rotate-45 block mr-2" />
              <span className="text-white/90 font-bold text-lg leading-none mr-5">
                +
              </span>
            </div>

            <div className="relative z-10 pt-8">
              <h3 className="text-2xl sm:text-[26px] font-normal tracking-tight leading-[1.18] text-slate-950">
                Ready to Start
                <br />
                Your Care?
              </h3>
              <p className="text-xs text-slate-600 mt-3 mb-7 max-w-[210px] leading-relaxed">
                Consult a Japanese-licensed doctor online (consultation fee
                included). Bilingual support available.
              </p>

              <button
                type="button"
                onClick={triggerBooking}
                className="w-full bg-[#1D7AFC] hover:bg-blue-700 text-white text-xs sm:text-sm font-medium py-3.5 px-5 rounded-full shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Start Now</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </aside>
      </section>

      {/* 4. Bottom "Other Treatments:" Cards with KPI Chips + Pager (Matches Recording 00:53) */}
      <section className="max-w-[1160px] mx-auto px-4 sm:px-8 pb-20 sm:pb-28 border-t border-slate-200/80 pt-16">
        <h2 className="text-3xl sm:text-[44px] font-normal tracking-[-0.03em] text-slate-950 mb-10">
          Other Treatments:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleOthers.map((item) => (
            <Link
              key={item.slug}
              href={`/treatments/${item.slug}`}
              className="group rounded-3xl bg-white border border-slate-200/70 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.86]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-slate-900">
                    {item.subtitle}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-normal tracking-tight text-slate-950 group-hover:text-blue-600 transition-colors mb-3">
                    {item.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="rounded-xl bg-[#EAF2FD] px-3 py-2">
                      <div className="text-sm font-semibold text-slate-950">
                        {item.metricOneValue}
                      </div>
                      <div className="text-[10px] text-slate-600">
                        {item.metricOneLabel}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#E4F3EC] px-3 py-2">
                      <div className="text-sm font-semibold text-slate-950">
                        {item.metricTwoValue}
                      </div>
                      <div className="text-[10px] text-slate-600">
                        {item.metricTwoLabel}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 text-xs font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                Read Protocol →
              </div>
            </Link>
          ))}
        </div>

        {maxPage > 0 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCarouselPage((p) => (p <= 0 ? maxPage : p - 1))}
              aria-label="Previous treatments"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:border-slate-900 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setCarouselPage((p) => (p >= maxPage ? 0 : p + 1))}
              aria-label="Next treatments"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:border-slate-900 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
            >
              →
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
