"use client";

import { useState } from "react";
import { ProgramDetail } from "@/data/elifeData";
import BookingModal from "@/components/BookingModal";
import ElifeCareAssistant from "@/components/ElifeCareAssistant";
import FaqAccordion from "@/components/FaqAccordion";
import FeaturedProgramsStack from "@/components/FeaturedProgramsStack";
import FloatingPlusCursor from "@/components/FloatingPlusCursor";
import FooterWave from "@/components/FooterWave";
import HeroExpand from "@/components/HeroExpand";
import NavbarMegamenu from "@/components/NavbarMegamenu";
import OfficialShopShowcase from "@/components/OfficialShopShowcase";
import PatientStories from "@/components/PatientStories";
import ProcessSteps from "@/components/ProcessSteps";
import ProgramModal from "@/components/ProgramModal";
import TreatmentWheel, { type WheelMode } from "@/components/TreatmentWheel";
import WhoWeTreat from "@/components/WhoWeTreat";
import WhyChooseElife from "@/components/WhyChooseElife";

export default function ElifeExperience() {
  const [activeSpecialtyIdx, setActiveSpecialtyIdx] = useState(0);
  const [wheelMode, setWheelMode] = useState<WheelMode>("partners");
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    serviceName: string;
  }>({ open: false, serviceName: "Free Online Consultation" });
  const [activeProgram, setActiveProgram] = useState<ProgramDetail | null>(
    null
  );

  const handleOpenBooking = (serviceName: string) => {
    setBookingState({ open: true, serviceName });
  };

  return (
    <>
      <FloatingPlusCursor />

      <NavbarMegamenu
        onSelectSpecialty={setActiveSpecialtyIdx}
        onOpenBooking={handleOpenBooking}
        animateEntrance
      />

      <main>
        <HeroExpand onOpenBooking={handleOpenBooking} />

        <WhoWeTreat
          onSelectSpecialty={(idx) => {
            setWheelMode("services");
            setActiveSpecialtyIdx(idx);
          }}
        />

        <TreatmentWheel
          activeIdx={activeSpecialtyIdx}
          mode={wheelMode}
          onChangeMode={setWheelMode}
          onSelectSpecialty={setActiveSpecialtyIdx}
          onOpenBooking={handleOpenBooking}
        />

        <FeaturedProgramsStack onOpenProgram={setActiveProgram} />

        <OfficialShopShowcase onOpenBooking={handleOpenBooking} />

        <WhyChooseElife />

        <ProcessSteps onOpenBooking={handleOpenBooking} />

        <PatientStories />

        <FaqAccordion />
      </main>

      <FooterWave
        onSelectSpecialty={setActiveSpecialtyIdx}
        onOpenBooking={handleOpenBooking}
      />

      {bookingState.open && (
        <BookingModal
          key={bookingState.serviceName}
          serviceName={bookingState.serviceName}
          onClose={() =>
            setBookingState((prev) => ({ ...prev, open: false }))
          }
        />
      )}

      <ProgramModal
        program={activeProgram}
        onClose={() => setActiveProgram(null)}
        onBookService={handleOpenBooking}
      />

      <ElifeCareAssistant onOpenBooking={handleOpenBooking} />
    </>
  );
}
