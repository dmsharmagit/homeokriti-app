/**
 * Homeokriti Sections — Multi-Column Enterprise Footer Organism
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import {
  ArrowRightIcon,
  ClockIcon,
  LeafIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  VideoIcon,
} from "@/components/icons";
import { AlertBanner, Badge, BrandLogo, Button, Modal } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { trackCallClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { buildTelHref } from "@/lib/whatsapp";
import styles from "./Footer.module.scss";

const QUICK_TREATMENTS = [
  { label: "Skin, Psoriasis & Eczema", href: "/treatments/psoriasis" },
  { label: "PCOD & Hormonal Balance", href: "/treatments/pcod-pcos" },
  { label: "Migraine & Chronic Sinus", href: "/treatments/migraine" },
  { label: "Hair Fall & Alopecia Care", href: "/treatments/hair-fall-alopecia" },
  {
    label: "Allergies & Pediatric Immunity",
    href: "/treatments/allergic-rhinitis",
  },
  { label: "Browse Full A–Z Directory", href: "/treatments" },
] as const;

export interface FooterProps {
  /** Optional custom brand logo path (e.g. "/images/logo.png"). */
  logoSrc?: string;
  /** Optional clinic name override from Sanity siteSettings. */
  clinicName?: string;
  /** Optional clinic legal name override from Sanity siteSettings. */
  clinicLegalName?: string;
  /** Optional logo alt text from Sanity siteSettings. */
  logoAlt?: string;
  /** Optional lead physician display title override. */
  doctorDisplayTitle?: string;
  /** Optional full clinic address override. */
  clinicAddress?: string;
  /** Optional short clinic address override. */
  clinicAddressShort?: string;
  /** Optional phone display override. */
  phoneDisplay?: string;
  /** Optional WhatsApp / helpline digits for tel: formatting. */
  whatsappNumber?: string;
  className?: string;
}

export function Footer({
  logoSrc,
  clinicName = CLINIC_CONFIG.brandName,
  clinicLegalName = CLINIC_CONFIG.clinicLegalName,
  logoAlt,
  doctorDisplayTitle = CLINIC_CONFIG.leadPhysician.displayTitle,
  clinicAddress = CLINIC_CONFIG.address.fullDisplay,
  clinicAddressShort = CLINIC_CONFIG.address.shortDisplay,
  phoneDisplay = CLINIC_CONFIG.phoneDisplay,
  whatsappNumber,
  className,
}: FooterProps) {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const handleCloseMap = useCallback(() => setIsMapOpen(false), []);
  const telHref = buildTelHref(whatsappNumber ?? phoneDisplay);

  return (
    <footer className={cn(styles.footer, className)}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          {/* Column 1: Brand & Mission */}
          <div className={styles.brandCol}>
            <BrandLogo
              size="md"
              tagline={CLINIC_CONFIG.tagline}
              logoSrc={logoSrc}
              clinicName={clinicName}
              alt={logoAlt}
            />
            <p className={styles.mission}>
              {clinicLegalName} in {clinicAddressShort}, led by{" "}
              {doctorDisplayTitle}, delivers classical constitutional and safe
              integrative homeopathic care without steroidal side effects.
            </p>
            <div className={styles.trustBadges}>
              <Badge variant="brand" size="sm" icon={<LeafIcon size={12} />}>
                100% Steroid-Free
              </Badge>
              <Badge
                variant="success"
                size="sm"
                icon={<ShieldCheckIcon size={12} />}
              >
                Privacy Protected
              </Badge>
            </div>
          </div>

          {/* Column 2: Quick A-Z Treatments */}
          <div>
            <h3 className={styles.colHeading}>A&ndash;Z Treatments</h3>
            <ul className={styles.linkList}>
              {QUICK_TREATMENTS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.footerLink}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Clinic Hours Card */}
          <div>
            <h3 className={styles.colHeading}>Clinic Hours</h3>
            <div className={styles.hoursCard}>
              <div className={styles.hoursRow}>
                <span className={styles.hoursIcon} aria-hidden="true">
                  <ClockIcon size={16} />
                </span>
                <div>
                  <p className={styles.hoursLabel}>{CLINIC_CONFIG.hours.clinicDays}</p>
                  <p>{CLINIC_CONFIG.hours.clinicTimes}</p>
                </div>
              </div>

              <div className={styles.hoursRow}>
                <span className={styles.hoursIcon} aria-hidden="true">
                  <VideoIcon size={16} />
                </span>
                <div>
                  <p className={styles.hoursLabel}>Sunday Telehealth</p>
                  <p>{CLINIC_CONFIG.hours.sundayTelehealth}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Address & Map Trigger */}
          <div className={styles.addressBlock}>
            <h3 className={styles.colHeading}>Visit or Contact</h3>

            <div className={styles.contactRow}>
              <span className={styles.contactIcon} aria-hidden="true">
                <MapPinIcon size={18} />
              </span>
              <p>{clinicAddress}</p>
            </div>

            <div className={styles.contactRow}>
              <span className={styles.contactIcon} aria-hidden="true">
                <PhoneIcon size={18} />
              </span>
              <a
                href={telHref}
                className={styles.footerLink}
                onClick={() => trackCallClick("footer")}
              >
                {phoneDisplay}
              </a>
            </div>

            <div>
              <Button
                variant="outline"
                size="sm"
                leadingIcon={<MapPinIcon size={14} />}
                trailingIcon={<ArrowRightIcon size={14} />}
                onClick={() => setIsMapOpen(true)}
              >
                Clinic Directions &amp; Map
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.bottomArea}>
          <p className={styles.disclaimer}>
            <strong>Medical Disclaimer:</strong> Educational content and patient
            stories on {clinicName} reflect constitutional homeopathic care and
            should not replace emergency medical intervention. Always seek
            immediate hospital care for acute medical emergencies.
          </p>

          <div className={styles.copyrightRow}>
            <p>&copy; 2026 {clinicName} Clinic. All rights reserved.</p>
            <p>
              {doctorDisplayTitle} &bull; {clinicAddressShort}
            </p>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isMapOpen}
        onClose={handleCloseMap}
        title={`${clinicName} Clinic Directions`}
        subtitle={clinicAddress}
        size="sm"
        footer={
          <Button variant="primary" onClick={handleCloseMap}>
            Close Directions
          </Button>
        }
      >
        <AlertBanner variant="brand" title={clinicAddressShort}>
          Located in {clinicAddressShort}. Consultations with{" "}
          <strong>{doctorDisplayTitle}</strong> are available both in-person
          and worldwide via HD video telehealth.
        </AlertBanner>
        <p>
          Prefer remote care? Select &ldquo;Online Video Consultation&rdquo;
          inside the 4-step consultation drawer and sealed remedies are
          dispatched via tracked courier across India and internationally.
        </p>
      </Modal>
    </footer>
  );
}

export default Footer;
