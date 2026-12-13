import type { Metadata } from "next";
import Link from "next/link";
import SubpageShell from "@/components/SubpageShell";
import { elifeSitemap } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Site Map — eLife Clinic",
  description:
    "Complete site map of eLife Clinic: 11 online medical services (elife.clinic/en), 24 verified shop SKUs & 20 cosmetics brands (shop.elife.clinic/en), consultation/shipping guide, and policies.",
};

export default function SitemapPage() {
  return (
    <SubpageShell>
      {/* Top Wave Header */}
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
            elife.clinic/en · Architecture &amp; Navigation
          </div>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.08] text-slate-900 max-w-3xl">
            elife Clinic <span className="text-blue-600">Site Map</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl leading-relaxed">
            Every medical specialty, prescription product line, Doctor&apos;s
            Cosmetics brand, shipping rule, and legal disclosure across the
            elife telehealth platform—organized in one structured index.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <Link
              href="/sitemap.xml"
              className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-800 font-medium hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              XML Sitemap (/sitemap.xml) ↗
            </Link>
            <Link
              href="/products"
              className="px-4 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              Browse All Products &amp; Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Structured Site Map Tree */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {elifeSitemap.map((group, idx) => (
            <div
              key={group.section}
              className="rounded-[28px] bg-[#F4F4F5] p-7 sm:p-9 border border-slate-200/70"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-mono text-blue-600 font-semibold">
                  0{idx + 1}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {group.links.length} routes
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
                {group.section}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 mb-6">
                {group.description}
              </p>

              <ul className="space-y-3 divide-y divide-slate-200/80">
                {group.links.map((link) => (
                  <li key={link.href} className="pt-3 first:pt-0">
                    <Link
                      href={link.href}
                      className="group flex items-start justify-between gap-4"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {link.label}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {link.note}
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-mono text-slate-400 group-hover:text-blue-600 transition-colors mt-0.5">
                        {link.href} →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </SubpageShell>
  );
}
