/**
 * Homeokriti Sections — Multi-Column Enterprise Footer Organism
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import Link from "next/link";
import { useState } from "react";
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
import { cn } from "@/lib/cn";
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
  className?: string;
}

export function Footer({ logoSrc, className }: FooterProps) {
  const [isMapOpen, setIsMapOpen] = useState(false);

  return (
    <footer className={cn(styles.footer, className)}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          {/* Column 1: Brand & Mission */}
          <div className={styles.brandCol}>
            <BrandLogo
              size="md"
              tagline="Holistic Homeopathy"
              logoSrc={logoSrc}
            />
            <p className={styles.mission}>
              Homeokriti blends classical constitutional homeopathy with calm,
              unhurried clinical care—restoring root-cause balance naturally for
              individuals and families without steroidal side effects.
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
                  <p className={styles.hoursLabel}>Monday &ndash; Saturday</p>
                  <p>10:00 AM &ndash; 2:00 PM &bull; 4:30 PM &ndash; 7:30 PM</p>
                </div>
              </div>

              <div className={styles.hoursRow}>
                <span className={styles.hoursIcon} aria-hidden="true">
                  <VideoIcon size={16} />
                </span>
                <div>
                  <p className={styles.hoursLabel}>Sunday Telehealth</p>
                  <p>Pre-booked online video consultations</p>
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
              <p>{CLINIC_CONFIG.address.fullDisplay}</p>
            </div>

            <div className={styles.contactRow}>
              <span className={styles.contactIcon} aria-hidden="true">
                <PhoneIcon size={18} />
              </span>
              <p>{CLINIC_CONFIG.phoneDisplay}</p>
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
            stories on Homeokriti reflect constitutional homeopathic care and
            should not replace emergency medical intervention. Always seek
            immediate hospital care for acute medical emergencies.
          </p>

          <div className={styles.copyrightRow}>
            <p>&copy; 2026 Homeokriti Clinic. All rights reserved.</p>
            <p>Design System &amp; Architecture by Mohit Sharma</p>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        title="Homeokriti Clinic Directions"
        subtitle="Suite 204, Serenity Medical Plaza, Sector 18, New Delhi"
        size="sm"
        footer={
          <Button variant="primary" onClick={() => setIsMapOpen(false)}>
            Close Directions
          </Button>
        }
      >
        <AlertBanner variant="brand" title="Accessible Clinic Entrance">
          Ground-floor elevator access, dedicated patient parking behind Block B,
          and 3 minutes from Sector 18 Metro Gate 2.
        </AlertBanner>
        <p>
          Prefer remote care? Select &ldquo;Online Video Consultation&rdquo;
          during booking and sealed remedies will be dispatched via tracked
          courier within 24 hours.
        </p>
      </Modal>
    </footer>
  );
}

export default Footer;
