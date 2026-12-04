/**
 * Homeokriti Sections — Global Clinic Shell & Booking Provider
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { BookingContext } from "./BookingContext";
import styles from "./ClinicShell.module.scss";
import { ConsultationModal } from "./ConsultationModal";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";
import { Navbar } from "./Navbar";

export interface ClinicShellProps {
  children: ReactNode;
}

export function ClinicShell({ children }: ClinicShellProps) {
  const [bookingState, setBookingState] = useState<{
    isOpen: boolean;
    condition: string;
    sessionId: number;
  }>({
    isOpen: false,
    condition: "general-constitutional",
    sessionId: 0,
  });

  const openBookingModal = useCallback((initialCondition?: string) => {
    setBookingState((prev) => ({
      isOpen: true,
      condition: initialCondition || "general-constitutional",
      sessionId: prev.sessionId + 1,
    }));
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingState((prev) => ({
      ...prev,
      isOpen: false,
    }));
  }, []);

  const contextValue = useMemo(
    () => ({ openBookingModal }),
    [openBookingModal],
  );

  return (
    <BookingContext.Provider value={contextValue}>
      <div className={styles.shell}>
        <Navbar onBookConsultation={() => openBookingModal()} />
        <div className={styles.content}>{children}</div>
        <Footer />
        <MobileStickyBar
          onBookClick={() => openBookingModal()}
          whatsAppHref={CLINIC_CONFIG.whatsAppHref}
        />
        <ConsultationModal
          key={bookingState.sessionId}
          isOpen={bookingState.isOpen}
          onClose={closeBookingModal}
          initialCondition={bookingState.condition}
        />
      </div>
    </BookingContext.Provider>
  );
}

export default ClinicShell;
