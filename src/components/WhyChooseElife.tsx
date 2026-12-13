"use client";

import { useEffect, useRef, useState } from "react";

export default function WhyChooseElife() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [translateX, setTranslateX] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateHorizontalScroll = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track || window.innerWidth < 768) {
        setTranslateX(0);
        setProgress(0);
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setProgress(p);
      setTranslateX(-(p * maxShift));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateHorizontalScroll);
    };

    updateHorizontalScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollMobileTrack = (dir: number) => {
    mobileTrackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const highlightLast = progress > 0.72;

  const cards = (
    <>
      {/* Feature Card 1 */}
      <div className="snap-start shrink-0 w-[300px] sm:w-[370px] bg-[#F4F4F5] rounded-[26px] p-7 flex flex-col justify-between min-h-[430px] hover:bg-[#EFEFF1] transition-colors group">
        <div className="h-44 flex items-center justify-center">
          <svg
            className="w-36 h-36 text-slate-400 group-hover:scale-105 transition-transform duration-500"
            viewBox="0 0 160 160"
            fill="none"
          >
            <rect
              x="28"
              y="42"
              width="104"
              height="76"
              rx="14"
              fill="#E4E4E7"
              stroke="#A1A1AA"
              strokeWidth="2"
            />
            <rect
              x="38"
              y="54"
              width="84"
              height="52"
              rx="8"
              fill="#F4F4F5"
            />
            <circle
              cx="80"
              cy="80"
              r="18"
              fill="#D4D4D8"
              stroke="#71717A"
              strokeWidth="2"
            />
            <text
              x="80"
              y="86"
              textAnchor="middle"
              fill="#52525B"
              fontSize="18"
              fontWeight="700"
            >
              ¥0
            </text>
            <path
              d="M52 34L80 20L108 34"
              stroke="#A1A1AA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mb-3">
            Free Consultations
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              ¥0 Doctor Fee
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              No Hidden Costs
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Free Counseling
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Consultation fees are always included. You only pay for the
            prescription medication you approve.
          </p>
        </div>
      </div>

      {/* Feature Card 2 */}
      <div className="snap-start shrink-0 w-[300px] sm:w-[370px] bg-[#F4F4F5] rounded-[26px] p-7 flex flex-col justify-between min-h-[430px] hover:bg-[#EFEFF1] transition-colors group">
        <div className="h-44 flex items-center justify-center">
          <svg
            className="w-36 h-36 text-slate-400 group-hover:scale-105 transition-transform duration-500"
            viewBox="0 0 160 160"
            fill="none"
          >
            <path
              d="M80 26L126 50V106L80 130L34 106V50L80 26Z"
              fill="#E4E4E7"
              stroke="#A1A1AA"
              strokeWidth="2"
            />
            <path
              d="M80 26L126 50L80 74L34 50L80 26Z"
              fill="#F4F4F5"
              stroke="#A1A1AA"
              strokeWidth="2"
            />
            <path d="M80 74V130" stroke="#A1A1AA" strokeWidth="2" />
            <path
              d="M57 38L103 62"
              stroke="#71717A"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mb-3">
            Same-Day Shipping
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Neko Post
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Kuroneko Yu-Packet
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Cool Delivery
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Yamato Transport (Neko Post, Yu-Packet, Takkyubin Compact, Takkyubin
            &amp; cool delivery); same-day dispatch may apply by stated cut-offs.
          </p>
        </div>
      </div>

      {/* Feature Card 3 */}
      <div className="snap-start shrink-0 w-[300px] sm:w-[370px] bg-[#F4F4F5] rounded-[26px] p-7 flex flex-col justify-between min-h-[430px] hover:bg-[#EFEFF1] transition-colors group">
        <div className="h-44 flex items-center justify-center">
          <svg
            className="w-36 h-36 text-slate-400 group-hover:scale-105 transition-transform duration-500"
            viewBox="0 0 160 160"
            fill="none"
          >
            <circle
              cx="80"
              cy="80"
              r="46"
              fill="#E4E4E7"
              stroke="#A1A1AA"
              strokeWidth="2"
            />
            <circle
              cx="80"
              cy="80"
              r="34"
              fill="#F4F4F5"
              stroke="#D4D4D8"
              strokeWidth="2"
            />
            <path
              d="M80 54V80L98 92"
              stroke="#52525B"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="80" cy="80" r="4" fill="#52525B" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mb-3">
            Open 24/7, 365 Days
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Zero Waiting Room
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Early &amp; Late Hours
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Weekends
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Skip clinic queues and book a video or phone consultation whenever
            it fits your schedule.
          </p>
        </div>
      </div>

      {/* Feature Card 4 */}
      <div className="snap-start shrink-0 w-[300px] sm:w-[370px] bg-[#F4F4F5] rounded-[26px] p-7 flex flex-col justify-between min-h-[430px] hover:bg-[#EFEFF1] transition-colors group">
        <div className="h-44 flex items-center justify-center">
          <svg
            className="w-36 h-36 text-slate-400 group-hover:scale-105 transition-transform duration-500"
            viewBox="0 0 160 160"
            fill="none"
          >
            <rect
              x="30"
              y="40"
              width="66"
              height="48"
              rx="12"
              fill="#E4E4E7"
              stroke="#A1A1AA"
              strokeWidth="2"
            />
            <rect
              x="64"
              y="72"
              width="66"
              height="48"
              rx="12"
              fill="#F4F4F5"
              stroke="#71717A"
              strokeWidth="2"
            />
            <text
              x="63"
              y="69"
              textAnchor="middle"
              fill="#71717A"
              fontSize="14"
              fontWeight="700"
            >
              日本語
            </text>
            <text
              x="97"
              y="101"
              textAnchor="middle"
              fill="#3F3F46"
              fontSize="15"
              fontWeight="700"
            >
              EN
            </text>
          </svg>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mb-3">
            English-Speaking Doctors
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Bilingual Doctors
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Japanese-Licensed
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Affiliated Clinics
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Consult English-speaking / bilingual Japanese-licensed doctors at
            affiliated clinics; support operates 9:30 a.m.–6:30 p.m.
          </p>
        </div>
      </div>

      {/* Feature Card 5 (Highlights into Soft Sky Blue at Scroll End like Recording 00:19) */}
      <div
        className={`snap-start shrink-0 w-[300px] sm:w-[370px] rounded-[26px] p-7 flex flex-col justify-between min-h-[430px] transition-colors duration-500 group ${
          highlightLast
            ? "bg-[#CFE2FA]"
            : "bg-[#F4F4F5] hover:bg-[#CFE2FA]/85"
        }`}
      >
        <div className="h-44 flex items-center justify-center">
          <svg
            className="w-36 h-36 text-slate-400 group-hover:scale-105 transition-transform duration-500"
            viewBox="0 0 160 160"
            fill="none"
          >
            <rect
              x="52"
              y="24"
              width="56"
              height="112"
              rx="12"
              fill={highlightLast ? "#DBEAFE" : "#E4E4E7"}
              stroke={highlightLast ? "#3B82F6" : "#A1A1AA"}
              strokeWidth="2"
            />
            <rect x="58" y="36" width="44" height="84" rx="6" fill="#FFFFFF" />
            <path
              d="M70 78L77 85L92 70"
              stroke={highlightLast ? "#2563EB" : "#52525B"}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-slate-900 mb-3">
            Loyalty Points &amp; Flexible Pay
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Loyalty Cash-Back
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              Paidy · Visa · JCB
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white text-[11px] font-medium text-slate-600 shadow-2xs">
              GMO &amp; Stripe
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Affordable pricing, loyalty cash-back programme, Visa/Mastercard/
            JCB/Amex/Diners/Paidy, and 48-hr subscription cancellation.
          </p>
        </div>
      </div>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="why-elife"
      className="relative md:h-[220vh] py-16 md:py-0"
    >
      {/* Desktop Sticky Horizontal Scroll-Scrubbed Track */}
      <div className="hidden md:flex md:sticky md:top-0 md:h-screen flex-col justify-center overflow-hidden px-8">
        <div className="max-w-[1380px] w-full mx-auto">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-4xl sm:text-6xl font-normal tracking-[-0.03em] text-slate-900">
                Why Choose elife
              </h2>
              <p className="text-base sm:text-lg text-slate-500 mt-2">
                Care that fits into your life—simple, transparent, and
                physician-led.
              </p>
            </div>
          </div>

          <div ref={viewportRef} className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-6 will-change-transform"
              style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
            >
              {cards}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Fallback */}
      <div className="md:hidden px-4 max-w-[1380px] mx-auto">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-normal tracking-[-0.03em] text-slate-900">
              Why Choose elife
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Care that fits into your life—simple, transparent, and
              physician-led.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollMobileTrack(-1)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollMobileTrack(1)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-700"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={mobileTrackRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {cards}
        </div>
      </div>
    </section>
  );
}
