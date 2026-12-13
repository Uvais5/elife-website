"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { featuredPrograms, ProgramDetail } from "@/data/elifeData";

interface FeaturedProgramsStackProps {
  onOpenProgram: (program: ProgramDetail) => void;
}

const topOffsets = [
  "top-20 sm:top-24",
  "top-22 sm:top-25",
  "top-24 sm:top-26",
  "top-26 sm:top-28",
  "top-28 sm:top-30",
];

export default function FeaturedProgramsStack({
  onOpenProgram,
}: FeaturedProgramsStackProps) {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;

    const updateStackDepth = () => {
      if (window.innerWidth < 768) {
        cardRefs.current.forEach((card) => {
          if (!card) return;
          card.style.transform = "";
          card.style.filter = "";
        });
        return;
      }

      const cards = cardRefs.current;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const nextCard = cards[i + 1];
        if (!card) continue;

        if (!nextCard) {
          card.style.transform = "scale(1)";
          card.style.filter = "brightness(1)";
          continue;
        }

        const rect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const overlapSpan = Math.max(rect.height * 0.85, 1);
        const distance = nextRect.top - rect.top;
        const p = Math.min(
          Math.max(1 - distance / overlapSpan, 0),
          1
        );

        const scale = 1 - p * 0.065;
        const brightness = 1 - p * 0.24;
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStackDepth);
    };

    updateStackDepth();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="featured-care" className="w-full px-2 sm:px-3.5 md:px-5 py-10 space-y-8">
      <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-6 pt-6 pb-2 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-blue-600">
              All 13 Online Medical &amp; Care Services
            </span>
            <h2 className="text-4xl sm:text-6xl font-normal tracking-[-0.03em] text-slate-900 mt-2">
              Tailored clinical protocols
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
            Scroll through all 13 eLife services—connecting you with
            Japanese-licensed doctors at affiliated clinics and our Official
            Online Shop.
          </p>
        </div>

        {/* Clean 13-Service Index Jump Strip */}
        <div className="flex flex-wrap gap-2">
          {featuredPrograms.map((prog, idx) => (
            <a
              key={prog.key}
              href={`#care-${prog.key}`}
              className="px-4 py-2 rounded-full bg-[#F4F4F5] hover:bg-blue-600 hover:text-white text-xs sm:text-[13px] font-medium text-slate-700 transition-colors"
            >
              {String(idx + 1).padStart(2, "0")} {prog.title}
            </a>
          ))}
        </div>
      </div>

      <div className="w-full space-y-6 sm:space-y-8">
        {featuredPrograms.map((program, idx) => (
          <article
            id={`care-${program.key}`}
            key={program.key}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className={`stack-card sticky ${
              topOffsets[Math.min(idx, topOffsets.length - 1)]
            } rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[78vh] sm:min-h-[88vh] flex flex-col justify-between p-6 sm:p-14 lg:p-16 text-white shadow-card origin-top ${
              program.bgClass
            }`}
          >
            {program.video ? (
              <video
                src={program.video}
                poster={program.img}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.62]"
              />
            ) : (
              <Image
                src={program.img}
                alt={program.title}
                fill
                sizes="(max-width: 1400px) 100vw, 1380px"
                className="object-cover object-center brightness-[0.62]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />

            <div className="relative z-10 flex justify-between items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs sm:text-sm font-medium border border-white/15">
                {program.badge}
              </span>
              <span className="text-xs sm:text-sm text-white/80 hidden sm:inline">
                {program.rightBadge}
              </span>
            </div>

            <div className="relative z-10 my-auto flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenProgram(program)}
                className="bg-blue-600 hover:bg-blue-500 text-white text-sm sm:text-base font-medium px-6 py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 cursor-pointer"
              >
                <span>{program.ctaLabel}</span>
                <span>→</span>
              </button>
              <Link
                href={program.href}
                className="bg-white/15 hover:bg-white hover:text-slate-950 backdrop-blur-md text-white text-sm sm:text-base font-medium px-6 py-3 rounded-full border border-white/25 transition-all duration-300"
              >
                View Treatments &amp; Pricing →
              </Link>
            </div>

            <div className="relative z-10 max-w-3xl">
              <h3 className="text-4xl sm:text-6xl font-normal tracking-[-0.03em] mb-4">
                {program.title}
              </h3>
              <p className="text-sm sm:text-lg text-white/90 leading-relaxed font-light">
                {program.cardDesc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
