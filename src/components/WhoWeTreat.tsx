"use client";

import { useState } from "react";
import Link from "next/link";
import { pillarData } from "@/data/elifeData";

interface WhoWeTreatProps {
  onSelectSpecialty: (index: number) => void;
}

function PillarCardVisual({ index }: { index: number }) {
  return (
    <div className="relative flex items-center justify-center w-24 h-24 mb-7">
      {/* Ambient blue aura + signal waves matching reference card */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full text-blue-500/55"
        fill="none"
      >
        <path
          d="M18 42C24 28 36 20 50 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M102 42C96 28 84 20 70 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M14 76C22 92 36 102 52 104"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M84 48L94 42L100 54L110 46"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Frosted 3D square tile */}
      <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-white via-slate-100 to-blue-100 shadow-[0_14px_30px_-6px_rgba(59,130,246,0.55)] border border-white/80 flex items-center justify-center">
        {index === 0 && (
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
            <path d="M5 20a7 7 0 0 1 14 0" />
            <path d="M12 14v3" />
          </svg>
        )}
        {index === 1 && (
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="8" y="6" width="8" height="14" rx="2" />
            <path d="M10 6V3h4v3" />
            <path d="M12 11v4" />
            <path d="M10 13h4" />
          </svg>
        )}
        {index >= 2 && (
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="6" y="6" width="12" height="12" rx="6" />
            <path d="M9 9l6 6" />
            <circle cx="15" cy="9" r="1.5" fill="currentColor" />
          </svg>
        )}
      </div>
    </div>
  );
}

export default function WhoWeTreat({ onSelectSpecialty }: WhoWeTreatProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activePillar = pillarData[activeIndex] || pillarData[0];

  const handleSelect = (wheelIndex: number) => {
    onSelectSpecialty(wheelIndex);
    document
      .getElementById("treatments-wheel")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="who-we-treat-section"
      className="py-24 sm:py-36 px-4 sm:px-8 max-w-[1560px] mx-auto relative"
    >
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left 7 Columns: Oversized Numbered Pillars */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-7">
            <span className="text-sm sm:text-base font-medium text-slate-500 tracking-tight">
              Who We Treat
            </span>
          </div>

          <div className="space-y-2 sm:space-y-3 select-none">
            {pillarData.map((pillar, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={pillar.num}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(pillar.wheelIndex)}
                  className="group relative flex items-baseline gap-4 sm:gap-7 py-2 cursor-pointer transition-transform duration-300 hover:translate-x-2"
                >
                  <span
                    className={`text-sm sm:text-base font-mono transition-colors ${
                      isActive ? "text-blue-600 font-semibold" : "text-slate-400"
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <div className="relative inline-flex items-center">
                    {idx === 0 ? (
                      <h2
                        className={`text-5xl sm:text-7xl xl:text-[84px] font-normal tracking-[-0.038em] leading-[1.03] transition-colors ${
                          isActive ? "text-blue-600" : "text-slate-900"
                        }`}
                      >
                        {pillar.title}
                      </h2>
                    ) : (
                      <div
                        className={`text-5xl sm:text-7xl xl:text-[84px] font-normal tracking-[-0.038em] leading-[1.03] transition-colors ${
                          isActive ? "text-blue-600" : "text-slate-900"
                        }`}
                      >
                        {pillar.title}
                      </div>
                    )}
                    <span
                      className={`transition-all duration-200 ml-3 sm:ml-5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-blue-600 text-white text-xs sm:text-sm font-semibold shadow-lg whitespace-nowrap ${
                        isActive ? "opacity-100 scale-100" : "opacity-0 scale-90"
                      }`}
                    >
                      Open ↗
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Columns: Larger Tilted Dark Glowing Card matching Reference */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end min-h-[430px] items-center">
          <div
            key={activePillar.num}
            className="pillar-preview-card visible w-full max-w-[430px] min-h-[430px] rounded-[30px] bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.34),_rgba(11,16,28,0.98)_56%,#06080C_100%)] text-white p-8 sm:p-10 shadow-2xl border border-white/15 flex flex-col justify-between"
          >
            <div>
              <PillarCardVisual index={activeIndex} />
              <div className="text-2xl sm:text-[28px] font-normal tracking-tight text-white mb-4">
                {activePillar.heading}
              </div>
              <p className="text-sm sm:text-[15.5px] text-white/80 leading-[1.65] font-light">
                {activePillar.desc}
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm font-semibold text-white/90">
                {activePillar.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <Link
                href={activePillar.href}
                className="text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                Explore →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
