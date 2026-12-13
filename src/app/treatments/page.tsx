import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageShell from "@/components/SubpageShell";
import { companyInfo, elifeSpecialties } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Online Medical Services (11 Specialties) — eLife Clinic",
  description:
    "Explore all 11 online medical services at eLife Clinic (elife.clinic/en): Weight Loss, Medical Skincare, Menopause Relief (HRT), ED Treatment, Men's & Women's Hair Loss, Anti-Aging, Birth Control, Flu Prevention, Hay Fever Treatment, and Sleep.",
};

export default function TreatmentsPage() {
  return (
    <SubpageShell>
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
            elife.clinic/en · {companyInfo.doctorAvailability}
          </div>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.08] text-slate-900 max-w-3xl">
            Online <span className="text-blue-600">Medical Treatments</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl leading-relaxed">
            All 11 online medical categories from elife.clinic/en.{" "}
            {companyInfo.prescribingNote} Support hours:{" "}
            {companyInfo.supportHours}. Looking for non-prescription skincare?{" "}
            <Link
              href="/products"
              className="text-blue-600 underline font-medium"
            >
              Visit Official Shop
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {elifeSpecialties.map((spec, idx) => (
            <Link
              key={spec.id}
              href={`/treatments/${spec.slug}`}
              className="group rounded-[28px] overflow-hidden bg-[#F4F4F5] hover:bg-white border border-slate-200/70 hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-slate-900">
                {spec.video ? (
                  <video
                    src={spec.video}
                    poster={spec.img}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.82]"
                  />
                ) : (
                  <Image
                    src={spec.img}
                    alt={spec.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.82]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-slate-900">
                  {String(idx + 1).padStart(2, "0")} · {spec.subtitle}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs text-white/75">{spec.tag}</div>
                  <h2 className="text-2xl sm:text-3xl font-normal tracking-tight mt-0.5">
                    {spec.name}
                  </h2>
                </div>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                    {spec.desc}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    <strong className="text-slate-700">Who it is for:</strong>{" "}
                    {spec.suitability}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {spec.treatments.slice(0, 5).map((item) => (
                      <span
                        key={item.title}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-200/70 text-[11px] font-medium text-slate-700"
                      >
                        {item.title} ({item.price})
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500">
                    {spec.treatments.length} treatments · {spec.priceNote}
                  </span>
                  <span className="text-blue-600 group-hover:translate-x-1 transition-transform">
                    View Treatments &amp; Consult →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Official Online Shop Categories (12 & 13 in eLife Services Grid) */}
        <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-7">
          <Link
            href="/cosmetics"
            className="group rounded-[28px] overflow-hidden bg-[#F4F4F5] hover:bg-white border border-slate-200/70 hover:shadow-xl transition-all flex items-center gap-6 p-6"
          >
            <div className="relative w-28 h-28 shrink-0 rounded-2xl overflow-hidden bg-white border border-slate-200/60">
              <Image
                src="/images/services/doctor-s-cosmetics.webp"
                alt="Doctor's Cosmetics"
                fill
                sizes="120px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                12 · Official Shop (Non-Prescription)
              </span>
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mt-0.5">
                Doctor&apos;s Cosmetics
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                20 brands including Christina, Lekarka, plus RESTORE, ZO Skin
                Health &amp; Obagi Medical.
              </p>
            </div>
          </Link>

          <Link
            href="/products"
            className="group rounded-[28px] overflow-hidden bg-[#F4F4F5] hover:bg-white border border-slate-200/70 hover:shadow-xl transition-all flex items-center gap-6 p-6"
          >
            <div className="relative w-28 h-28 shrink-0 rounded-2xl overflow-hidden bg-white border border-slate-200/60">
              <Image
                src="/images/services/supplements.webp"
                alt="Supplements"
                fill
                sizes="120px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                13 · Official Shop (Non-Prescription)
              </span>
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mt-0.5">
                Supplements
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Pure Placenta D.R., Heliocare 360° Oral, Methuselah N.M.N.
                &amp; clinical wellness supplements.
              </p>
            </div>
          </Link>
        </div>
      </section>
    </SubpageShell>
  );
}
