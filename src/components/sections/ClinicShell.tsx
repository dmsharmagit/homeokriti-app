/**
 * Homeokriti Sections — Global Clinic Shell Consumer
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Renders the persistent clinic chrome (`Navbar`, `Footer`, `MobileStickyBar`)
 * across public routes, while automatically suppressing all storefront chrome
 * when `pathname.startsWith('/studio')` so Sanity Studio gets a clean
 * full-screen editing surface.
 */
"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import type { SiteSettingsData } from "@/data/siteContent";
import styles from "./ClinicShell.module.scss";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";
import { Navbar } from "./Navbar";

export interface ClinicShellProps {
  /** Optional custom brand logo path (e.g., "/images/homeokriti-logo.png"). */
  logoSrc?: string;
  /** Optional Sanity siteSettings overrides with static defaults. */
  siteSettings?: SiteSettingsData;
  children: ReactNode;
}

function ClinicShellViewport({
  logoSrc,
  siteSettings,
  children,
}: ClinicShellProps) {
  const pathname = usePathname();
  const booking = useOptionalBooking();

  if (pathname?.startsWith("/studio")) {
    return <>{children}</>;
  }

  const resolvedLogoSrc = siteSettings?.logoUrl ?? logoSrc;
  const clinicName = siteSettings?.clinicName ?? CLINIC_CONFIG.brandName;
  const clinicLegalName =
    siteSettings?.clinicLegalName ?? CLINIC_CONFIG.clinicLegalName;
  const logoAlt = siteSettings?.logoAlt ?? clinicName;
  const doctorDisplayTitle = siteSettings
    ? `${siteSettings.doctorName} (${siteSettings.doctorQualification})`
    : CLINIC_CONFIG.leadPhysician.displayTitle;
  const clinicAddress =
    siteSettings?.clinicAddress ?? CLINIC_CONFIG.address.fullDisplay;
  const clinicAddressShort =
    siteSettings?.clinicAddressShort ?? CLINIC_CONFIG.address.shortDisplay;
  const phoneDisplay = siteSettings?.phoneDisplay ?? CLINIC_CONFIG.phoneDisplay;
  const whatsAppHref = siteSettings?.whatsAppHref ?? CLINIC_CONFIG.whatsAppHref;
  const isConditionDetailPage = Boolean(
    pathname && pathname.startsWith("/treatments/") && pathname !== "/treatments",
  );

  return (
    <div className={styles.shell}>
      <Navbar
        logoSrc={resolvedLogoSrc}
        clinicName={clinicName}
        logoAlt={logoAlt}
        onBookConsultation={() => booking?.openBookingModal()}
      />
      <div className={styles.content}>{children}</div>
      <Footer
        logoSrc={resolvedLogoSrc}
        clinicName={clinicName}
        clinicLegalName={clinicLegalName}
        logoAlt={logoAlt}
        doctorDisplayTitle={doctorDisplayTitle}
        clinicAddress={clinicAddress}
        clinicAddressShort={clinicAddressShort}
        phoneDisplay={phoneDisplay}
        whatsappNumber={siteSettings?.whatsappNumber}
      />
      {!isConditionDetailPage ? (
        <MobileStickyBar
          onBookClick={() => booking?.openBookingModal()}
          whatsAppHref={whatsAppHref}
        />
      ) : null}
    </div>
  );
}

export function ClinicShell(props: ClinicShellProps) {
  return (
    <Suspense
      fallback={
        <div className={styles.shell}>
          <div className={styles.content}>{props.children}</div>
        </div>
      }
    >
      <ClinicShellViewport {...props} />
    </Suspense>
  );
}

export default ClinicShell;
