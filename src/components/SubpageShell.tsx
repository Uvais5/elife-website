"use client";

import { ReactNode, useEffect, useState } from "react";
import BookingModal from "@/components/BookingModal";
import ElifeCareAssistant from "@/components/ElifeCareAssistant";
import FloatingPlusCursor from "@/components/FloatingPlusCursor";
import FooterWave from "@/components/FooterWave";
import NavbarMegamenu from "@/components/NavbarMegamenu";

interface SubpageShellProps {
  children: ReactNode;
}

export default function SubpageShell({ children }: SubpageShellProps) {
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    serviceName: string;
  }>({ open: false, serviceName: "Free Online Consultation" });

  const handleOpenBooking = (serviceName: string) => {
    setBookingState({ open: true, serviceName });
  };

  useEffect(() => {
    const onBookingEvent = (e: Event) => {
      const custom = e as CustomEvent<string>;
      setBookingState({
        open: true,
        serviceName: custom.detail || "Free Online Consultation",
      });
    };
    window.addEventListener("elife:open-booking", onBookingEvent);
    return () => window.removeEventListener("elife:open-booking", onBookingEvent);
  }, []);

  return (
    <>
      <FloatingPlusCursor />
      <NavbarMegamenu onOpenBooking={handleOpenBooking} />
      <main className="min-h-screen">{children}</main>
      <FooterWave onOpenBooking={handleOpenBooking} />
      {bookingState.open && (
        <BookingModal
          key={bookingState.serviceName}
          serviceName={bookingState.serviceName}
          onClose={() =>
            setBookingState((prev) => ({ ...prev, open: false }))
          }
        />
      )}

      <ElifeCareAssistant onOpenBooking={handleOpenBooking} />
    </>
  );
}
