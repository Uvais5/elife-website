"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ProgramDetail } from "@/data/elifeData";

interface ProgramModalProps {
  program: ProgramDetail | null;
  onClose: () => void;
  onBookService: (serviceName: string) => void;
}

export default function ProgramModal({
  program,
  onClose,
  onBookService,
}: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [program]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-[32px] shadow-2xl border border-slate-100 p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
            {program.modalTag}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-700 flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <h3 className="text-2xl sm:text-4xl font-normal tracking-tight text-slate-900 mb-3">
          {program.modalTitle}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          {program.modalDesc}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
          {program.items.map((item) => (
            <div
              key={item.name}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70"
            >
              <div className="text-sm font-semibold text-slate-900">
                {item.name}
              </div>
              <div className="text-xs text-slate-500 mt-1">{item.meta}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <Link
            href={program.href}
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View Full Protocol →
          </Link>
          <button
            type="button"
            onClick={() => {
              const service = program.bookingService;
              onClose();
              onBookService(service);
            }}
            className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-md cursor-pointer"
          >
            Consult a Doctor Free →
          </button>
        </div>
      </div>
    </div>
  );
}
