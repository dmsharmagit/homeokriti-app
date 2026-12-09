/**
 * Homeokriti Sections — High-Converting Appointment CTA Banner
 * Author: Mohit Sharma
 * Date: 2026-12-08
 */
"use client";

import {
  CalendarIcon,
  ClockIcon,
  PhoneIcon,
  ShieldCheckIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { BotanicalBackdrop, Button, ButtonLink, Reveal } from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  DEFAULT_CTA_SUBTEXT,
  DEFAULT_HOME_PAGE,
  type HomePageData,
  type SiteSettingsData,
} from "@/data/siteContent";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import {
  buildConditionWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  buildTelHref,
} from "@/lib/whatsapp";
import styles from "./ConversionCTASection.module.scss";

export interface ConversionCTASectionProps {
  /** Optional override when wiring an external booking wizard. */
  onBookConsultation?: () => void;
  /** WhatsApp consultation URL. */
  whatsAppHref?: string;
  /** Optional condition name for condition-specific WhatsApp copy & analytics. */
  conditionName?: string;
  /** Optional Homepage CMS content from Sanity/fallback. */
  homePage?: HomePageData;
  /** Optional global clinic settings from Sanity/fallback. */
  siteSettings?: SiteSettingsData;
  className?: string;
}

export function ConversionCTASection({
  onBookConsultation,
  whatsAppHref,
  conditionName,
  homePage = DEFAULT_HOME_PAGE,
  siteSettings,
  className,
}: ConversionCTASectionProps) {
  const booking = useOptionalBooking();
  const resolvedWhatsAppHref = conditionName
    ? buildConditionWhatsAppUrl(conditionName, siteSettings?.whatsappNumber)
    : whatsAppHref && whatsAppHref !== CLINIC_CONFIG.whatsAppHref
      ? whatsAppHref
      : buildGeneralWhatsAppUrl(undefined, siteSettings?.whatsappNumber);
  const phoneDisplay =
    siteSettings?.phoneDisplay ?? CLINIC_CONFIG.phoneDisplay;
  const telHref = buildTelHref(siteSettings?.whatsappNumber ?? phoneDisplay);
  const ctaHeadline = homePage.ctaHeadline || DEFAULT_HOME_PAGE.ctaHeadline;
  const ctaSubtext = homePage.ctaSubtext || DEFAULT_CTA_SUBTEXT;
  const isDefaultSubtext = ctaSubtext === DEFAULT_CTA_SUBTEXT;
  const doctorDisplayTitle = siteSettings
    ? `${siteSettings.doctorName} (${siteSettings.doctorQualification})`
    : CLINIC_CONFIG.leadPhysician.displayTitle;
  const clinicAddressShort =
    siteSettings?.clinicAddressShort ?? CLINIC_CONFIG.address.shortDisplay;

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
              {ctaHeadline}
            </h2>

            <p className={styles.subtitle}>
              {isDefaultSubtext ? (
                <>
                  Speak directly with <strong>{doctorDisplayTitle}</strong> for
                  a comprehensive root-cause case assessment and individualized
                  homeopathic remedy plan&mdash;either in-clinic at{" "}
                  {clinicAddressShort} or worldwide via HD video.
                </>
              ) : (
                ctaSubtext
              )}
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
                href={resolvedWhatsAppHref}
                external
                variant="outline"
                size="lg"
                fullWidth
                leadingIcon={<WhatsAppIcon size={18} />}
                className={styles.whatsappLink}
                onClick={() =>
                  trackWhatsAppClick("conversion_cta", conditionName)
                }
              >
                Chat on WhatsApp
              </ButtonLink>

              <ButtonLink
                href={telHref}
                variant="ghost"
                size="sm"
                fullWidth
                leadingIcon={<PhoneIcon size={16} />}
                onClick={() => trackCallClick("conversion_cta")}
              >
                Call Clinic ({phoneDisplay})
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default ConversionCTASection;
