/**
 * Homeokriti Sections — Multi-Step Consultation Booking Modal
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useMemo, useState } from "react";
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  PhoneIcon,
  StethoscopeIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  AlertBanner,
  Button,
  ButtonLink,
  Input,
  Modal,
  Select,
  Stepper,
  Textarea,
  type SelectOption,
  type StepperStep,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";
import styles from "./ConsultationModal.module.scss";

const BOOKING_STEPS: readonly StepperStep[] = [
  { id: "visit-mode", title: "Visit & Focus", description: "Mode & concern" },
  { id: "patient-info", title: "Patient Info", description: "Contact details" },
  { id: "confirmation", title: "Request Ready", description: "Desk follow-up" },
];

const VISIT_MODE_OPTIONS: readonly SelectOption[] = [
  {
    value: "in-clinic",
    label: "In-Clinic Visit — New Delhi Center",
    description: "45-min face-to-face consultation + in-house dispensing",
  },
  {
    value: "video",
    label: "Online Video Consultation (Encrypted)",
    description: "45-min HD call + tracked remedy courier worldwide",
  },
];

const SLOT_WINDOW_OPTIONS: readonly SelectOption[] = [
  {
    value: "morning",
    label: "Morning Slot (10:00 AM – 2:00 PM)",
    description: "Monday – Saturday",
  },
  {
    value: "evening",
    label: "Evening Slot (4:30 PM – 7:30 PM)",
    description: "Monday – Saturday",
  },
  {
    value: "sunday-video",
    label: "Sunday Telehealth Slot",
    description: "Pre-booked online video visits",
  },
];

export interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional condition slug or label pre-selected from a disease page. */
  initialCondition?: string;
}

