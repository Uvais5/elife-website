"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { companyInfo, elifeSpecialties } from "@/data/elifeData";

const trustedBadges = [
  "Yamato Transport",
  "Visa · Mastercard · JCB",
  "Amex · Diners Club",
  "Paidy Deferred Payment",
  "GMO Payment Gateway",
  "Stripe",
  "ZO Skin Health",
  "Obagi Medical",
  "CHRISTINA",
  "Lekarka",
  "plus RESTORE",
  "Heliocare 360°",
];

export default function GetStartedClient() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTreatment, setSelectedTreatment] = useState(
    elifeSpecialties[0].name
  );
  const [language, setLanguage] = useState("English-Speaking Doctor");
  const [timeslot, setTimeslot] = useState("Next Available (24/7 Slot)");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* 1. Top Split Hero + Dark Interactive Intake Card (Matches Recording 00:36 - 00:43) */}
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/70 text-[11px] font-semibold text-slate-700 shadow-2xs">
              24/7 Japanese-Licensed &amp; Bilingual Physicians
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.035em] leading-[1.06] text-slate-950">
              Your ¥0 Online Care Journey Starts Today
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              Choose from all 11 online medical services at eLife Clinic—from
              Weight Loss, Medical Skincare, and Menopause Relief (HRT) to ED
              Treatment, Men&apos;s &amp; Women&apos;s Hair Loss, Anti-Aging,
              Birth Control, Flu Prevention, Hay Fever, and Sleep.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#intake-card"
                className="bg-[#0B0B0D] hover:bg-blue-600 text-white text-xs sm:text-sm font-medium px-6 py-3.5 rounded-full transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <span>See If You&apos;re A Right Fit</span>
                <span>→</span>
              </a>
              <Link
                href="/treatments"
                className="px-5 py-3.5 rounded-full bg-white border border-slate-200 hover:border-slate-900 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
              >
                Explore All 11 Specialties
              </Link>
            </div>
          </div>

          {/* Right Dark Interactive Card */}
          <div className="lg:col-span-6">
            <div
              id="intake-card"
              className="rounded-[28px] bg-[#0B0B0D] text-white p-7 sm:p-10 shadow-2xl border border-white/10 min-h-[400px] flex flex-col justify-between"
            >
              {!submitted ? (
                <>
                  <div>
                    <div className="flex items-center justify-between text-xs text-white/55 mb-6">
                      <span>elife Patient Onboarding · Step {step} of 3</span>
                      <span className="text-blue-400 font-semibold">
                        Consultation Fee Included
                      </span>
                    </div>

                    {step === 1 && (
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-normal tracking-tight mb-5">
                          What specialty are you looking for?
                        </h2>
                        <div className="flex flex-wrap gap-2">
                          {elifeSpecialties.map((spec) => (
                            <button
                              key={spec.id}
                              type="button"
                              onClick={() => setSelectedTreatment(spec.name)}
                              className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                                selectedTreatment === spec.name
                                  ? "bg-blue-600 text-white"
                                  : "bg-white/10 text-white/75 hover:bg-white/20"
                              }`}
                            >
                              {spec.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
                          Choose doctor language &amp; slot
                        </h2>
                        <div>
                          <label className="block text-xs text-white/60 mb-2">
                            Preferred Language
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {[
                              "English-Speaking Doctor",
                              "Japanese (日本語)",
                              "Either EN / JA",
                            ].map((lang) => (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => setLanguage(lang)}
                                className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                                  language === lang
                                    ? "border-blue-500 bg-blue-600/20 text-white"
                                    : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                                }`}
                              >
                                {lang}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-white/60 mb-2">
                            Consultation Window (24/7 JST)
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {[
                              "Next Available (24/7 Slot)",
                              "Tonight (18:00–23:00)",
                              "Tomorrow Morning",
                            ].map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setTimeslot(slot)}
                                className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                                  timeslot === slot
                                    ? "border-blue-500 bg-blue-600/20 text-white"
                                    : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <form
                        id="get-started-form"
                        onSubmit={handleSubmit}
                        className="space-y-4"
                      >
                        <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
                          Where should we send your link?
                        </h2>
                        <p className="text-xs text-white/60">
                          Selected: {selectedTreatment} · {language} ·{" "}
                          {timeslot}
                        </p>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full Name (e.g., Alex Tanaka)"
                          className="w-full rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500"
                        />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address"
                          className="w-full rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500"
                        />
                      </form>
                    )}
                  </div>

                  <div className="pt-8 mt-6 border-t border-white/10 flex items-center justify-between gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                        className="text-xs text-white/70 hover:text-white cursor-pointer"
                      >
                        ← Back
                      </button>
                    ) : (
                      <span className="text-[11px] text-white/45">
                        No charge until prescribed
                      </span>
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                        className="bg-[#1D7AFC] hover:bg-blue-600 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition-colors cursor-pointer"
                      >
                        Continue →
                      </button>
                    ) : (
                      <button
                        type="submit"
                        form="get-started-form"
                        className="bg-[#1D7AFC] hover:bg-blue-600 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition-colors cursor-pointer"
                      >
                        Confirm Free Consultation →
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="my-auto text-center space-y-4 py-6">
                  <div className="w-12 h-12 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-xl font-bold mx-auto">
                    ✓
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-normal">
                    Free Consultation Reserved
                  </h2>
                  <p className="text-xs sm:text-sm text-white/75 max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your questionnaire &amp; private video
                    link for <strong>{selectedTreatment}</strong> ({language},{" "}
                    {timeslot}) have been prepared for {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                    }}
                    className="mt-2 px-5 py-2.5 rounded-full bg-white text-slate-950 text-xs font-semibold hover:bg-blue-500 hover:text-white transition-colors cursor-pointer"
                  >
                    Book Another Specialty
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted & Accredited Partners Grid (Matches Recording 00:38 & 00:42) */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1160px] mx-auto">
        <div className="text-center text-xs sm:text-sm text-slate-500 mb-10">
          Trusted &amp; Supported Across Japan:
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {trustedBadges.map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-[#F8FAFC] border border-slate-200/70 py-6 px-4 text-center text-xs sm:text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 transition-colors"
            >
              {item}
            </div>
          ))}
        </div>

        {/* 3. Rounded Blue Availability & Delivery Banner */}
        <div className="mt-16 rounded-[28px] cta-grid-card p-8 sm:p-12 border border-blue-200/80 flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden">
          <div className="max-w-xl relative z-10">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-950">
              24/7 Booking &amp;{" "}
              <span className="text-blue-600">Bilingual Support</span>
            </h2>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {companyInfo.deliveryTiming}. {companyInfo.prescribingNote}{" "}
              Support hours: {companyInfo.supportHours}.{" "}
              {companyInfo.subscriptionPolicy}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#intake-card"
                className="bg-[#1D7AFC] hover:bg-blue-700 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full shadow-md transition-colors inline-flex items-center gap-2"
              >
                <span>Start Free Consultation</span>
                <span>→</span>
              </a>
              <Link
                href="/guide"
                className="bg-white/85 hover:bg-white text-slate-800 text-xs sm:text-sm font-medium px-5 py-3 rounded-full border border-slate-200 transition-colors"
              >
                Shipping &amp; Payment Guide
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden md:flex w-44 h-44 rounded-full bg-gradient-to-br from-blue-500/35 via-sky-400/20 to-transparent items-center justify-center shrink-0 border border-blue-300/40"
          >
            <span className="text-blue-600 text-6xl font-bold">+</span>
          </div>
        </div>
      </section>
    </div>
  );
}
