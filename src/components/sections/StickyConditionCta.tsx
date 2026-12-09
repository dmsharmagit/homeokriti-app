/**
 * Homeokriti Sections — Sticky Condition "Consult on WhatsApp" Conversion Bar
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Rendered on every /treatments/[slug] detail page so patients always have a
 * high-contrast WhatsApp-first CTA with condition-specific pre-filled copy
 * without overlapping the global MobileStickyBar.
 */
"use client";

import {
  CalendarIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Button, ButtonLink } from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { buildConditionWhatsAppUrl, buildTelHref } from "@/lib/whatsapp";
import styles from "./StickyConditionCta.module.scss";

export interface StickyConditionCtaProps {
  conditionSlug: string;
  conditionName: string;
  whatsAppDigits?: string;
  phoneDisplay?: string;
  /** Optional click handler override for standalone previews. */
  onBookCondition?: (slug: string) => void;
  /** Renders inline preview frame for /design-system verification. */
  preview?: boolean;
  className?: string;
}

export function StickyConditionCta({
  conditionSlug,
  conditionName,
  whatsAppDigits,
  phoneDisplay,
  onBookCondition,
  preview = false,
  className,
}: StickyConditionCtaProps) {
  const booking = useOptionalBooking();
  const whatsAppHref = buildConditionWhatsAppUrl(conditionName, whatsAppDigits);
  const telHref = buildTelHref(phoneDisplay ?? whatsAppDigits);

  const handleBookClick = () => {
    if (onBookCondition) {
      onBookCondition(conditionSlug);
      return;
    }
    booking?.openBookingModal(conditionSlug);
  };

  const bar = (
    <div
      role="region"
      aria-label={`Consult on WhatsApp for ${conditionName}`}
      className={cn(styles.bar, !preview && styles.fixedViewport, className)}
    >
      <div className={styles.metaRow}>
        <span className={styles.conditionTitle}>{conditionName}</span>
        <span className={styles.doctorNote}>
          <ShieldCheckIcon size={12} />
          <span>{CLINIC_CONFIG.leadPhysician.name} &bull; Steroid-Free</span>
        </span>
      </div>

      <div className={styles.actionsRow}>
        <ButtonLink
          href={whatsAppHref}
          external
          variant="primary"
          size="md"
          fullWidth
          leadingIcon={<WhatsAppIcon size={18} />}
          className={styles.whatsappSlot}
          onClick={() =>
            trackWhatsAppClick("sticky_condition_bar", conditionName)
          }
        >
          Consult on WhatsApp
        </ButtonLink>

        <Button
          variant="outline"
          size="md"
          leadingIcon={<CalendarIcon size={16} />}
          className={styles.bookSlot}
          onClick={handleBookClick}
        >
          Book Slot
        </Button>

        <a
          href={telHref}
          aria-label={`Call Homeokriti clinic about ${conditionName}`}
          className={styles.callLink}
          onClick={() => trackCallClick("sticky_condition_bar")}
        >
          <PhoneIcon size={18} />
        </a>
      </div>
    </div>
  );

  if (!preview) {
    return bar;
  }

  return (
    <div className={styles.previewFrame}>
      <div className={styles.previewHeader}>
        <span>Sticky Condition WhatsApp Bar</span>
        <span>Condition-Specific Pre-Filled Copy</span>
      </div>
      <div className={styles.previewScreen}>
        High-contrast WhatsApp-first bar pinned cleanly on{" "}
        <code>/treatments/[slug]</code> without colliding with{" "}
        <code>MobileStickyBar</code>.
      </div>
      {bar}
    </div>
  );
}

export default StickyConditionCta;
