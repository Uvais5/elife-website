"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { careHighlightCards } from "@/data/elifeData";

const baseRotations = [4, -3, 3.5, -4];

export default function PatientStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 768) return;
      const rect = el.getBoundingClientRect();
      const totalScroll = el.offsetHeight - window.innerHeight;
      if (totalScroll > 0) {
        const p = Math.min(Math.max(-rect.top / totalScroll, 0), 1);
        setProgress(p);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="patient-stories"
      className="relative md:h-[300vh] py-16 md:py-0"
    >
      <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-center items-center overflow-hidden px-4">
        {/* Centered Editorial Headline */}
        <div className="text-center z-10 pointer-events-none select-none max-w-2xl mx-auto mb-10 md:mb-0">
          <h2 className="text-5xl sm:text-6xl md:text-[70px] font-normal tracking-[-0.035em] leading-[1.06] text-slate-900">
            Telemedicine built
            <br />
            <span className="text-blue-600">around your schedule</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-4">
            Doctor-led medical care &amp; separate official shop
          </p>
        </div>

        {/* Desktop Scroll-Animated Floating Tilted Cards Layer */}
        <div className="hidden md:block absolute inset-0 pointer-events-none z-20">
          {careHighlightCards.map((card, i) => {
            const cardOffset = i * 0.24;
            const localProgress = progress * 1.65 - cardOffset;
            const xVw = 95 - localProgress * 185;
            const yFloat = Math.sin(localProgress * Math.PI + i) * 28;
            const rot = baseRotations[i] + (localProgress - 0.5) * 6;

            return (
              <div
                key={card.title}
                className="pointer-events-auto absolute top-1/2 w-[340px] bg-white rounded-3xl p-7 shadow-2xl border border-slate-100"
                style={{
                  transform: `translate(${xVw}vw, calc(-50% + ${yFloat}px)) rotate(${rot}deg)`,
                }}
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1.5">
                  {card.subtitle}
                </div>
                <div className="text-lg font-semibold text-slate-900 mb-2">
                  {card.title}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {card.body}
                </p>
                <div className="relative h-32 rounded-2xl overflow-hidden bg-slate-100">
                  <Image
                    src={card.img}
                    alt={card.alt}
                    fill
                    sizes="310px"
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Horizontal Swipe Cards Fallback */}
        <div className="md:hidden flex gap-4 overflow-x-auto no-scrollbar w-full px-2 pb-4 snap-x snap-mandatory z-20">
          {careHighlightCards.map((card, idx) => (
            <div
              key={card.title}
              className={`snap-center shrink-0 w-[280px] bg-white rounded-3xl p-5 shadow-xl border border-slate-100 ${
                idx % 2 === 0 ? "-rotate-1" : "rotate-1"
              }`}
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 mb-1">
                {card.subtitle}
              </div>
              <div className="text-sm font-semibold text-slate-900 mb-2">
                {card.title}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                {card.body}
              </p>
              <div className="relative w-full h-28 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src={card.img}
                  alt={card.alt}
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
