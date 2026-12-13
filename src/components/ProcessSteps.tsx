"use client";

import { CONSULT_DOCTOR_VIDEO_URL } from "@/data/elifeData";

interface ProcessStepsProps {
  onOpenBooking: (serviceName: string) => void;
}

export default function ProcessSteps({ onOpenBooking }: ProcessStepsProps) {
  return (
    <section id="process-section" className="w-full px-2 sm:px-3.5 md:px-5 py-6">
      <div className="w-full rounded-[28px] sm:rounded-[36px] overflow-hidden relative bg-[#0B1220] text-white p-8 sm:p-16 lg:p-24 shadow-2xl">
        <video
          src={CONSULT_DOCTOR_VIDEO_URL}
          poster="/images/process-bg.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1324]/88 via-[#0F1B33]/75 to-[#162749]/85" />

        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs sm:text-sm uppercase tracking-widest text-blue-400 font-semibold mb-3">
              How eLife Works
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-[64px] font-normal tracking-[-0.035em] leading-[1.06]">
              3 Step Care
              <br />
              Process
            </h2>
            <p className="text-sm sm:text-lg text-white/75 mt-5 max-w-md leading-relaxed font-light">
              Designed around your busy schedule—consult Japanese-licensed
              doctors at affiliated clinics from home without ever stepping into
              a waiting room.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking("3-Step Consultation")}
              className="mt-8 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Start Step 1 Now</span>
              <span>→</span>
            </button>
          </div>

          {/* Right Vertical Step List */}
          <div className="lg:col-span-7 divide-y divide-white/15">
            <div className="py-7 sm:py-9 first:pt-0 group">
              <div className="flex items-center gap-2.5 text-sm font-medium text-white/85 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-blue-400 transition-colors" />
                <span>Step 1</span>
              </div>
              <h3 className="text-3xl sm:text-[42px] font-normal tracking-tight text-white mb-3">
                Book Online
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                Create an account, answer the medical questionnaire, and reserve
                an appointment (24/7 availability as stated on the site).
              </p>
            </div>

            <div className="py-7 sm:py-9 group">
              <div className="flex items-center gap-2.5 text-sm font-medium text-white/85 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-blue-400 transition-colors" />
                <span>Step 2</span>
              </div>
              <h3 className="text-3xl sm:text-[42px] font-normal tracking-tight text-white mb-3">
                Consult a Doctor
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                Complete your online consultation via smartphone or PC with
                Japanese-licensed or English-speaking / bilingual doctors.
              </p>
            </div>

            <div className="py-7 sm:py-9 last:pb-0 group">
              <div className="flex items-center gap-2.5 text-sm font-medium text-white/85 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-blue-400 transition-colors" />
                <span>Step 3</span>
              </div>
              <h3 className="text-3xl sm:text-[42px] font-normal tracking-tight text-white mb-3">
                Receive Medication
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                Discreet delivery via Yamato Transport (Neko Post, Kuroneko
                Yu-Packet, Takkyubin Compact, Takkyubin, or cool delivery)—only
                if medication is prescribed by a doctor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
