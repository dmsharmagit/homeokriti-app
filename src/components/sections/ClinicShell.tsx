/**
 * Homeokriti Sections — Global Clinic Shell Consumer
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import type { ReactNode } from "react";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import styles from "./ClinicShell.module.scss";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";
import { Navbar } from "./Navbar";

export interface ClinicShellProps {
  /** Optional custom brand logo path (e.g., "/images/homeokriti-logo.png"). */
  logoSrc?: string;
  children: ReactNode;
}

export function ClinicShell({ logoSrc, children }: ClinicShellProps) {
  const booking = useOptionalBooking();

  return (
    <div className={styles.shell}>
      <Navbar
        logoSrc={logoSrc}
        onBookConsultation={() => booking?.openBookingModal()}
      />
      <div className={styles.content}>{children}</div>
      <Footer logoSrc={logoSrc} />
      <MobileStickyBar
        onBookClick={() => booking?.openBookingModal()}
        whatsAppHref={CLINIC_CONFIG.whatsAppHref}
      />
    </div>
  );
}

export default ClinicShell;
