"use client";

import Link from "next/link";
import { companyInfo } from "@/data/elifeData";

interface FooterWaveProps {
  onSelectSpecialty?: (index: number) => void;
  onOpenBooking?: (serviceName: string) => void;
}

export default function FooterWave({}: FooterWaveProps) {
  return (
    <footer className="footer-wave-bg pt-24 sm:pt-36 pb-14 px-4 sm:px-8 border-t border-slate-100">
      {/* Seamless Rolling Blurred SVG Blue Wave Layers (Matches Reference Footer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[560px] sm:h-[640px] z-0 overflow-hidden"
      >
        {/* Base soft blue horizon glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-[260px]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(147, 197, 253, 0.45) 45%, rgba(96, 165, 250, 0.72) 100%)",
          }}
        />

        {/* Back Wave Peak Layer (Tall Left & Right Peaks, Soft Sky Blur) */}
        <svg
          viewBox="0 0 2400 520"
          preserveAspectRatio="none"
          className="footer-wave-svg-back absolute bottom-0 left-0 h-[520px] blur-[44px] opacity-85"
        >
          <defs>
            <linearGradient id="waveGradBack" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waveGradBack)"
            d="M0,260 C180,90 320,90 480,250 C640,400 780,360 940,140 C1080,-20 1160,120 1200,260 C1380,90 1520,90 1680,250 C1840,400 1980,360 2140,140 C2280,-20 2360,120 2400,260 L2400,520 L0,520 Z"
          />
        </svg>

        {/* Front Wave Peak Layer (Deeper Cobalt Silk Drift) */}
        <svg
          viewBox="0 0 2400 460"
          preserveAspectRatio="none"
          className="footer-wave-svg-front absolute bottom-0 left-0 h-[440px] blur-[32px] opacity-80"
        >
          <defs>
            <linearGradient id="waveGradFront" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.78" />
              <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waveGradFront)"
            d="M0,220 C160,340 340,340 520,160 C680,10 820,40 980,220 C1100,340 1160,260 1200,220 C1360,340 1540,340 1720,160 C1880,10 2020,40 2180,220 C2300,340 2360,260 2400,220 L2400,460 L0,460 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto">
        {/* Centered Closing Hero Statement */}
        <div className="text-center max-w-3xl mx-auto pb-28 sm:pb-36">
          <h2 className="text-5xl sm:text-6xl md:text-[74px] font-normal tracking-[-0.035em] leading-[1.04] text-slate-900">
            Where modern healthcare
            <br />
            fits your life
          </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-5">
            24/7 online consultations with Japanese-licensed doctors and
            bilingual support ({companyInfo.supportHours}).
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/get-started"
              className="bg-[#1D7AFC] hover:bg-blue-700 text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-lg shadow-blue-600/25 hover:scale-105 transition-all duration-300 inline-flex items-center gap-2.5"
            >
              <span>Get Started</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Bottom Clean Footer Columns Matching Reference Screenshot */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-12 gap-10 text-sm text-slate-800">
          {/* Left Brand & Socials */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-1 group">
                <span className="text-blue-600 text-xs font-bold leading-none -mt-3">
                  +
                </span>
                <span className="text-xl font-medium tracking-tight text-slate-950">
                  elife Clinic
                </span>
              </Link>
              <p className="text-[11.5px] text-slate-800/85 max-w-sm mt-2 leading-relaxed">
                Online medical clinic &amp; official skincare shop across Japan.
                Prescription medications are dispensed only if prescribed by a
                Japanese-licensed doctor at an affiliated clinic.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4 text-slate-900">
                <a
                  href="https://elife.clinic/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-700 transition-colors font-medium"
                >
                  Medical Portal
                </a>
                <a
                  href="https://shop.elife.clinic/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-700 transition-colors font-medium"
                >
                  Official Shop
                </a>
                <Link
                  href="/guide"
                  className="hover:text-blue-700 transition-colors font-medium"
                >
                  LINE Counseling
                </Link>
                <span className="px-2.5 py-0.5 rounded-full bg-white/60 border border-slate-900/10 text-[11px] font-semibold">
                  EN / 日本語
                </span>
              </div>
            </div>

            <p className="text-[11.5px] text-slate-800/80">
              © 2026 eLife Clinic. All Rights Reserved.
            </p>
          </div>

          {/* Right 3 Columns: Treatments | Site Map | Legal */}
          <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-2.5">
              <h4 className="font-medium text-slate-700 mb-3">Treatments:</h4>
              <ul className="space-y-2 text-slate-950">
                <li>
                  <Link
                    href="/treatments/weight-loss"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Weight Loss
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/medical-skincare"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Medical Skincare &amp; Cosmetics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/mens-hair-loss"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Men&apos;s &amp; Women&apos;s Hair Loss
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/hormone-replacement-therapy"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Menopause Relief (HRT) &amp; Birth Control
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments/ed-treatment"
                    className="hover:text-blue-800 transition-colors"
                  >
                    ED, Anti-Aging, Flu, Hay Fever &amp; Sleep
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-medium text-slate-700 mb-3">Site Map:</h4>
              <ul className="space-y-2 text-slate-950">
                <li>
                  <Link
                    href="/get-started"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Get Started
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sitemap"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Full Site Map
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Products &amp; Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/treatments"
                    className="hover:text-blue-800 transition-colors"
                  >
                    All Treatments
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guide"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Shipping &amp; Billing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-blue-800 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-medium text-slate-700 mb-3">Legal:</h4>
              <ul className="space-y-2 text-slate-950">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal"
                    className="hover:text-blue-800 transition-colors"
                  >
                    Commercial Act
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sitemap.xml"
                    className="hover:text-blue-800 transition-colors"
                  >
                    XML Sitemap
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
