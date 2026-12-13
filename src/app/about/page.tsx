import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageShell from "@/components/SubpageShell";
import { companyInfo } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "About eLife — Corporate Information, Partner Clinics & Physicians",
  description:
    "Corporate information for elife株式会社 (elife Inc.), partner medical institution Wellness Plus Clinic (Director Dr. Masayuki Oshima), Dr. Ayako Sekine, leadership team, publications, and official partners.",
};

export default function AboutPage() {
  return (
    <SubpageShell>
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
              {companyInfo.legalName} · Official Information
            </div>
            <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.08] text-slate-900">
              Your Wellness is{" "}
              <span className="text-blue-600">Our Mission</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
              {companyInfo.mission} Working with partner clinics, licensed
              doctors, and counselors, eLife connects patients across Japan with
              24/7 online consultations, prescription fulfillment where
              clinically appropriate, and an Official Online Shop.
            </p>
          </div>

          <div className="lg:col-span-5 relative aspect-[16/10] rounded-[26px] overflow-hidden shadow-xl bg-slate-900">
            <Image
              src="/images/partners/elife-mission.webp"
              alt="eLife Clinic Mission"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-12">
        {/* Corporate & Partner Clinic Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-[28px] bg-[#F4F4F5] p-8 border border-slate-200/70 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Corporate Information
            </div>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
              {companyInfo.legalName}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Business Address:</strong> {companyInfo.address}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Online Medical Portal:</strong> {companyInfo.sourceUrl}{" "}
              ({companyInfo.doctorAvailability})
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Official Online Shop:</strong> {companyInfo.shopUrl} ·
              Customer Support: {companyInfo.supportHours}
            </p>
          </div>

          <div className="rounded-[28px] bg-[#F4F4F5] p-8 border border-slate-200/70 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Affiliated Medical Partner Clinic
            </div>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
              {companyInfo.partnerClinic.name}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Location:</strong> {companyInfo.partnerClinic.location}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Director:</strong> {companyInfo.partnerClinic.director}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Clinic Business Hours:</strong>{" "}
              {companyInfo.partnerClinic.hours}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/guide"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                View Shipping &amp; Payment Guide →
              </Link>
              <Link
                href="/sitemap"
                className="text-xs font-semibold text-slate-700 hover:underline"
              >
                View Full Site Map →
              </Link>
            </div>
          </div>
        </div>

        {/* Management Team, Board Members & Physicians */}
        <div>
          <div className="mb-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Management Team, Board Members &amp; Physicians
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 mt-1">
              Medical &amp; Executive Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companyInfo.leadership.map((person) => (
              <div
                key={person.name}
                className="rounded-[26px] bg-[#F8FAFC] border border-slate-200/70 p-7 space-y-2.5"
              >
                <div className="text-xs font-semibold text-blue-600">
                  {person.role}
                </div>
                <h3 className="text-xl font-medium text-slate-950">
                  {person.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Publications, News, Media Partners & Official Links */}
        <div
          id="publications"
          className="rounded-[28px] bg-[#F8FAFC] p-8 border border-slate-200/80"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">
            Official Sections &amp; External Portals
          </div>
          <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900 mb-5">
            Information, Publications &amp; Partners
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companyInfo.aboutLinks.map((item) => (
              <a
                key={item.label}
                href={item.external}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white border border-slate-200/70 p-5 hover:border-blue-400 transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {item.external}
                  </div>
                </div>
                <span className="text-blue-600 text-sm font-semibold">↗</span>
              </a>
            ))}
            <a
              href="https://elife.clinic/en/recruitment"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-white border border-slate-200/70 p-5 hover:border-blue-400 transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Careers / Recruitment
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  https://elife.clinic/en/recruitment
                </div>
              </div>
              <span className="text-blue-600 text-sm font-semibold">↗</span>
            </a>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
