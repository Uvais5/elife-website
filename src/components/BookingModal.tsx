"use client";

import { FormEvent, useEffect, useState } from "react";
import { companyInfo, elifeSpecialties } from "@/data/elifeData";

interface BookingModalProps {
  serviceName: string;
  onClose: () => void;
}

const categoryOptions = [
  ...elifeSpecialties.map((s) => `${s.name} (${s.subtitle})`),
  "Doctor's Cosmetics & Official Shop (ZO Skin Health, Obagi, CHRISTINA, Lekarka)",
];

function resolveInitialCategory(serviceName: string): string {
  const match = categoryOptions.find((opt) =>
    opt.toLowerCase().includes((serviceName || "").toLowerCase())
  );
  return match || categoryOptions[0];
}

export default function BookingModal({
  serviceName,
  onClose,
}: BookingModalProps) {
  const [selectedCategory, setSelectedCategory] = useState(() =>
    resolveInitialCategory(serviceName)
  );
  const [language, setLanguage] = useState("English");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [timeslot, setTimeslot] = useState("Next Available (24/7 Slot)");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-[32px] shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient Header */}
        <div className="bg-gradient-to-br from-slate-50 via-blue-50/60 to-slate-100 p-6 sm:p-9 border-b border-slate-200/70">
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 rounded-full bg-white text-slate-700 text-[11px] font-semibold shadow-2xs border border-slate-200/60">
              {companyInfo.doctorAvailability} · {companyInfo.consultationFee}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-900 hover:text-white text-slate-700 flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          <h3 className="text-2xl sm:text-4xl font-normal tracking-[-0.03em] text-slate-900">
            Start your <span className="text-blue-600">personalized care</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Selected Specialty:{" "}
            <strong className="text-slate-950 font-semibold">
              {serviceName || "Free Online Consultation"}
            </strong>
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-9 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Treatment Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Preferred Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                >
                  <option value="English">English-Speaking Doctor</option>
                  <option value="Japanese">Japanese (日本語)</option>
                  <option value="Either">Either English or Japanese</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Alex Tanaka"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Consultation Window (JST)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    value: "Next Available (24/7 Slot)",
                    label: "Next Available",
                  },
                  {
                    value: "Today Evening (18:00 - 23:00)",
                    label: "Tonight (18–23h)",
                  },
                  { value: "Tomorrow Morning", label: "Tomorrow AM" },
                ].map((slot) => (
                  <label key={slot.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="timeslot"
                      value={slot.value}
                      checked={timeslot === slot.value}
                      onChange={() => setTimeslot(slot.value)}
                      className="peer sr-only"
                    />
                    <div className="text-center py-2.5 px-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-700 peer-checked:border-blue-600 peer-checked:bg-blue-50 peer-checked:text-blue-700 transition-all">
                      {slot.label}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[11px] text-slate-500 max-w-xs leading-relaxed">
                {companyInfo.prescribingNote} Support hours:{" "}
                {companyInfo.supportHours}.
              </p>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirm Free Booking</span>
                <span>→</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8 sm:p-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mx-auto font-bold">
              ✓
            </div>
            <h4 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-900">
              Your Free Consultation is Reserved
            </h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Thank you{fullName ? `, ${fullName}` : ""}. We’ve prepared your
              private consultation request for{" "}
              <strong>{selectedCategory}</strong> ({timeslot}, {language}).
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={onClose}
                className="bg-slate-950 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full hover:bg-blue-600 transition-colors cursor-pointer"
              >
                Return to elife Clinic
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
