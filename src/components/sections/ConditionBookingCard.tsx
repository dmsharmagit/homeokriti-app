/**
 * Homeokriti Sections — Sticky Condition Consultation Booking Card
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * Shared sidebar booking card displaying Dr. Kritika Sharma's credentials,
 * care highlights, and 1-click triggers into the global 4-step booking drawer.
 */
"use client";

import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  AlertBanner,
  Badge,
  Button,
  ButtonLink,
  ClinicalImage,
  ProofNearCta,
} from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  badgeVariantForCareType,
  type CareType,
} from "@/data/diseaseTypes";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import {
  PATIENT_STORIES,
  type PatientTestimonial,
} from "@/data/testimonials";
import { trackCallClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  CONSULTATION_ONLY_DISCLAIMER,
  getOnlineConsultationFee,
  IN_CLINIC_MODE_DISPLAY,
} from "@/lib/slots";
import { buildConditionWhatsAppUrl, buildTelHref } from "@/lib/whatsapp";

export interface ConditionBookingCardProps {
  conditionSlug: string;
  conditionName: string;
  category: string;
  careType?: CareType;
  /** Optional condition-matched patient testimonial for ProofNearCta. */
  relatedStory?: PatientTestimonial;
  /** Optional WhatsApp number override from Sanity siteSettings. */
  whatsAppDigits?: string;
  /** Optional phone display override from Sanity siteSettings. */
  phoneDisplay?: string;
  /** Optional click handler override for standalone previews. */
  onBookCondition?: (slug: string) => void;
}

export function ConditionBookingCard({
  conditionSlug,
  conditionName,
  category,
  careType,
  relatedStory,
  whatsAppDigits,
  phoneDisplay = CLINIC_CONFIG.phoneDisplay,
  onBookCondition,
}: ConditionBookingCardProps) {
  const booking = useOptionalBooking();
  const onlineFeeInr = getOnlineConsultationFee();

  const handleBook = () => {
    if (onBookCondition) {
      onBookCondition(conditionSlug);
      return;
    }
    booking?.openBookingModal(conditionSlug);
  };

  const whatsAppHref = buildConditionWhatsAppUrl(conditionName, whatsAppDigits);
  const telHref = buildTelHref(whatsAppDigits ?? phoneDisplay);
  const resolvedStory =
    relatedStory ??
    PATIENT_STORIES.find((item) => item.featuredSpotlight) ??
    PATIENT_STORIES[0];

  return (
    <aside aria-label="Book consultation" className="hk-detail-sidebar">
      <div className="hk-booking-card">
        <div className="hk-eyebrow-row">
          <Badge variant="brand" size="sm">
            {category}
          </Badge>
          {careType ? (
            <Badge variant={badgeVariantForCareType(careType)} size="sm">
              {careType}
            </Badge>
          ) : (
            <Badge variant="success" size="sm" dot>
              Slots Available
            </Badge>
          )}
        </div>

        <div>
          <h2 className="hk-booking-title">Consult for {conditionName}</h2>
          <p className="hk-booking-subtitle">
            Get an individualized constitutional plan tailored to your triggers,
            medical reports, and sensitivity profile.
          </p>
        </div>

        <div className="hk-doctor-mini">
          <div className="hk-doctor-thumb">
            <ClinicalImage
              src={MEDIA_ASSETS.doctorPortrait.src}
              alt={`${CLINIC_CONFIG.leadPhysician.name}, ${CLINIC_CONFIG.leadPhysician.credential}`}
              fill
              sizes="48px"
              className="hk-doctor-thumb-img"
            />
          </div>
          <div>
            <p className="hk-doctor-mini-name">
              {CLINIC_CONFIG.leadPhysician.name}
            </p>
            <p className="hk-doctor-mini-role">
              {CLINIC_CONFIG.leadPhysician.credential}
            </p>
          </div>
        </div>

        <ul className="hk-booking-points">
          <li className="hk-booking-point">
            <span className="hk-booking-point-icon" aria-hidden="true">
              <MapPinIcon size={16} />
            </span>
            <span>{IN_CLINIC_MODE_DISPLAY}</span>
          </li>
          <li className="hk-booking-point">
            <span className="hk-booking-point-icon" aria-hidden="true">
              <VideoIcon size={16} />
            </span>
            <span>
              Online Video Consultation (India):{" "}
              <strong>₹{onlineFeeInr}</strong>
            </span>
          </li>
          <li className="hk-booking-point">
            <span className="hk-booking-point-icon" aria-hidden="true">
              <ClockIcon size={16} />
            </span>
            <span>45-minute thorough constitutional case intake</span>
          </li>
          <li className="hk-booking-point">
            <span className="hk-booking-point-icon" aria-hidden="true">
              <ShieldCheckIcon size={16} />
            </span>
            <span>100% steroid-free &amp; non-habit-forming remedies</span>
          </li>
          <li className="hk-booking-point">
            <span className="hk-booking-point-icon" aria-hidden="true">
              <CheckCircleIcon size={16} />
            </span>
            <span>Sealed remedies dispensed or couriered nationwide</span>
          </li>
        </ul>

        <AlertBanner variant="info">{CONSULTATION_ONLY_DISCLAIMER}</AlertBanner>

        <div className="hk-booking-actions">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            leadingIcon={<CalendarIcon size={18} />}
            onClick={handleBook}
          >
            Book Consultation
          </Button>

          <ButtonLink
            href={whatsAppHref}
            external
            variant="outline"
            size="md"
            fullWidth
            leadingIcon={<WhatsAppIcon size={18} />}
            trailingIcon={<ExternalLinkIcon size={14} />}
            onClick={() =>
              trackWhatsAppClick("condition_booking_card", conditionName)
            }
          >
            Chat on WhatsApp
          </ButtonLink>

          <ProofNearCta story={resolvedStory} compact />

          <ButtonLink
            href={telHref}
            variant="ghost"
            size="sm"
            fullWidth
            leadingIcon={<PhoneIcon size={16} />}
            onClick={() => trackCallClick("condition_booking_card")}
          >
            Call Clinic ({phoneDisplay})
          </ButtonLink>
        </div>
      </div>
    </aside>
  );
}

export default ConditionBookingCard;
