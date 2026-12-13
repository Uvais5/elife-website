"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { megamenuData } from "@/data/elifeData";

interface NavbarMegamenuProps {
  onSelectSpecialty?: (index: number) => void;
  onOpenBooking?: (serviceName: string) => void;
  animateEntrance?: boolean;
}

export default function NavbarMegamenu({
  onSelectSpecialty,
  animateEntrance = false,
}: NavbarMegamenuProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  const currentSection = activeMenu ? megamenuData[activeMenu] : null;

  const toggleMenu = (key: string) => {
    setActiveMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header className="fixed top-4 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        ref={wrapperRef}
        className={`max-w-[1120px] mx-auto pointer-events-auto relative ${
          animateEntrance ? "animate-nav-drop" : ""
        }`}
      >
        <nav className="glass-pill rounded-full px-6 sm:px-8 py-3 sm:py-3.5 shadow-pill border border-black/[0.06] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-1.5 group shrink-0">
            <span className="text-blue-600 text-xs font-bold leading-none -mt-3 transition-transform group-hover:rotate-90">
              +
            </span>
            <span className="font-semibold text-[17px] sm:text-[18px] tracking-tight text-slate-950">
              elife Clinic
            </span>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-8 text-[14.5px] font-medium text-slate-700">
            {(
              [
                { key: "treatments", label: "Treatments" },
                { key: "products", label: "Products" },
                { key: "guide", label: "Care Guide" },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMenu(item.key);
                }}
                className="flex items-center gap-1 hover:text-slate-950 transition-colors py-1 cursor-pointer"
              >
                <span>{item.label}</span>
                <svg
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    activeMenu === item.key ? "rotate-180 text-blue-600" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            ))}

            <Link
              href="/about"
              onClick={() => setActiveMenu(null)}
              className="hover:text-slate-950 transition-colors py-1"
            >
              About Us
            </Link>
            <Link
              href="/sitemap"
              onClick={() => setActiveMenu(null)}
              className="hover:text-slate-950 transition-colors py-1"
            >
              Site Map
            </Link>
          </div>

          {/* Right CTA Pill & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <Link
              href="/get-started"
              onClick={() => setActiveMenu(null)}
              className="bg-[#0B0B0D] hover:bg-blue-600 text-white text-[13.5px] sm:text-[14px] font-medium px-5 sm:px-6 py-2.5 rounded-full transition-all duration-300 flex items-center gap-1.5 shadow-sm"
            >
              <span>Get Started</span>
              <span className="text-xs">→</span>
            </Link>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full hover:bg-slate-100 text-slate-800 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </nav>

        {/* Interactive Preview Megamenu Dropdown */}
        <div
          className={`megamenu-panel ${
            currentSection ? "open" : ""
          } absolute left-0 right-0 mt-2.5 bg-white/95 backdrop-blur-xl rounded-[28px] shadow-card border border-black/[0.06] p-5 sm:p-6`}
        >
          {currentSection && (
            <div>
              <div className="text-xs font-medium text-slate-500 mb-4 flex items-center justify-between">
                <span>{currentSection.title}</span>
                <span className="text-blue-600 font-semibold">
                  Free ¥0 Consultation
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                {currentSection.cards.map((c) => (
                  <Link
                    key={c.name}
                    href={c.href}
                    onClick={() => {
                      if (
                        typeof c.wheelIndex === "number" &&
                        onSelectSpecialty
                      ) {
                        onSelectSpecialty(c.wheelIndex);
                      }
                      setActiveMenu(null);
                    }}
                    className="group block rounded-2xl overflow-hidden bg-slate-50 hover:bg-white border border-slate-200/70 hover:shadow-lg transition-all p-2.5"
                  >
                    <div className="h-24 rounded-xl overflow-hidden mb-2.5 relative">
                      <Image
                        src={c.img}
                        alt={c.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 220px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 m-auto w-fit h-fit px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-semibold shadow z-10">
                        Open →
                      </span>
                    </div>
                    <div className="text-[10px] font-bold tracking-wider text-blue-600 uppercase">
                      {c.tag}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">
                      {c.name}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {c.desc}
                    </p>
                  </Link>
                ))}
                <Link
                  href={currentSection.seeAllHref}
                  onClick={() => setActiveMenu(null)}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-300 flex flex-col items-center justify-center p-4 text-center transition-all group"
                >
                  <span className="w-8 h-8 rounded-full bg-white shadow-2xs flex items-center justify-center text-blue-600 font-bold mb-2 group-hover:scale-110 transition-transform">
                    +
                  </span>
                  <span className="text-xs font-semibold text-slate-900">
                    {currentSection.seeAllLabel}
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">
                    24/7 Online Care
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2.5 bg-white/95 backdrop-blur-xl rounded-[26px] shadow-card border border-black/[0.06] p-5 space-y-2.5">
            <Link
              href="/treatments"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-800 hover:text-blue-600"
            >
              All Medical Treatments
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-800 hover:text-blue-600"
            >
              Products &amp; Yen Pricing
            </Link>
            <Link
              href="/cosmetics"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-800 hover:text-blue-600"
            >
              Doctor&apos;s Cosmetics Shop
            </Link>
            <Link
              href="/guide"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-800 hover:text-blue-600"
            >
              Consultation &amp; Shipping Guide
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-800 hover:text-blue-600"
            >
              About Us
            </Link>
            <Link
              href="/sitemap"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-blue-600"
            >
              Full Site Map →
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
