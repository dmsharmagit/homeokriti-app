/**
 * Homeokriti Disease Detail — Sticky Consultation Booking Card
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import Image from "next/image";
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { useBooking } from "@/components/sections";
import { Badge, Button, ButtonLink } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import styles from "./page.module.scss";

export interface ConditionBookingCardProps {
  conditionSlug: string;
  conditionName: string;
  category: string;
  careType?: string;
}

export function ConditionBookingCard({
  conditionSlug,
  conditionName,
  category,
  careType,
}: ConditionBookingCardProps) {
  const { openBookingModal } = useBooking();

  const whatsAppHref = `${CLINIC_CONFIG.whatsAppHref}?text=${encodeURIComponent(
    `Hello Homeokriti Clinic, I would like to inquire about consultation for ${conditionName}.`,
  )}`;

  return (
    <aside aria-label="Book consultation" className={styles.sidebar}>
      <div className={styles.bookingCard}>
        <div className={styles.badgeRow}>
          <Badge variant="brand" size="sm">
            {category}
          </Badge>
          {careType ? (
            <Badge
              variant={
                careType === "Integrative Supportive Care"
                  ? "gold"
                  : careType === "Metabolic & Performance Program"
                    ? "accent"
                    : "success"
              }
              size="sm"
            >
              {careType}
            </Badge>
          ) : (
            <Badge variant="success" size="sm" dot>
              Slots Available
            </Badge>
          )}
        </div>

        <div>
          <h2 className={styles.bookingTitle}>
            Consult for {conditionName}
          </h2>
          <p className={styles.bookingSubtitle}>
            Get an individualized constitutional plan tailored to your triggers
            and health history.
          </p>
        </div>

        <div className={styles.doctorMini}>
          <div className={styles.doctorThumb}>
            <Image
              src={MEDIA_ASSETS.doctorPortrait.src}
              alt={CLINIC_CONFIG.leadPhysician.name}
              fill
              sizes="48px"
              className={styles.doctorThumbImage}
            />
          </div>
          <div>
            <p className={styles.doctorName}>
              {CLINIC_CONFIG.leadPhysician.name}
            </p>
            <p className={styles.doctorRole}>
              {CLINIC_CONFIG.leadPhysician.experience}
            </p>
          </div>
        </div>

        <ul className={styles.bookingPoints}>
          <li className={styles.bookingPoint}>
            <span className={styles.bookingPointIcon} aria-hidden="true">
              <ClockIcon size={16} />
            </span>
            <span>45-minute thorough constitutional case intake</span>
          </li>
          <li className={styles.bookingPoint}>
            <span className={styles.bookingPointIcon} aria-hidden="true">
              <ShieldCheckIcon size={16} />
            </span>
            <span>100% steroid-free &amp; non-habit-forming remedies</span>
          </li>
          <li className={styles.bookingPoint}>
            <span className={styles.bookingPointIcon} aria-hidden="true">
              <VideoIcon size={16} />
            </span>
            <span>In-Clinic (New Delhi) &amp; Worldwide Video Visits</span>
          </li>
          <li className={styles.bookingPoint}>
            <span className={styles.bookingPointIcon} aria-hidden="true">
              <CheckCircleIcon size={16} />
            </span>
            <span>Sealed remedies couriered directly to your home</span>
          </li>
        </ul>

        <div className={styles.bookingActions}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            leadingIcon={<CalendarIcon size={18} />}
            onClick={() => openBookingModal(conditionSlug)}
          >
            Book Consultation
          </Button>

          <ButtonLink
            href={whatsAppHref}
            external
            variant="outline"
            size="md"
            fullWidth
            leadingIcon={<WhatsAppIcon size={16} />}
            trailingIcon={<ExternalLinkIcon size={14} />}
          >
            Ask Care Desk on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </aside>
  );
}

export default ConditionBookingCard;
