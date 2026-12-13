import type { Metadata } from "next";
import SubpageShell from "@/components/SubpageShell";
import { companyInfo } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Terms of Service — eLife Clinic",
  description:
    "Terms governing online consultations, prescriptions at affiliated Japanese medical clinics, Official Online Shop orders, and subscriptions.",
};

export default function TermsPage() {
  return (
    <SubpageShell>
      <section className="pt-32 sm:pt-36 pb-20 px-4 sm:px-8 max-w-3xl mx-auto space-y-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          Legal &amp; Platform Rules
        </div>
        <h1 className="text-4xl sm:text-5xl font-normal tracking-tight text-slate-900">
          Terms of Service
        </h1>
        <div className="rounded-[24px] bg-[#F4F4F5] p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
          <p>
            <strong>Medical Evaluation &amp; Prescribing:</strong>{" "}
            {companyInfo.prescribingNote}
          </p>
          <p>
            <strong>Returns &amp; Exchanges:</strong>{" "}
            {companyInfo.returnsPolicy}
          </p>
          <p>
            <strong>Recurring Plans &amp; Subscriptions:</strong>{" "}
            {companyInfo.subscriptionPolicy}
          </p>
          <p>
            <strong>Rewards &amp; Promotions:</strong>{" "}
            {companyInfo.loyaltyNote}. {companyInfo.linePromo}
          </p>
        </div>
      </section>
    </SubpageShell>
  );
}
