"use client";

import { useState } from "react";
import { faqItems } from "@/data/elifeData";

export default function FaqAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 px-4 sm:px-8 max-w-[1380px] mx-auto border-t border-slate-100"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Heading */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-normal tracking-[-0.035em] leading-[1.06] text-slate-900">
            Answers to
            <br />
            Popular
            <br />
            Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-5 max-w-sm leading-relaxed">
            Everything you need to know about online consultations, pricing,
            bilingual support, and discreet delivery in Japan.
          </p>
        </div>

        {/* Right Accordion List */}
        <div className="lg:col-span-7 divide-y divide-slate-200 border-b border-slate-200">
          {faqItems.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={item.question}
                className={`accordion-item ${isActive ? "active" : ""} py-5 sm:py-6`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-lg sm:text-xl font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.question}
                  </span>
                  <span className="accordion-icon shrink-0 w-7 h-7 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-bold">
                    +
                  </span>
                </button>
                <div className="accordion-content">
                  <div className="accordion-inner">
                    <p className="pt-4 pr-10 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
