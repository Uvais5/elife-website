import type { Metadata } from "next";
import SubpageShell from "@/components/SubpageShell";
import TreatmentBookingButton from "@/components/TreatmentBookingButton";
import { companyInfo } from "@/data/elifeData";

export const metadata: Metadata = {
  title: "Consultation, Shipping & Billing Guide — eLife Clinic",
  description:
    "How eLife Clinic works: 24/7 online doctor consultations, Yamato Transport delivery methods (including cool delivery), Visa/Mastercard/JCB/Amex/Diners/Paidy via GMO & Stripe, loyalty cash-back, and 48-hour subscription cancellation.",
};

export default function GuidePage() {
  return (
    <SubpageShell>
      <section className="hero-wave-bg pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-8 border-b border-blue-100/70">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">
            Patient Onboarding &amp; Store Policies
          </div>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-[-0.035em] leading-[1.08] text-slate-900 max-w-3xl">
            Consultation, Shipping &amp;{" "}
            <span className="text-blue-600">Billing Guide</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl leading-relaxed">
            How online consultations with Japanese-licensed doctors at
            affiliated medical clinics work alongside shipping, payment, and
            subscription policies for eLife Clinic and the Official Online Shop.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1280px] mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="rounded-[28px] bg-[#F4F4F5] p-8 border border-slate-200/70">
            <h2 className="text-2xl font-medium text-slate-900 mb-3">
              1. Consultations &amp; Appointment Flow
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <li>
                • <strong>Availability:</strong>{" "}
                {companyInfo.doctorAvailability}.
              </li>
              <li>
                • <strong>Consultation Fee:</strong>{" "}
                {companyInfo.consultationFee}.
              </li>
              <li>
                • <strong>Medical Oversight:</strong>{" "}
                {companyInfo.prescribingNote}
              </li>
              <li>
                • <strong>Support Hours:</strong> Bilingual support &amp;
                inquiries handled {companyInfo.supportHours}.
              </li>
            </ul>
          </div>

          <div className="rounded-[28px] bg-[#F4F4F5] p-8 border border-slate-200/70">
            <h2 className="text-2xl font-medium text-slate-900 mb-3">
              2. Shipping Methods &amp; Timing
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <li>
                • <strong>Delivery Timing:</strong> {companyInfo.deliveryTiming}
              </li>
              {companyInfo.shippingMethods.map((method) => (
                <li key={method}>• {method}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] bg-[#F4F4F5] p-8 border border-slate-200/70">
            <h2 className="text-2xl font-medium text-slate-900 mb-3">
              3. Payments, Processors &amp; Promotions
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <li>
                • <strong>Accepted Cards &amp; Methods:</strong>{" "}
                {companyInfo.payments.join(", ")}.
              </li>
              <li>
                • <strong>Payment Gateways:</strong>{" "}
                {companyInfo.paymentProcessors.join(" and ")}.
              </li>
              <li>
                • <strong>Loyalty Program:</strong> {companyInfo.loyaltyNote}.
              </li>
              <li>
                • <strong>Official Shop Promotion:</strong>{" "}
                {companyInfo.linePromo}
              </li>
            </ul>
          </div>

          <div className="rounded-[28px] bg-[#F4F4F5] p-8 border border-slate-200/70">
            <h2 className="text-2xl font-medium text-slate-900 mb-3">
              4. Returns &amp; Subscription Cancellations
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              <li>
                • <strong>Returns &amp; Exchanges:</strong>{" "}
                {companyInfo.returnsPolicy}
              </li>
              <li>
                • <strong>Subscriptions:</strong>{" "}
                {companyInfo.subscriptionPolicy}
              </li>
              <li>
                • <strong>Christina Shop Cadence:</strong> Select Christina
                subscriptions advertise 20% off the first order on a 45-day
                delivery interval on shop.elife.clinic/en.
              </li>
              <li>
                • <strong>Account &amp; Inquiries:</strong> Manage orders via
                your eLife account or contact support during{" "}
                {companyInfo.supportHours}.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-4">
          <TreatmentBookingButton serviceName="Online Doctor Consultation" />
        </div>
      </section>
    </SubpageShell>
  );
}
