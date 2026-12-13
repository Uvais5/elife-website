import type { Metadata } from "next";
import SubpageShell from "@/components/SubpageShell";
import { companyInfo } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Privacy Policy — eLife Clinic",
  description:
    "How eLife Clinic protects patient medical questionnaires, online consultation records, and personal shipping information.",
};

export default function PrivacyPage() {
  return (
    <SubpageShell>
      <section className="pt-32 sm:pt-36 pb-20 px-4 sm:px-8 max-w-3xl mx-auto space-y-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          Legal &amp; Data Protection
        </div>
        <h1 className="text-4xl sm:text-5xl font-normal tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Information submitted through {companyInfo.sourceUrl} and{" "}
          {companyInfo.shopUrl} is handled under Japan&apos;s applicable
          personal information protection standards.
        </p>
        <div className="rounded-[24px] bg-[#F4F4F5] p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
          <p>
            <strong>1. Medical Consultation Data:</strong> Health questionnaires
            and consultation records are used by Japanese-licensed physicians at
            affiliated medical clinics to assess clinical suitability and issue
            prescriptions where appropriate.
          </p>
          <p>
            <strong>2. Shipping &amp; Payment Processing:</strong> Delivery
            details are provided only to designated couriers (such as Yamato
            Transport methods including Neko Post, Kuroneko Yu-Packet, Takkyubin
            Compact, Takkyubin, and Cool delivery), and payments are processed via{" "}
            {companyInfo.paymentProcessors.join(" and ")}.
          </p>
          <p>
            <strong>3. Inquiries:</strong> Contact customer support via email or
            LINE during {companyInfo.supportHours}.
          </p>
        </div>
      </section>
    </SubpageShell>
  );
}
