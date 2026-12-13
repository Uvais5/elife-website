import type { Metadata } from "next";
import SubpageShell from "@/components/SubpageShell";
import { companyInfo } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Specified Commercial Transaction Act — eLife Clinic",
  description:
    "Official policy disclosures for consultations, Yamato Transport shipping methods, payment gateways, returns, and subscription cancellation rules.",
};

export default function LegalPage() {
  return (
    <SubpageShell>
      <section className="pt-32 sm:pt-36 pb-20 px-4 sm:px-8 max-w-3xl mx-auto space-y-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          特定商取引法に基づく表記
        </div>
        <h1 className="text-4xl sm:text-5xl font-normal tracking-tight text-slate-900">
          Specified Commercial Transaction Act
        </h1>
        <div className="rounded-[24px] bg-[#F4F4F5] p-6 divide-y divide-slate-200 text-sm text-slate-700">
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-semibold text-slate-900">
              Platform &amp; Portals
            </span>
            <span className="sm:col-span-2">
              {companyInfo.brand} · {companyInfo.sourceUrl} &amp;{" "}
              {companyInfo.shopUrl}
            </span>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-semibold text-slate-900">
              Medical Prescriptions
            </span>
            <span className="sm:col-span-2">{companyInfo.prescribingNote}</span>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-semibold text-slate-900">Support Hours</span>
            <span className="sm:col-span-2">
              {companyInfo.supportHours} (Appointment booking:{" "}
              {companyInfo.doctorAvailability})
            </span>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-semibold text-slate-900">
              Shipping Methods &amp; Timing
            </span>
            <span className="sm:col-span-2">
              {companyInfo.shippingMethods.join(", ")}.{" "}
              {companyInfo.deliveryTiming}
            </span>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-semibold text-slate-900">
              Payment Methods
            </span>
            <span className="sm:col-span-2">
              {companyInfo.payments.join(" · ")} (Processed via{" "}
              {companyInfo.paymentProcessors.join(" & ")})
            </span>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <span className="font-semibold text-slate-900">
              Returns &amp; Subscriptions
            </span>
            <span className="sm:col-span-2">
              {companyInfo.returnsPolicy} {companyInfo.subscriptionPolicy}
            </span>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
