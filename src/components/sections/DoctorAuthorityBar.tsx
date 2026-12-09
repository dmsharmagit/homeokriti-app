/**
 * Homeokriti Sections — Above-the-Fold Doctor Authority & 3-Step Process Bar
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Displayed prominently above the fold on every /treatments/[slug] page and
 * registered inside /design-system so patients immediately see Dr. Kritika
 * Sharma's photo, PU Chandigarh BHMS qualification, and the 3-step care path.
 */
import { Fragment } from "react";
import {
  ArrowRightIcon,
  LeafIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  TruckIcon,
} from "@/components/icons";
import { Badge, ClinicalImage } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import { cn } from "@/lib/cn";
import styles from "./DoctorAuthorityBar.module.scss";

export const DEFAULT_DOCTOR_QUALIFICATION_BADGE =
  "BHMS — Panjab University, Chandigarh" as const;

const CONSULTATION_STEPS = [
  {
    id: "case-history",
    label: "1. Detailed Case History",
    icon: <StethoscopeIcon size={14} />,
  },
  {
    id: "root-cause-medicine",
    label: "2. Root-Cause Medicine",
    icon: <LeafIcon size={14} />,
  },
  {
    id: "delivery-visit",
    label: "3. Clinic Visit / Pan-India Courier Delivery",
    icon: <TruckIcon size={14} />,
  },
] as const;

export interface DoctorAuthorityBarProps {
  /** Optional condition name for subtle clinical context. */
  conditionName?: string;
  /** Lead physician name override. */
  doctorName?: string;
  /** Qualification badge text. */
  doctorQualification?: string;
  /** Portrait image URL (defaults to official doctorPortrait). */
  portraitSrc?: string;
  /** Portrait alt text. */
  portraitAlt?: string;
  className?: string;
}

export function DoctorAuthorityBar({
  conditionName,
  doctorName = CLINIC_CONFIG.leadPhysician.name,
  doctorQualification = DEFAULT_DOCTOR_QUALIFICATION_BADGE,
  portraitSrc = MEDIA_ASSETS.doctorPortrait.src,
  portraitAlt = `${CLINIC_CONFIG.leadPhysician.name} — ${DEFAULT_DOCTOR_QUALIFICATION_BADGE}`,
  className,
}: DoctorAuthorityBarProps) {
  return (
    <section
      aria-label="Lead physician authority and 3-step consultation process"
      className={cn(styles.bar, className)}
    >
      <div className={styles.doctorIdentity}>
        <div className={styles.portraitFrame}>
          <ClinicalImage
            src={portraitSrc}
            alt={portraitAlt}
            fill
            preload
            sizes="64px"
            className={styles.portraitImg}
          />
        </div>

        <div className={styles.doctorMeta}>
          <p className={styles.doctorRole}>
            {conditionName
              ? `Lead Physician • ${conditionName}`
              : CLINIC_CONFIG.leadPhysician.role}
          </p>
          <p className={styles.doctorName}>{doctorName}</p>
          <Badge
            variant="brand"
            size="sm"
            icon={<ShieldCheckIcon size={12} />}
          >
            {doctorQualification}
          </Badge>
        </div>
      </div>

      <ol
        aria-label="3-Step Consultation Process"
        className={styles.stepsStrip}
      >
        {CONSULTATION_STEPS.map((step, index) => (
          <Fragment key={step.id}>
            <li className={styles.stepItem}>
              <span className={styles.stepIcon} aria-hidden="true">
                {step.icon}
              </span>
              <span className={styles.stepText}>{step.label}</span>
            </li>
            {index < CONSULTATION_STEPS.length - 1 ? (
              <li className={styles.stepConnector} aria-hidden="true">
                <ArrowRightIcon size={14} />
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
    </section>
  );
}

export default DoctorAuthorityBar;
