"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { heroSlides } from "@/data/elifeData";

interface HeroExpandProps {
  onOpenBooking: (serviceName: string) => void;
}

export default function HeroExpand({ onOpenBooking }: HeroExpandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateMetrics = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      const el = sectionRef.current;
      if (!el || window.innerWidth < 768) {
        setScrollProgress(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
        setScrollProgress(p);
      }
    };

    updateMetrics();
    window.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  const ease = 1 - Math.pow(1 - scrollProgress, 2.2);
  const startW = Math.min(
    430,
    Math.round(viewport.width * 0.3),
    Math.round(viewport.height * 0.48)
  );
  const startH = Math.round(startW * 0.62);
  const curW = startW + (viewport.width - startW) * ease;
  const curH = startH + (viewport.height - startH) * ease;
  const curRadius = 24 * (1 - ease);
  const curTranslateY = Math.round(viewport.height * 0.085) * (1 - ease);
  const veilAlpha = 0.15 + ease * 0.55;
  const isDarkBg = scrollProgress > 0.48;

  const activeSlide = heroSlides[slideIndex];

  return (
    <section ref={sectionRef} id="top" className="relative md:h-[260vh]">
      <div className="md:sticky md:top-0 md:h-screen hero-wave-bg pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-8 border-b border-blue-100/70 overflow-hidden flex flex-col justify-between">
        {/* Initial Centered Blue Plus Splash (Matches Video 00:02 - 00:03) */}
        <div
          aria-hidden="true"
          className="animate-hero-plus pointer-events-none absolute top-1/2 left-1/2 z-30 text-blue-600 text-xl font-bold leading-none select-none"
        >
          +
        </div>

        {/* Expanding Full-Screen Media Card Layer */}
        <div className="animate-hero-card hidden md:flex items-center justify-center pointer-events-none absolute inset-0 z-10">
          <div
            onClick={() => onOpenBooking(activeSlide.bookingService)}
            className="pointer-events-auto relative overflow-hidden shadow-2xl bg-[#18181B] group cursor-pointer"
            style={{
              width: `${curW}px`,
              height: `${curH}px`,
              borderRadius: `${curRadius}px`,
              transform: `translateY(${curTranslateY}px)`,
            }}
          >
            {activeSlide.video ? (
              <video
                key={activeSlide.video}
                src={activeSlide.video}
                poster={activeSlide.img}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 brightness-[0.92]"
              />
            ) : (
              <Image
                src={activeSlide.img}
                alt={activeSlide.badge}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center transition-opacity duration-300 brightness-[0.92]"
              />
            )}
            <div
              className="absolute inset-0 transition-opacity duration-150"
              style={{ backgroundColor: `rgba(10, 12, 18, ${veilAlpha * 0.85})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />

            {/* Subtle Hover-Only Pill & Dots (Keeps Clean Roveia Video Look) */}
            <div
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ opacity: scrollProgress > 0.15 ? 0 : undefined }}
            >
              <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-slate-900 shadow-sm flex items-center gap-1.5 z-10">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                <span>{activeSlide.badge}</span>
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                <span className="text-xs font-medium text-white/95 drop-shadow">
                  {activeSlide.caption}
                </span>
                <div
                  className="flex items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.badge}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={
                        idx === slideIndex
                          ? "w-4 h-2 rounded-full bg-white transition-all cursor-pointer"
                          : "w-2 h-2 rounded-full bg-white/45 hover:bg-white/80 transition-all cursor-pointer"
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Foreground Content Layer */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between pointer-events-none">
          {/* Centered Editorial Headline */}
          <div className="text-center max-w-5xl mx-auto animate-hero-1 pt-2 sm:pt-3">
            <h1
              className={`text-4xl sm:text-5xl md:text-[60px] lg:text-[66px] font-normal tracking-[-0.035em] leading-[1.08] transition-colors duration-200 ${
                isDarkBg ? "text-white" : "text-slate-900"
              }`}
            >
              Anytime. Anywhere.
              <br />
              <span className="text-blue-600">Free consultations.</span>
            </h1>
          </div>

          {/* Mobile Static Media Card */}
          <div className="md:hidden my-6 flex justify-center pointer-events-auto">
            <div
              onClick={() => onOpenBooking(activeSlide.bookingService)}
              className="relative w-full max-w-[440px] aspect-[16/10] rounded-[24px] overflow-hidden shadow-2xl bg-[#18181B] cursor-pointer"
            >
              {activeSlide.video ? (
                <video
                  key={activeSlide.video}
                  src={activeSlide.video}
                  poster={activeSlide.img}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.85]"
                />
              ) : (
                <Image
                  src={activeSlide.img}
                  alt={activeSlide.badge}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover brightness-[0.85]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-slate-900 z-10">
                {activeSlide.badge}
              </div>
              <div className="absolute bottom-3 left-3 text-xs font-medium text-white z-10">
                {activeSlide.caption}
              </div>
            </div>
          </div>

          {/* 3-Column Middle Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-auto animate-hero-2">
            {/* Left Column: Clinical Metric */}
            <div className="md:col-span-3 flex flex-col items-center md:items-start md:pl-8 text-center md:text-left pointer-events-auto">
              <svg
                className="w-8 h-6 text-blue-500 mb-3"
                viewBox="0 0 36 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="2 6 12 14 19 10 32 19" />
                <polyline points="26 19 32 19 32 13" />
              </svg>
              <div
                className={`text-5xl sm:text-6xl font-normal tracking-tight transition-colors duration-200 ${
                  isDarkBg ? "text-white" : "text-slate-900"
                }`}
              >
                ¥0
              </div>
              <div
                className={`text-sm sm:text-base font-medium mt-1 transition-colors duration-200 ${
                  isDarkBg ? "text-white/95" : "text-slate-800"
                }`}
              >
                Consultation Fee Included
              </div>
              <div
                className={`text-xs sm:text-sm mt-3 transition-colors duration-200 ${
                  isDarkBg ? "text-white/80" : "text-slate-500"
                }`}
              >
                24/7 Bilingual Doctor Booking
              </div>
            </div>

            <div className="hidden md:block md:col-span-6" />

            {/* Right Column */}
            <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left pointer-events-auto">
              <span
                className="hidden md:inline-block text-blue-600 font-bold text-base mb-2 -ml-4 transition-transform duration-150"
                style={{ transform: `rotate(${Math.round(scrollProgress * 90)}deg)` }}
              >
                +
              </span>
              <p
                className={`text-sm sm:text-[15.5px] leading-relaxed max-w-[270px] transition-colors duration-200 ${
                  isDarkBg ? "text-white/90" : "text-slate-600"
                }`}
              >
                Japanese-licensed doctors.
                <br />
                Smartphone or PC visits.
                <br />
                Delivered only if prescribed.
              </p>

              <button
                type="button"
                onClick={() => onOpenBooking("Weight Loss")}
                className="mt-5 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-[13px] font-medium px-6 py-3 rounded-full shadow-lg shadow-blue-600/25 hover:scale-105 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Free Consult</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Bottom Partner & Payment Strip */}
          <div
            className={`pt-3 flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs transition-colors duration-200 pointer-events-auto animate-hero-3 whitespace-nowrap ${
              isDarkBg ? "text-white/90" : "text-slate-600"
            }`}
          >
            <span className="opacity-80 font-medium">
              Supported Payments, Delivery &amp; Shop Brands:
            </span>

            <span className="inline-flex items-center gap-1.5 font-semibold">
              Yamato Transport
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              Visa · Mastercard · JCB · Amex · Diners
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              Paidy
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              GMO &amp; Stripe
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              ZO Skin Health
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              Obagi Medical
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              Christina · Lekarka · plus RESTORE · Heliocare
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
