/**
 * Homeokriti Sections — High-Converting Appointment CTA Banner
 * Author: Mohit Sharma
 * Date: 2026-12-04
 */
"use client";

import {
  CalendarIcon,
  ClockIcon,
  ShieldCheckIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { BotanicalBackdrop, Button, ButtonLink, Reveal } from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { cn } from "@/lib/cn";
import styles from "./ConversionCTASection.module.scss";

export interface ConversionCTASectionProps {
  /** Optional override when wiring an external booking wizard. */
  onBookConsultation?: () => void;
  /** WhatsApp consultation URL. */
  whatsAppHref?: string;
  className?: string;
}

export function ConversionCTASection({
  onBookConsultation,
  whatsAppHref = CLINIC_CONFIG.whatsAppHref,
  className,
}: ConversionCTASectionProps) {
  const booking = useOptionalBooking();

  const handleBookClick = () => {
    if (onBookConsultation) {
      onBookConsultation();
      return;
    }
    booking?.openBookingModal();
  };

  return (
    <Reveal>
      <section
        aria-labelledby="conversion-cta-heading"
        className={cn(styles.banner, className)}
      >
        <BotanicalBackdrop variant="inverse-filigree" />
        <div className={styles.inner}>
          <div className={styles.content}>
            <span className={styles.trustEyebrow}>
              <ShieldCheckIcon size={16} />
              <span>Zero Side Effects &bull; In-Clinic &amp; Video Consultations</span>
            </span>

            <h2 id="conversion-cta-heading" className={styles.title}>
              Begin Your Gentle Constitutional Healing Journey Today
            </h2>

            <p className={styles.subtitle}>
              Speak directly with{" "}
              <strong>{CLINIC_CONFIG.leadPhysician.displayTitle}</strong> for a
              comprehensive root-cause case assessment and individualized
              homeopathic remedy plan—either in-clinic at{" "}
              {CLINIC_CONFIG.address.shortDisplay} or worldwide via HD video.
            </p>

            <div className={styles.trustChips}>
              <span className={styles.trustChip}>
                <ClockIcon size={16} />
                <span>45-Min First Consultation</span>
              </span>
              <span className={styles.trustChip}>
                <VideoIcon size={16} />
                <span>NIT Faridabad &amp; Global Video</span>
              </span>
            </div>
          </div>

          <div className={styles.actionsPanel}>
            <div className={styles.panelHeader}>
              <p className={styles.panelHeading}>
                Priority Constitutional Appointment
              </p>
              <p className={styles.panelNote}>
                Open the 4-step consultation drawer or message our desk for
                immediate slot confirmation.
              </p>
            </div>

            <div className={styles.ctaButtons}>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                leadingIcon={<CalendarIcon size={18} />}
                onClick={handleBookClick}
              >
                Book Consultation
              </Button>

              <ButtonLink
                href={whatsAppHref}
                external
                variant="outline"
                size="lg"
                fullWidth
                leadingIcon={<WhatsAppIcon size={18} />}
                className={styles.whatsappLink}
              >
                Chat on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default ConversionCTASection;
