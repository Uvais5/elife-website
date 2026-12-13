"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { elifePartnerFirms, elifeSpecialties } from "@/data/elifeData";

export type WheelMode = "partners" | "services";

interface TreatmentWheelProps {
  activeIdx: number;
  mode?: WheelMode;
  onChangeMode?: (mode: WheelMode) => void;
  onSelectSpecialty: (index: number) => void;
  onOpenBooking?: (serviceName: string) => void;
}

const ROW_HEIGHT = 86;
const VISIBLE_ROWS = 6;

export default function TreatmentWheel({
  activeIdx,
  mode = "partners",
  onChangeMode,
  onSelectSpecialty,
  onOpenBooking,
}: TreatmentWheelProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [partnerIdx, setPartnerIdx] = useState(0);

  const isPartners = mode === "partners";
  const currentListLength = isPartners
    ? elifePartnerFirms.length
    : elifeSpecialties.length;
  const currentActiveIdx = isPartners ? partnerIdx : activeIdx;

  useEffect(() => {
    const handleScroll = () => {
      const track = trackRef.current;
      if (!track || window.innerWidth < 768) return;
      const rect = track.getBoundingClientRect();
      const scrollableDistance = track.offsetHeight - window.innerHeight;
      if (
        scrollableDistance > 0 &&
        rect.top <= 0 &&
        Math.abs(rect.top) <= scrollableDistance
      ) {
        const progress = Math.min(
          Math.max(Math.abs(rect.top) / scrollableDistance, 0),
          0.999
        );
        const targetIdx = Math.floor(progress * currentListLength);
        if (isPartners) {
          setPartnerIdx((prev) => (prev !== targetIdx ? targetIdx : prev));
        } else if (targetIdx !== activeIdx) {
          onSelectSpecialty(targetIdx);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIdx, currentListLength, isPartners, onSelectSpecialty]);

  const maxOffset = Math.max(0, currentListLength - VISIBLE_ROWS);
  const windowStart = Math.max(0, Math.min(currentActiveIdx - 1, maxOffset));
  const translateY = -(windowStart * ROW_HEIGHT);

  const activePartner = elifePartnerFirms[partnerIdx] || elifePartnerFirms[0];
  const activeSpec = elifeSpecialties[activeIdx] || elifeSpecialties[0];

  return (
    <section id="treatments-wheel" className="w-full px-2 sm:px-3.5 md:px-5 pb-12">
      <div ref={trackRef} className="relative md:h-[420vh] w-full">
        <div className="md:sticky md:top-3 w-full min-h-[86vh] md:h-[94vh] rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#1D2128] text-white shadow-2xl flex items-center">
          {/* Full-Bleed Crossfading Still Images */}
          <div className="absolute inset-0 z-0">
            {(isPartners ? elifePartnerFirms : elifeSpecialties).map(
              (item, idx) => (
                <Image
                  key={item.id}
                  src={item.img}
                  alt={isPartners ? ("wheelName" in item ? item.wheelName : "") : ("name" in item ? item.name : "")}
                  fill
                  sizes="100vw"
                  priority={idx === 0}
                  className={`object-cover object-center transition-all duration-700 ease-out brightness-[0.52] ${
                    idx === currentActiveIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.03]"
                  }`}
                />
              )
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#171A21]/90 via-[#171A21]/55 to-[#171A21]/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
          </div>

          {/* 2-Column Reference Wheel Layout */}
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 lg:px-16 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Kinetic Vertical Firm / Specialty Wheel */}
            <div className="lg:col-span-5">
              <div
                className="wheel-mask overflow-hidden relative"
                style={{ height: `${ROW_HEIGHT * VISIBLE_ROWS}px` }}
              >
                <div
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateY(${translateY}px)` }}
                >
                  {(isPartners ? elifePartnerFirms : elifeSpecialties).map(
                    (item, i) => {
                      const dist = Math.abs(i - currentActiveIdx);
                      const isActive = i === currentActiveIdx;
                      const opacityClass = isActive
                        ? "text-white opacity-100 translate-x-1"
                        : dist === 1
                          ? "text-white opacity-45 hover:opacity-75"
                          : dist === 2
                            ? "text-white opacity-25 hover:opacity-55"
                            : "text-white opacity-15 hover:opacity-45";

                      const label =
                        "wheelName" in item ? item.wheelName : item.wheelTitle;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            isPartners ? setPartnerIdx(i) : onSelectSpecialty(i)
                          }
                          style={{ height: `${ROW_HEIGHT}px` }}
                          className={`treatment-list-item flex items-center w-full text-left cursor-pointer text-[28px] sm:text-[38px] lg:text-[44px] xl:text-[54px] font-normal tracking-[-0.03em] leading-[1.08] whitespace-nowrap ${opacityClass}`}
                        >
                          {label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Reference "Trusted by..." Header + Bold Wordmark + Description */}
            <div className="lg:col-span-7 lg:pl-14 flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-12 sm:mb-16">
                <p className="text-[17px] sm:text-[21px] font-normal text-white/95 tracking-tight">
                  Connecting patients with partnered clinics &amp; trusted medical
                  brands
                </p>

                {onChangeMode && (
                  <div className="inline-flex p-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs">
                    <button
                      type="button"
                      onClick={() => onChangeMode("partners")}
                      className={`px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                        isPartners
                          ? "bg-white text-slate-950"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      Clinics &amp; Brands
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeMode("services")}
                      className={`px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                        !isPartners
                          ? "bg-white text-slate-950"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      11 Services
                    </button>
                  </div>
                )}
              </div>

              {isPartners ? (
                <div key={activePartner.id} className="animate-wheel-text">
                  <div className="flex flex-wrap items-baseline gap-5 sm:gap-7 mb-5">
                    <span className="text-2xl sm:text-[32px] font-semibold tracking-wider uppercase text-white">
                      {activePartner.wordmark}
                    </span>
                    <span className="text-sm sm:text-[15px] text-white/80 font-normal tracking-wide">
                      {activePartner.category}
                    </span>
                  </div>

                  <p className="text-[15px] sm:text-[17px] text-white/85 leading-[1.7] max-w-[540px] font-light">
                    {activePartner.desc}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4 text-sm font-medium">
                    {onOpenBooking && activePartner.bookingService && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenBooking(activePartner.bookingService!)
                        }
                        className="px-5 py-2.5 rounded-full bg-white text-slate-950 hover:bg-blue-500 hover:text-white transition-colors font-semibold cursor-pointer"
                      >
                        Book Consultation →
                      </button>
                    )}
                    <Link
                      href={activePartner.href}
                      className="text-white/95 hover:text-white inline-flex items-center gap-1.5 underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors"
                    >
                      <span>Explore {activePartner.wheelName}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div key={activeSpec.id} className="animate-wheel-text">
                  <div className="flex flex-wrap items-baseline gap-5 sm:gap-7 mb-4">
                    <span className="text-2xl sm:text-[32px] font-normal tracking-tight text-white">
                      {activeSpec.subtitle}
                    </span>
                    <span className="text-sm sm:text-[15px] text-white/80 font-normal tracking-wide">
                      {activeSpec.tag}
                    </span>
                  </div>

                  <p className="text-[15px] sm:text-[17px] text-white/85 leading-[1.7] max-w-[520px] font-light">
                    {activeSpec.desc}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4 text-sm font-medium">
                    {onOpenBooking && (
                      <button
                        type="button"
                        onClick={() => onOpenBooking(activeSpec.name)}
                        className="px-5 py-2.5 rounded-full bg-white text-slate-950 hover:bg-blue-500 hover:text-white transition-colors font-semibold cursor-pointer"
                      >
                        Start Consultation →
                      </button>
                    )}
                    <Link
                      href={`/treatments/${activeSpec.slug}`}
                      className="text-white/95 hover:text-white inline-flex items-center gap-1.5 underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors"
                    >
                      <span>Explore {activeSpec.name} Solution</span>
                      <span>→</span>
                    </Link>
                    <span className="text-white/65">{activeSpec.priceNote}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