export function ConsultationModal({
  isOpen,
  onClose,
  initialCondition = "general-constitutional",
}: ConsultationModalProps) {
  const [step, setStep] = useState(0);
  const [visitMode, setVisitMode] = useState("in-clinic");
  const [condition, setCondition] = useState(initialCondition);
  const [slotWindow, setSlotWindow] = useState("morning");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [validationError, setValidationError] = useState("");

  const conditionOptions: readonly SelectOption[] = useMemo(
    () => [
      {
        value: "general-constitutional",
        label: "General Constitutional Evaluation",
        description: "Full multi-system wellness & immunity intake",
      },
      ...DISEASES.map((disease) => ({
        value: disease.slug,
        label: disease.name,
        description: disease.category,
      })),
    ],
    [],
  );

  const selectedConditionLabel = useMemo(() => {
    const match = conditionOptions.find((opt) => opt.value === condition);
    return match?.label ?? "General Constitutional Evaluation";
  }, [condition, conditionOptions]);

  const selectedSlotLabel =
    SLOT_WINDOW_OPTIONS.find((opt) => opt.value === slotWindow)?.label ??
    "Morning Slot";

  const handleClose = () => {
    setValidationError("");
    setStep(0);
    onClose();
  };

  const handleNext = () => {
    if (step === 1) {
      if (!patientName.trim() || phone.trim().length < 7) {
        setValidationError(
          "Please enter your full name and a valid WhatsApp/mobile number so our desk can confirm your slot.",
        );
        return;
      }
    }
    setValidationError("");
    setStep((prev) => Math.min(2, prev + 1));
  };

  const whatsAppPrefillHref = useMemo(() => {
    const text = `Hello Homeokriti Clinic, I would like to book a ${visitMode === "video" ? "Video" : "In-Clinic"} consultation for ${selectedConditionLabel}. Name: ${patientName || "Patient"}, Preferred Slot: ${selectedSlotLabel}.`;
    return `${CLINIC_CONFIG.whatsAppHref}?text=${encodeURIComponent(text)}`;
  }, [visitMode, selectedConditionLabel, patientName, selectedSlotLabel]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Schedule Your Homeokriti Consultation"
      subtitle={`45-minute classical constitutional evaluation with ${CLINIC_CONFIG.leadPhysician.name}.`}
      size="md"
      footer={
        <div className={styles.footerGroup}>
          {step > 0 && step < 2 ? (
            <Button
              variant="ghost"
              onClick={() => {
                setValidationError("");
                setStep((prev) => Math.max(0, prev - 1));
              }}
            >
              Back
            </Button>
          ) : (
            <Button variant="ghost" onClick={handleClose}>
              {step === 2 ? "Close" : "Cancel"}
            </Button>
          )}

          {step < 2 ? (
            <Button
              variant="primary"
              leadingIcon={<CalendarIcon size={16} />}
              onClick={handleNext}
            >
              {step === 0 ? "Continue to Patient Info" : "Request Appointment"}
            </Button>
          ) : (
            <ButtonLink
              href={whatsAppPrefillHref}
              external
              variant="primary"
              leadingIcon={<WhatsAppIcon size={16} />}
            >
              Confirm Instantly via WhatsApp
            </ButtonLink>
          )}
        </div>
      }
    >
      <Stepper
        steps={BOOKING_STEPS}
        currentStep={step}
        onStepClick={(target) => {
          if (target < step) {
            setValidationError("");
            setStep(target);
          }
        }}
      />

      {step === 0 ? (
        <div className={styles.stepBody}>
          <Select
            label="Consultation Format"
            required
            options={VISIT_MODE_OPTIONS}
            value={visitMode}
            onChange={setVisitMode}
            leadingIcon={<StethoscopeIcon size={18} />}
          />

          <Select
            label="Primary Condition / Concern"
            required
            options={conditionOptions}
            value={condition}
            onChange={setCondition}
            leadingIcon={<CheckCircleIcon size={18} />}
          />

          <Select
            label="Preferred Time Window"
            options={SLOT_WINDOW_OPTIONS}
            value={slotWindow}
            onChange={setSlotWindow}
            leadingIcon={<ClockIcon size={18} />}
          />
        </div>
      ) : step === 1 ? (
        <div className={styles.stepBody}>
          {validationError ? (
            <AlertBanner variant="error" title="Required Information">
              {validationError}
            </AlertBanner>
          ) : null}

          <div className={styles.fieldGrid}>
            <Input
              label="Patient Full Name"
              required
              placeholder="e.g., Ananya Verma"
              value={patientName}
              onChange={(event) => setPatientName(event.target.value)}
              leadingIcon={<StethoscopeIcon size={18} />}
            />

            <Input
              label="WhatsApp / Mobile Number"
              required
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              leadingIcon={<PhoneIcon size={18} />}
            />
          </div>

          <Textarea
            label="Brief Symptom History & Duration (Optional)"
            placeholder="Share main symptoms, duration, and any current medications..."
            value={chiefComplaint}
            onChange={(event) => setChiefComplaint(event.target.value)}
            showCount
            maxLength={320}
            helperText="Protected under strict medical confidentiality."
          />
        </div>
      ) : (
        <div className={styles.stepBody}>
          <AlertBanner variant="success" title="Consultation Request Prepared">
            Your priority consultation brief is ready for{" "}
            <strong>{patientName}</strong>. Tap below to send directly to our
            clinic desk on WhatsApp or call {CLINIC_CONFIG.phoneDisplay}.
          </AlertBanner>

          <div className={styles.summaryCard}>
            <p className={styles.summaryTitle}>Appointment Request Summary</p>
            <div className={styles.summaryList}>
              <div className={styles.summaryRow}>
                <span>Format</span>
                <span className={styles.summaryValue}>
                  {visitMode === "video"
                    ? "Online Video Consultation"
                    : "In-Clinic Visit (New Delhi)"}
                </span>
              </div>
              <div className={styles.summaryRow}>
                <span>Condition Focus</span>
                <span className={styles.summaryValue}>
                  {selectedConditionLabel}
                </span>
              </div>
              <div className={styles.summaryRow}>
                <span>Preferred Window</span>
                <span className={styles.summaryValue}>{selectedSlotLabel}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Contact Number</span>
                <span className={styles.summaryValue}>{phone}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ConsultationModal;
