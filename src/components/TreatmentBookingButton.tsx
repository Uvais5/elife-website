"use client";

interface TreatmentBookingButtonProps {
  serviceName: string;
}

export default function TreatmentBookingButton({
  serviceName,
}: TreatmentBookingButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("elife:open-booking", { detail: serviceName })
        );
      }}
      className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-blue-600/25 transition-all cursor-pointer inline-flex items-center gap-2"
    >
      <span>Book ¥0 {serviceName} Consult</span>
      <span>→</span>
    </button>
  );
}
