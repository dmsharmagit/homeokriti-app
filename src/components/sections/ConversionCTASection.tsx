/**
 * Homeokriti Sections — High-Converting Appointment CTA Banner
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useState } from "react";
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  AlertBanner,
  BotanicalBackdrop,
  Button,
  Input,
  Modal,
  Reveal,
  Select,
  Stepper,
  type StepperStep,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useOptionalBooking } from "./BookingContext";
import styles from "./ConversionCTASection.module.scss";

const BOOKING_STEPS: readonly StepperStep[] = [
  { id: "mode", title: "Visit Mode", description: "Clinic or video" },
  { id: "patient", title: "Details", description: "Contact info" },
  { id: "confirm", title: "Confirm", description: "Slot reserved" },
];

export interface ConversionCTASectionProps {
  /** Optional override when wiring an external booking wizard. */
  onBookConsultation?: () => void;
  /** WhatsApp consultation URL. */
  whatsAppHref?: string;
  className?: string;
}

export function ConversionCTASection({
  onBookConsultation,
  whatsAppHref = "https://wa.me/919876543210",
  className,
}: ConversionCTASectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [visitMode, setVisitMode] = useState("in-clinic");
  const [bookingStep, setBookingStep] = useState(0);
  const booking = useOptionalBooking();

  const handleBookClick = () => {
    if (onBookConsultation) {
      onBookConsultation();
      return;
    }
    if (booking) {
      booking.openBookingModal();
      return;
    }
    setBookingStep(0);
    setIsModalOpen(true);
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
              Speak directly with Dr. Aditi Sharma for a comprehensive root-cause
              case assessment and personalized homeopathic remedy plan delivered
              to your doorstep or dispensed at our clinic.
            </p>

            <div className={styles.trustChips}>
              <span className={styles.trustChip}>
                <ClockIcon size={16} />
                <span>45-Min First Consultation</span>
              </span>
              <span className={styles.trustChip}>
                <VideoIcon size={16} />
                <span>Encrypted Worldwide Video Visits</span>
              </span>
              <span className={styles.trustChip}>
                <CheckCircleIcon size={16} />
                <span>Sealed German &amp; Indian Remedies</span>
              </span>
            </div>
          </div>

          <div className={styles.actionsPanel}>
            <p className={styles.panelHeading}>
              Priority Appointment &amp; Care Desk
            </p>
            <p className={styles.panelNote}>
              Same-week slots open for skin, PCOD, migraine, hair fall, and
              chronic allergy consultations.
            </p>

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

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappLink}
              >
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  leadingIcon={<WhatsAppIcon size={18} />}
                >
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule Your Homeokriti Consultation"
        subtitle="Preview booking flow powered by Homeokriti Modal, Stepper, and form controls."
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            {bookingStep < 2 ? (
              <Button
                variant="primary"
                onClick={() => setBookingStep((prev) => prev + 1)}
              >
                Continue
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                Done
              </Button>
            )}
          </>
        }
      >
        <Stepper
          steps={BOOKING_STEPS}
          currentStep={bookingStep}
          onStepClick={setBookingStep}
        />

        {bookingStep === 0 ? (
          <div className={styles.modalForm}>
            <Select
              label="Consultation Format"
              value={visitMode}
              onChange={setVisitMode}
              leadingIcon={<StethoscopeIcon size={18} />}
              options={[
                {
                  value: "in-clinic",
                  label: "In-Clinic Visit — Main Homeokriti Center",
                  description: "Direct consultation + in-house dispensing",
                },
                {
                  value: "video",
                  label: "Online Video Consultation (Encrypted)",
                  description: "45-min call + tracked courier remedy kit",
                },
              ]}
            />
          </div>
        ) : bookingStep === 1 ? (
          <div className={styles.modalForm}>
            <Input
              label="Patient Full Name"
              placeholder="Enter full name"
              leadingIcon={<StethoscopeIcon size={18} />}
            />
            <Input
              label="WhatsApp / Mobile Number"
              type="tel"
              placeholder="+91 98765 43210"
              leadingIcon={<PhoneIcon size={18} />}
            />
          </div>
        ) : (
          <AlertBanner variant="success" title="Preview Slot Ready">
            This interactive modal demonstrates how the Booking Wizard will
            launch from ConversionCTASection &amp; MobileStickyBar in the next
            phase.
          </AlertBanner>
        )}
      </Modal>
    </Reveal>
  );
}

export default ConversionCTASection;
