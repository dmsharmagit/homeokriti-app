/**
 * Homeokriti Sections — Interactive Consultation Booking Drawer (`BookingModal` / `ConsultationModal`)
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Connected to live /api/appointments/slots and POST /api/appointments APIs
 * with clear In-Clinic vs Online Video (India) mode selection, unified slot
 * availability across both modes, conditional Medicine Courier Delivery Address
 * validation, zero-fee dynamic NPCI UPI QR + UTR / WhatsApp screenshot
 * confirmation, Google Calendar / .ics export, and WhatsApp address correction.
 */
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ActivityIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  DownloadIcon,
  EditIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
  QrCodeIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  TruckIcon,
  UserIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  AlertBanner,
  Badge,
  Button,
  ButtonLink,
  CourierAddressForm,
  EMPTY_COURIER_ADDRESS,
  Input,
  Modal,
  ProofNearCta,
  Select,
  Skeleton,
  Stepper,
  Textarea,
  UpiQrPaymentCard,
  composeDeliveryAddressLine,
  validateCourierAddress,
  type CourierAddressErrors,
  type CourierAddressValue,
  type SelectOption,
  type StepperStep,
} from "@/components/ui";
import {
  inferConsultationType,
  type BookingVisitMode,
  type ConsultationType,
} from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";
import type { DiseaseCondition } from "@/data/diseaseTypes";
import type { SiteSettingsData } from "@/data/siteContent";
import { trackBookingEvent, trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { estimateCourierByPincode } from "@/lib/courierEstimator";
import {
  addDaysToIsoDate,
  buildAddressCorrectionWhatsAppUrl,
  buildInternationalWhatsAppUrl,
  buildPaymentScreenshotWhatsAppUrl,
  CONSULTATION_ONLY_DISCLAIMER,
  formatCourierAddress,
  formatReadableDate,
  getClinicUpiConfig,
  getOnlineConsultationFee,
  getTodayIstDateString,
  IN_CLINIC_MODE_DISPLAY,
  normalizeIndianPhone,
  normalizeIndianPincode,
  normalizeUtrNumber,
  type SlotAvailabilityItem,
} from "@/lib/slots";
import {
  saveBrowserDemoAppointment,
  type AppointmentRecord,
} from "@/lib/supabase";
import styles from "./ConsultationModal.module.scss";

const VIDEO_FEE_INR = getOnlineConsultationFee();

const IN_CLINIC_BOOKING_STEPS: readonly StepperStep[] = [
  { id: "mode", title: "Consultation Mode", description: "In-Clinic · Faridabad" },
  { id: "schedule", title: "Date & Time Slot", description: "Unified calendar" },
  { id: "patient", title: "Patient Details", description: "Contact & concern" },
  { id: "confirm", title: "Confirmed", description: "NIT, Faridabad" },
];

const CONSULTATION_TYPE_OPTIONS: readonly SelectOption[] = [
  {
    value: "constitutional-intake",
    label: "Classical Constitutional Case-Taking",
    description:
      "45–60 min chronic, autoimmune, dermatology, allergy & mental wellness evaluation",
  },
  {
    value: "integrative-supportive",
    label: "Integrative Supportive Care",
    description:
      "Safe constitutional co-management alongside oncology, diabetes, or cardiac medications",
  },
  {
    value: "pediatric-hormonal",
    label: "Women's Hormonal & Pediatric Wellness",
    description:
      "PCOD/PCOS, thyroid, adolescent height/growth, and gentle child immunity support",
  },
  {
    value: "metabolic-performance",
    label: "Metabolic, Weight & Dope-Free Sports Care",
    description:
      "Natural weight balance, stamina recovery, and WADA-clean athletic injury care",
  },
];

const GENDER_OPTIONS: readonly SelectOption[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

const BASE_CONDITION_OPTION: SelectOption = {
  value: "general-constitutional",
  label: "General Constitutional Evaluation",
  description: "Full multi-system immunity & wellness intake",
};

function buildConditionOptions(
  diseases: readonly DiseaseCondition[],
): SelectOption[] {
  return [
    BASE_CONDITION_OPTION,
    ...diseases.map((disease) => ({
      value: disease.slug,
      label: disease.name,
      description: `${disease.category} • ${disease.careType}`,
    })),
  ];
}

const SLOT_SKELETON_ITEMS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

interface SlotsApiPayload {
  date: string;
  isSunday: boolean;
  slots: SlotAvailabilityItem[];
  bookedCount: number;
  availableCount: number;
  storageMode: "supabase" | "demo";
  error?: string;
}

interface ConfirmedBookingState {
  bookingReference: string;
  meetLink: string | null;
  whatsAppUrl: string;
  googleCalendarUrl: string;
  icsContent: string;
  calendarSource: "google-calendar" | "local-fallback";
  storageMode: "supabase" | "demo";
  appointment: AppointmentRecord;
}

const emptySubscribe = () => () => {};

function useClientTodayIst(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => getTodayIstDateString(),
    () => "",
  );
}

interface ConsultationModalFooterProps {
  step: number;
  visitMode: BookingVisitMode;
  feeInr: number;
  confirmedStepIndex: number;
  isSubmitting: boolean;
  confirmedBooking: ConfirmedBookingState | null;
  selectedDisease?: DiseaseCondition;
  onBack: () => void;
  onClose: () => void;
  onNext: () => void;
}

function ConsultationModalFooter({
  step,
  visitMode,
  feeInr,
  confirmedStepIndex,
  isSubmitting,
  confirmedBooking,
  selectedDisease,
  onBack,
  onClose,
  onNext,
}: ConsultationModalFooterProps) {
  const isConfirmedStep = step === confirmedStepIndex;
  const isPaymentStep = visitMode === "video" && step === 3;
  const isFinalActionStep =
    (visitMode === "in-clinic" && step === 2) || isPaymentStep;

  const primaryLabel =
    step === 0
      ? "Choose Date & Time Slot"
      : step === 1
        ? "Continue to Patient Details"
        : step === 2
          ? visitMode === "video"
            ? `Proceed to ₹${feeInr} UPI QR`
            : isSubmitting
              ? "Confirming Slot..."
              : "Confirm Appointment"
          : isSubmitting
            ? "Locking Slot & Confirming..."
            : "Confirm Video Slot";

  return (
    <div className={styles.footerStack}>
      <div className={styles.footerGroup}>
        {step > 0 && !isConfirmedStep ? (
          <Button variant="ghost" disabled={isSubmitting} onClick={onBack}>
            Back
          </Button>
        ) : (
          <Button variant="ghost" onClick={onClose}>
            {isConfirmedStep ? "Done & Close" : "Cancel"}
          </Button>
        )}

        {!isConfirmedStep ? (
          <Button
            variant="primary"
            isLoading={isFinalActionStep && isSubmitting}
            leadingIcon={
              isPaymentStep ? <QrCodeIcon size={16} /> : <CalendarIcon size={16} />
            }
            onClick={onNext}
          >
            {primaryLabel}
          </Button>
        ) : confirmedBooking ? (
          <ButtonLink
            href={confirmedBooking.whatsAppUrl}
            external
            variant="primary"
            leadingIcon={<WhatsAppIcon size={16} />}
            onClick={() =>
              trackWhatsAppClick(
                "booking_modal_confirmation",
                confirmedBooking.appointment.concern_name,
              )
            }
          >
            Send Confirmation on WhatsApp
          </ButtonLink>
        ) : null}
      </div>

      {!isConfirmedStep ? (
        <ProofNearCta disease={selectedDisease} compact />
      ) : null}
    </div>
  );
}

interface ModeSelectionStepProps {
  visitMode: BookingVisitMode;
  feeInr: number;
  doctorName: string;
  condition: string;
  conditionOptions: readonly SelectOption[];
  consultationType: ConsultationType;
  selectedDisease: DiseaseCondition | undefined;
  onVisitModeChange: (nextMode: BookingVisitMode) => void;
  onConditionChange: (nextSlug: string) => void;
  onConsultationTypeChange: (nextType: ConsultationType) => void;
}

function ModeSelectionStep({
  visitMode,
  feeInr,
  doctorName,
  condition,
  conditionOptions,
  consultationType,
  selectedDisease,
  onVisitModeChange,
  onConditionChange,
  onConsultationTypeChange,
}: ModeSelectionStepProps) {
  return (
    <div className={styles.stepBody}>
      <p className={styles.modeSectionLabel}>
        1. Choose Your Consultation Mode
      </p>

      <div
        className={styles.modeCardGrid}
        role="radiogroup"
        aria-label="Consultation mode"
      >
        <button
          type="button"
          role="radio"
          aria-checked={visitMode === "in-clinic"}
          onClick={() => onVisitModeChange("in-clinic")}
          className={cn(
            styles.modeCard,
            visitMode === "in-clinic" && styles.modeCardSelected,
          )}
        >
          <div className={styles.modeCardTop}>
            <span className={styles.modeCardIcon} aria-hidden="true">
              <MapPinIcon size={18} />
            </span>
            <Badge variant="brand" size="sm">
              NIT, Faridabad
            </Badge>
          </div>
          <div>
            <h3 className={styles.modeCardTitle}>In-Clinic Visit</h3>
            <p className={styles.modeCardSub}>{IN_CLINIC_MODE_DISPLAY}</p>
          </div>
          <p className={styles.modeCardDesc}>
            Face-to-face constitutional evaluation with {doctorName} &amp; direct
            clinic remedy dispensing.
          </p>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={visitMode === "video"}
          onClick={() => onVisitModeChange("video")}
          className={cn(
            styles.modeCard,
            visitMode === "video" && styles.modeCardSelected,
          )}
        >
          <div className={styles.modeCardTop}>
            <span className={styles.modeCardIcon} aria-hidden="true">
              <VideoIcon size={18} />
            </span>
            <Badge variant="info" size="sm">
              ₹{feeInr} &bull; Advance UPI
            </Badge>
          </div>
          <div>
            <h3 className={styles.modeCardTitle}>
              Online Video Consultation (India)
            </h3>
            <p className={styles.modeCardSub}>
              ₹{feeInr} Consultation &bull; Advance UPI Payment &bull; Medicines
              Couriered to Doorstep
            </p>
          </div>
          <p className={styles.modeCardDesc}>
            HD Google Meet consultation across India. Sealed medicines couriered
            to your doorstep.
          </p>
        </button>
      </div>

      <AlertBanner variant="info">{CONSULTATION_ONLY_DISCLAIMER}</AlertBanner>

      <Select
        label="Primary Health Concern / Condition"
        required
        options={conditionOptions}
        value={condition}
        onChange={onConditionChange}
        leadingIcon={<CheckCircleIcon size={18} />}
      />

      <Select
        label="Consultation Care Program"
        required
        options={CONSULTATION_TYPE_OPTIONS}
        value={consultationType}
        onChange={(val) => onConsultationTypeChange(val as ConsultationType)}
        leadingIcon={<ActivityIcon size={18} />}
      />

      {selectedDisease ? (
        <AlertBanner variant="brand" title={selectedDisease.name}>
          Auto-selected <strong>{selectedDisease.careType}</strong> under{" "}
          {selectedDisease.pillar}. Estimated timeline:{" "}
          {selectedDisease.estimatedTimeline}
        </AlertBanner>
      ) : (
        <AlertBanner variant="info" title="Unified Doctor Calendar">
          Both In-Clinic Visits and Online Video Consultations share Dr.
          Kritika&apos;s exact real-time slot pool to guarantee zero
          double-booking.
        </AlertBanner>
      )}
    </div>
  );
}

interface ScheduleSlotsStepProps {
  validationError: string;
  visitMode: BookingVisitMode;
  feeInr: number;
  todayIst: string;
  tomorrowIst: string;
  appointmentDate: string;
  isSundayDate: boolean;
  slotsLoading: boolean;
  slotsError: string;
  availableCount: number;
  morningSlots: readonly SlotAvailabilityItem[];
  eveningSlots: readonly SlotAvailabilityItem[];
  selectedSlot: string;
  onDateChange: (nextDate: string) => void;
  onTriggerRefresh: () => void;
  onSlotSelect: (timeSlot: string) => void;
}

function ScheduleSlotsStep({
  validationError,
  visitMode,
  feeInr,
  todayIst,
  tomorrowIst,
  appointmentDate,
  isSundayDate,
  slotsLoading,
  slotsError,
  availableCount,
  morningSlots,
  eveningSlots,
  selectedSlot,
  onDateChange,
  onTriggerRefresh,
  onSlotSelect,
}: ScheduleSlotsStepProps) {
  return (
    <div className={styles.stepBody}>
      <div className={styles.selectionPill}>
        <span className={styles.selectionPillTitle}>
          {visitMode === "video" ? (
            <VideoIcon size={14} />
          ) : (
            <MapPinIcon size={14} />
          )}
          <span>
            {visitMode === "video"
              ? "Online Video Consultation (India)"
              : IN_CLINIC_MODE_DISPLAY}
          </span>
        </span>
        <span className={styles.pillBadges}>
          {visitMode === "video" ? (
            <>
              <Badge variant="brand" size="sm">
                ₹{feeInr}
              </Badge>
              <Badge variant="info" size="sm">
                Advance UPI
              </Badge>
            </>
          ) : (
            <Badge variant="brand" size="sm">
              NIT, Faridabad
            </Badge>
          )}
        </span>
      </div>

      {validationError ? (
        <AlertBanner variant="error" title="Selection Needed">
          {validationError}
        </AlertBanner>
      ) : null}

      <div className={styles.dateBar}>
        <Input
          label="Appointment Date"
          required
          type="date"
          min={todayIst || undefined}
          value={appointmentDate}
          onChange={(event) => onDateChange(event.target.value)}
          leadingIcon={<CalendarIcon size={18} />}
          helperText={`Clinic Hours: ${CLINIC_CONFIG.hours.clinicDays} (${CLINIC_CONFIG.hours.clinicTimes})`}
        />

        {todayIst && tomorrowIst ? (
          <div className={styles.quickDateRow}>
            <Button
              variant={appointmentDate === todayIst ? "primary" : "outline"}
              size="sm"
              onClick={() => onDateChange(todayIst)}
            >
              Today ({formatReadableDate(todayIst)})
            </Button>
            <Button
              variant={appointmentDate === tomorrowIst ? "primary" : "outline"}
              size="sm"
              onClick={() => onDateChange(tomorrowIst)}
            >
              Tomorrow ({formatReadableDate(tomorrowIst)})
            </Button>
          </div>
        ) : null}
      </div>

      {isSundayDate ? (
        <AlertBanner variant="info" title="Sunday Telehealth Schedule">
          On Sundays, Dr. Kritika Sharma primarily conducts pre-booked online
          video consultations.
        </AlertBanner>
      ) : null}

      <div className={styles.slotSection}>
        <div className={styles.slotHeader}>
          <div className={styles.slotHeaderLeft}>
            <ClockIcon size={16} />
            <span>
              Available Slots &bull; {formatReadableDate(appointmentDate)}
            </span>
          </div>
          <div className={styles.quickDateRow}>
            {!slotsLoading && !slotsError ? (
              <Badge
                variant={availableCount > 0 ? "success" : "warning"}
                size="sm"
                dot
              >
                {availableCount} Open
              </Badge>
            ) : null}
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={<RefreshCwIcon size={14} />}
              onClick={onTriggerRefresh}
            >
              Refresh
            </Button>
          </div>
        </div>

        {availableCount > 0 && !slotsLoading && !slotsError ? (
          <p className={styles.unifiedNote}>
            Unified slot pool: In-Clinic visits and Online Video consultations
            share these exact timings—booking either locks the slot for both.
          </p>
        ) : null}

        {slotsError ? (
          <AlertBanner
            variant="error"
            title="Could Not Load Slots"
            action={
              <Button variant="outline" size="sm" onClick={onTriggerRefresh}>
                Retry
              </Button>
            }
          >
            {slotsError}
          </AlertBanner>
        ) : slotsLoading ? (
          <div
            className={styles.slotSkeletonGrid}
            aria-label="Loading time slots"
          >
            {SLOT_SKELETON_ITEMS.map((item) => (
              <Skeleton
                key={`slot-skeleton-${item}`}
                variant="rectangular"
                className={styles.slotSkeletonItem}
              />
            ))}
          </div>
        ) : (
          <>
            <div className={styles.slotGroup}>
              <p className={styles.slotGroupLabel}>
                Morning Session (10:00 AM &ndash; 2:00 PM)
              </p>
              <div
                className={styles.slotGrid}
                role="radiogroup"
                aria-label="Morning consultation slots"
              >
                {morningSlots.map((slot) => {
                  const isSelected = selectedSlot === slot.timeSlot;
                  return (
                    <button
                      key={slot.timeSlot}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={slot.unavailable}
                      onClick={() => onSlotSelect(slot.timeSlot)}
                      className={cn(
                        styles.slotButton,
                        isSelected && styles.slotSelected,
                      )}
                    >
                      <span>{slot.timeSlot}</span>
                      {slot.unavailable ? (
                        <span className={styles.slotSubtext}>Booked</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.slotGroup}>
              <p className={styles.slotGroupLabel}>
                Evening Session (4:30 PM &ndash; 7:30 PM)
              </p>
              <div
                className={styles.slotGrid}
                role="radiogroup"
                aria-label="Evening consultation slots"
              >
                {eveningSlots.map((slot) => {
                  const isSelected = selectedSlot === slot.timeSlot;
                  return (
                    <button
                      key={slot.timeSlot}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={slot.unavailable}
                      onClick={() => onSlotSelect(slot.timeSlot)}
                      className={cn(
                        styles.slotButton,
                        isSelected && styles.slotSelected,
                      )}
                    >
                      <span>{slot.timeSlot}</span>
                      {slot.unavailable ? (
                        <span className={styles.slotSubtext}>Booked</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface PatientDetailsStepProps {
  appointmentDate: string;
  selectedSlot: string;
  visitMode: BookingVisitMode;
  feeInr: number;
  validationError: string;
  submitError: string;
  isConflictError: boolean;
  patientName: string;
  phone: string;
  alternatePhone: string;
  patientAge: string;
  patientGender: string;
  condition: string;
  conditionOptions: readonly SelectOption[];
  chiefComplaint: string;
  courierAddress: CourierAddressValue;
  courierErrors: CourierAddressErrors;
  onPickAnotherSlot: () => void;
  onPatientNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onAlternatePhoneChange: (value: string) => void;
  onPatientAgeChange: (value: string) => void;
  onPatientGenderChange: (value: string) => void;
  onConditionChange: (value: string) => void;
  onChiefComplaintChange: (value: string) => void;
  onCourierAddressChange: (next: CourierAddressValue) => void;
}

function PatientDetailsStep({
  appointmentDate,
  selectedSlot,
  visitMode,
  feeInr,
  validationError,
  submitError,
  isConflictError,
  patientName,
  phone,
  alternatePhone,
  patientAge,
  patientGender,
  condition,
  conditionOptions,
  chiefComplaint,
  courierAddress,
  courierErrors,
  onPickAnotherSlot,
  onPatientNameChange,
  onPhoneChange,
  onAlternatePhoneChange,
  onPatientAgeChange,
  onPatientGenderChange,
  onConditionChange,
  onChiefComplaintChange,
  onCourierAddressChange,
}: PatientDetailsStepProps) {
  return (
    <div className={styles.stepBody}>
      <div className={styles.selectionPill}>
        <span className={styles.selectionPillTitle}>
          <CalendarIcon size={14} />
          <span>
            {formatReadableDate(appointmentDate)} &bull; {selectedSlot}
          </span>
        </span>
        <span className={styles.pillBadges}>
          <Badge variant={visitMode === "video" ? "info" : "accent"} size="sm">
            {visitMode === "video" ? "Online Video" : "In-Clinic"}
          </Badge>
          {visitMode === "video" ? (
            <Badge variant="brand" size="sm">
              ₹{feeInr}
            </Badge>
          ) : (
            <Badge variant="brand" size="sm">
              NIT, Faridabad
            </Badge>
          )}
        </span>
      </div>

      {validationError ? (
        <AlertBanner variant="error" title="Required Information">
          {validationError}
        </AlertBanner>
      ) : null}

      {submitError ? (
        <AlertBanner
          variant="error"
          title={isConflictError ? "Slot Just Booked" : "Booking Issue"}
          action={
            isConflictError ? (
              <Button variant="outline" size="sm" onClick={onPickAnotherSlot}>
                Pick Another Slot
              </Button>
            ) : undefined
          }
        >
          {submitError}
        </AlertBanner>
      ) : null}

      <div className={styles.fieldGrid}>
        <Input
          label="Patient Full Name"
          required
          placeholder="e.g., Priya Nair"
          value={patientName}
          onChange={(event) => onPatientNameChange(event.target.value)}
          leadingIcon={<StethoscopeIcon size={18} />}
        />

        <Input
          label="10-Digit Mobile / WhatsApp"
          required
          type="tel"
          inputMode="numeric"
          placeholder="9876543210"
          value={phone}
          onChange={(event) => onPhoneChange(event.target.value)}
          leadingIcon={<PhoneIcon size={18} />}
          helperText="10-digit Indian mobile number"
        />
      </div>

      <div className={styles.fieldGrid}>
        <Input
          label="Alternate Phone (Optional)"
          type="tel"
          inputMode="numeric"
          placeholder="Secondary 10-digit contact"
          value={alternatePhone}
          onChange={(event) => onAlternatePhoneChange(event.target.value)}
          leadingIcon={<PhoneIcon size={18} />}
          helperText="Helpful for courier delivery coordination"
        />

        <div className={styles.fieldGrid}>
          <Input
            label="Age (Optional)"
            type="number"
            min={0}
            max={120}
            placeholder="e.g., 32"
            value={patientAge}
            onChange={(event) => onPatientAgeChange(event.target.value)}
            leadingIcon={<UserIcon size={18} />}
          />

          <Select
            label="Gender (Optional)"
            placeholder="Select"
            options={GENDER_OPTIONS}
            value={patientGender}
            onChange={onPatientGenderChange}
          />
        </div>
      </div>

      <Select
        label="Primary Health Concern"
        required
        options={conditionOptions}
        value={condition}
        onChange={onConditionChange}
        leadingIcon={<CheckCircleIcon size={18} />}
      />

      <Textarea
        label="Primary Symptoms & Ongoing Medications (Optional)"
        placeholder="Briefly share key symptoms, duration, and any current conventional medicines..."
        value={chiefComplaint}
        onChange={(event) => onChiefComplaintChange(event.target.value)}
        showCount
        maxLength={320}
        helperText="Protected under patient confidentiality. Never stop essential medications abruptly."
      />

      {visitMode === "video" ? (
        <CourierAddressForm
          value={courierAddress}
          onChange={onCourierAddressChange}
          errors={courierErrors}
        />
      ) : null}
    </div>
  );
}

interface UPIPaymentStepProps {
  appointmentDate: string;
  selectedSlot: string;
  feeInr: number;
  upiId: string;
  upiName: string;
  referenceNote: string;
  utrNumber: string;
  screenshotConfirmed: boolean;
  paymentScreenshotWhatsAppUrl: string;
  internationalWhatsAppUrl: string;
  validationError: string;
  submitError: string;
  isConflictError: boolean;
  isSubmitting: boolean;
  onUtrChange: (nextUtr: string) => void;
  onScreenshotConfirmedChange: (checked: boolean) => void;
  onScreenshotWhatsAppClick: () => void;
  onPickAnotherSlot: () => void;
  onBookInternational: () => void;
}

function UPIPaymentStep({
  appointmentDate,
  selectedSlot,
  feeInr,
  upiId,
  upiName,
  referenceNote,
  utrNumber,
  screenshotConfirmed,
  paymentScreenshotWhatsAppUrl,
  internationalWhatsAppUrl,
  validationError,
  submitError,
  isConflictError,
  isSubmitting,
  onUtrChange,
  onScreenshotConfirmedChange,
  onScreenshotWhatsAppClick,
  onPickAnotherSlot,
  onBookInternational,
}: UPIPaymentStepProps) {
  return (
    <div className={styles.stepBody}>
      <div className={styles.selectionPill}>
        <span className={styles.selectionPillTitle}>
          <CalendarIcon size={14} />
          <span>
            {formatReadableDate(appointmentDate)} &bull; {selectedSlot}
          </span>
        </span>
        <span className={styles.pillBadges}>
          <Badge variant="info" size="sm">
            Online Video
          </Badge>
          <Badge variant="brand" size="sm">
            ₹{feeInr} UPI Advance
          </Badge>
        </span>
      </div>

      {validationError ? (
        <AlertBanner variant="error" title="Payment Confirmation Needed">
          {validationError}
        </AlertBanner>
      ) : null}

      {submitError ? (
        <AlertBanner
          variant="error"
          title={isConflictError ? "Slot Just Booked" : "Booking Issue"}
          action={
            isConflictError ? (
              <Button variant="outline" size="sm" onClick={onPickAnotherSlot}>
                Pick Another Slot
              </Button>
            ) : undefined
          }
        >
          {submitError}
        </AlertBanner>
      ) : null}

      <UpiQrPaymentCard
        upiId={upiId}
        upiName={upiName}
        feeInr={feeInr}
        referenceNote={referenceNote}
        utrValue={utrNumber}
        onUtrChange={onUtrChange}
        utrError={validationError || undefined}
        paymentScreenshotWhatsAppUrl={paymentScreenshotWhatsAppUrl}
        onScreenshotWhatsAppClick={onScreenshotWhatsAppClick}
        screenshotConfirmed={screenshotConfirmed}
        onScreenshotConfirmedChange={onScreenshotConfirmedChange}
        disabled={isSubmitting}
        internationalWhatsAppUrl={internationalWhatsAppUrl}
        onBookInternational={onBookInternational}
        internationalLoading={isSubmitting}
      />
    </div>
  );
}

interface BookingConfirmedStepProps {
  confirmedBooking: ConfirmedBookingState;
  selectedProgramLabel: string;
  doctorDisplayTitle: string;
  doctorName: string;
  clinicAddressShort: string;
  whatsAppDigits: string;
  clinicBrandName: string;
  onDownloadIcs: () => void;
}

function formatPaymentStatusText(appointment: AppointmentRecord): string {
  if (appointment.payment_status === "verified") {
    return "Verified";
  }
  if (appointment.payment_status === "waived") {
    return "Waived";
  }
  if (appointment.payment_mode === "upi-advance") {
    return appointment.upi_transaction_ref
      ? `UTR Submitted: ${appointment.upi_transaction_ref}`
      : "UPI Pending (WhatsApp Screenshot)";
  }
  return "In-Clinic Visit";
}

function BookingConfirmedStep({
  confirmedBooking,
  selectedProgramLabel,
  doctorDisplayTitle,
  doctorName,
  clinicAddressShort,
  whatsAppDigits,
  clinicBrandName,
  onDownloadIcs,
}: BookingConfirmedStepProps) {
  const { appointment } = confirmedBooking;
  const paymentBadgeVariant =
    appointment.payment_status === "verified" ||
    appointment.payment_status === "waived"
      ? "success"
      : appointment.payment_mode === "pay-at-clinic"
        ? "brand"
        : "warning";

  const savedAddressText = formatCourierAddress({
    deliveryAddress: appointment.delivery_address,
    deliveryLandmark: appointment.delivery_landmark,
    deliveryCity: appointment.delivery_city,
    deliveryState: appointment.delivery_state,
    deliveryPincode: appointment.delivery_pincode,
  });

  const savedEstimateRange =
    appointment.estimated_courier_charge ??
    estimateCourierByPincode(appointment.delivery_pincode ?? "")?.chargeRange ??
    null;

  const addressCorrectionUrl = savedAddressText
    ? buildAddressCorrectionWhatsAppUrl({
        bookingReference: confirmedBooking.bookingReference,
        patientName: appointment.patient_name,
        patientPhone: appointment.patient_phone,
        currentAddress: savedAddressText,
        estimatedCourierCharge: savedEstimateRange,
        whatsAppDigits,
        clinicBrandName,
      })
    : null;

  return (
    <div className={styles.stepBody}>
      <AlertBanner
        variant="success"
        title={`Appointment Confirmed — ${confirmedBooking.bookingReference}`}
      >
        Your consultation with <strong>{doctorName}</strong> is locked for{" "}
        <strong>
          {formatReadableDate(appointment.appointment_date)} at{" "}
          {appointment.time_slot}
        </strong>
        .{" "}
        <strong>Unified Slot Lock active:</strong> this time slot is now
        reserved across both In-Clinic and Video schedules.{" "}
        {appointment.payment_mode === "upi-advance"
          ? appointment.upi_transaction_ref
            ? `UTR ${appointment.upi_transaction_ref} has been logged for desk verification.`
            : "Please share your UPI payment screenshot on WhatsApp if not sent already."
          : `Please arrive 10 minutes before your scheduled time at ${clinicAddressShort}.`}
      </AlertBanner>

      <div className={styles.summaryCard}>
        <div className={styles.summaryHeader}>
          <p className={styles.summaryTitle}>Confirmed Booking Summary</p>
          <span className={styles.pillBadges}>
            <Badge
              variant="success"
              size="sm"
              icon={<ShieldCheckIcon size={12} />}
            >
              Unified Slot Locked
            </Badge>
            <Badge variant="brand" size="sm" dot>
              {confirmedBooking.bookingReference}
            </Badge>
          </span>
        </div>

        <div className={styles.summaryList}>
          <div className={styles.summaryRow}>
            <span>Booking Reference</span>
            <span className={styles.summaryValue}>
              {confirmedBooking.bookingReference}
            </span>
          </div>
          <div className={styles.summaryRow}>
            <span>Physician</span>
            <span className={styles.summaryValue}>{doctorDisplayTitle}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Program</span>
            <span className={styles.summaryValue}>{selectedProgramLabel}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Health Concern</span>
            <span className={styles.summaryValue}>
              {appointment.concern_name}
            </span>
          </div>
          <div className={styles.summaryRow}>
            <span>Date &amp; Time</span>
            <span className={styles.summaryValue}>
              {formatReadableDate(appointment.appointment_date)} &bull;{" "}
              {appointment.time_slot}
            </span>
          </div>
          <div className={styles.summaryRow}>
            <span>Format</span>
            <span className={styles.summaryValue}>
              {appointment.consultation_mode === "online-video"
                ? "Online Video Consultation (India)"
                : IN_CLINIC_MODE_DISPLAY}
            </span>
          </div>
          {appointment.consultation_mode === "online-video" &&
          appointment.consultation_fee !== null ? (
            <>
              <div className={styles.summaryRow}>
                <span>Consultation Fee</span>
                <span className={styles.summaryValue}>
                  ₹{appointment.consultation_fee} INR
                </span>
              </div>
              <div className={styles.summaryRow}>
                <span>Payment Status</span>
                <Badge variant={paymentBadgeVariant} size="sm">
                  {formatPaymentStatusText(appointment)}
                </Badge>
              </div>
            </>
          ) : null}
          {confirmedBooking.meetLink ? (
            <div className={styles.summaryRow}>
              <span>Google Meet</span>
              <a
                href={confirmedBooking.meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.meetLink}
              >
                <VideoIcon size={14} />
                <span>Join Consultation Room</span>
                <ExternalLinkIcon size={12} />
              </a>
            </div>
          ) : null}
          <div className={styles.summaryRow}>
            <span>Patient Contact</span>
            <span className={styles.summaryValue}>
              {appointment.patient_name} (+91 {appointment.patient_phone}
              {appointment.alternate_phone
                ? ` / Alt: +91 ${appointment.alternate_phone}`
                : ""}
              )
            </span>
          </div>
        </div>
      </div>

      {appointment.consultation_mode === "online-video" && savedAddressText ? (
        <div className={styles.courierSummaryBox}>
          <div className={styles.courierSummaryHeader}>
            <span className={styles.courierSummaryTitleRow}>
              <TruckIcon size={16} />
              <span>Saved Medicine Courier Address</span>
            </span>
            <div className={styles.courierSummaryBadges}>
              <Badge variant="info" size="sm">
                PIN {appointment.delivery_pincode}
              </Badge>
              {savedEstimateRange ? (
                <Badge variant="brand" size="sm">
                  Est. Courier: {savedEstimateRange}
                </Badge>
              ) : null}
            </div>
          </div>

          <p className={styles.courierAddressText}>{savedAddressText}</p>
          <p className={styles.courierChargeNote}>
            {savedEstimateRange ? (
              <>
                <strong>Estimated Courier (500g parcel):</strong>{" "}
                {savedEstimateRange} ·{" "}
              </>
            ) : null}
            Courier charges depend on exact prescribed parcel weight and are
            billed separately from the consultation fee.
          </p>

          {addressCorrectionUrl ? (
            <div>
              <ButtonLink
                href={addressCorrectionUrl}
                external
                variant="outline"
                size="sm"
                fullWidth
                leadingIcon={<WhatsAppIcon size={16} />}
                trailingIcon={<EditIcon size={14} />}
                onClick={() =>
                  trackWhatsAppClick(
                    "booking_modal_address_correction",
                    appointment.concern_name,
                  )
                }
              >
                Wrong Address? Request Address Correction on WhatsApp
              </ButtonLink>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className={styles.calendarActions}>
        <ButtonLink
          href={confirmedBooking.googleCalendarUrl}
          external
          variant="outline"
          size="sm"
          fullWidth
          leadingIcon={<CalendarIcon size={16} />}
          trailingIcon={<ExternalLinkIcon size={14} />}
        >
          Add to Google Calendar
        </ButtonLink>

        <Button
          variant="outline"
          size="sm"
          fullWidth
          leadingIcon={<DownloadIcon size={16} />}
          onClick={onDownloadIcs}
        >
          Download .ics Invite
        </Button>
      </div>
    </div>
  );
}

export interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional A–Z diseases catalog from Sanity/fallback (defaults to local DISEASES). */
  diseases?: readonly DiseaseCondition[];
  /** Optional Sanity siteSettings overrides with static defaults. */
  siteSettings?: SiteSettingsData;
  /** Optional condition slug pre-selected from any card or page. */
  initialCondition?: string;
  /** Optional program type override. */
  initialConsultationType?: ConsultationType;
  /** Optional visit mode pre-selection. */
  initialVisitMode?: BookingVisitMode;
}

export function ConsultationModal({
  isOpen,
  onClose,
  diseases = DISEASES,
  siteSettings,
  initialCondition = "general-constitutional",
  initialConsultationType,
  initialVisitMode = "in-clinic",
}: ConsultationModalProps) {
  const todayIst = useClientTodayIst();
  const tomorrowIst = useMemo(
    () => (todayIst ? addDaysToIsoDate(todayIst, 1) : ""),
    [todayIst],
  );

  const [step, setStep] = useState(0);
  const [consultationType, setConsultationType] = useState<ConsultationType>(
    initialConsultationType ?? inferConsultationType(initialCondition, diseases),
  );
  const [condition, setCondition] = useState(initialCondition);
  const [visitMode, setVisitMode] =
    useState<BookingVisitMode>(initialVisitMode);
  const [customDate, setCustomDate] = useState<string | null>(null);
  const appointmentDate = customDate ?? tomorrowIst;
  const [selectedSlot, setSelectedSlot] = useState("");

  // Live slot availability state
  const [slots, setSlots] = useState<SlotAvailabilityItem[]>([]);
  const [isSundayDate, setIsSundayDate] = useState(false);
  const [slotsError, setSlotsError] = useState("");
  const [availableCount, setAvailableCount] = useState(0);
  const [slotsRefreshTick, setSlotsRefreshTick] = useState(0);
  const [settledSlotsKey, setSettledSlotsKey] = useState("");

  // Patient form, courier address & payment state
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [alternatePhone, setAlternatePhone] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState("");
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [courierAddress, setCourierAddress] = useState<CourierAddressValue>(
    EMPTY_COURIER_ADDRESS,
  );
  const [courierErrors, setCourierErrors] = useState<CourierAddressErrors>({});
  const [utrNumber, setUtrNumber] = useState("");
  const [screenshotConfirmed, setScreenshotConfirmed] = useState(false);

  const activeFeeInr = siteSettings?.onlineConsultationFee ?? VIDEO_FEE_INR;
  const activeDoctorName =
    siteSettings?.doctorName ?? CLINIC_CONFIG.leadPhysician.name;
  const activeDoctorQualification =
    siteSettings?.doctorQualification ?? CLINIC_CONFIG.leadPhysician.credential;
  const activeDoctorDisplayTitle = `${activeDoctorName} (${activeDoctorQualification})`;
  const activeClinicAddressShort =
    siteSettings?.clinicAddressShort ?? CLINIC_CONFIG.address.shortDisplay;
  const activeClinicName =
    siteSettings?.clinicName ?? CLINIC_CONFIG.brandName;
  const activeWhatsAppDigits = siteSettings?.whatsappNumber;

  const activeSteps = useMemo<readonly StepperStep[]>(() => {
    if (visitMode === "in-clinic") return IN_CLINIC_BOOKING_STEPS;
    return [
      { id: "mode", title: "Consultation Mode", description: `₹${activeFeeInr} · Video` },
      { id: "schedule", title: "Date & Time Slot", description: "Unified calendar" },
      { id: "patient", title: "Patient & Address", description: "Details & courier" },
      { id: "payment", title: "UPI Payment", description: `₹${activeFeeInr} zero-fee QR` },
      { id: "confirm", title: "Confirmed", description: "Slot & address" },
    ];
  }, [activeFeeInr, visitMode]);
  const confirmedStepIndex = activeSteps.length - 1;
  const upiConfig = useMemo(() => {
    const fallback = getClinicUpiConfig();
    return {
      upiId: siteSettings?.upiId || fallback.upiId,
      upiName: siteSettings?.upiName || fallback.upiName,
    };
  }, [siteSettings?.upiId, siteSettings?.upiName]);

  // Submission & confirmation state
  const [validationError, setValidationError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isConflictError, setIsConflictError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBookingState | null>(null);

  const conditionOptions = useMemo(
    () => buildConditionOptions(diseases),
    [diseases],
  );

  const selectedDisease = useMemo(
    () =>
      condition !== "general-constitutional"
        ? diseases.find((item) => item.slug === condition)
        : undefined,
    [condition, diseases],
  );

  const selectedConditionLabel = useMemo(() => {
    const match = conditionOptions.find((opt) => opt.value === condition);
    return match?.label ?? "General Constitutional Evaluation";
  }, [condition, conditionOptions]);

  const trackedStartModesRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!isOpen) {
      trackedStartModesRef.current.clear();
      return;
    }
    const initialMode = visitMode === "video" ? "online-video" : "in-clinic";
    if (trackedStartModesRef.current.size === 0) {
      trackedStartModesRef.current.add(initialMode);
      trackBookingEvent("started", initialMode, selectedConditionLabel);
    }
  }, [isOpen, visitMode, selectedConditionLabel]);

  const selectedProgramLabel =
    CONSULTATION_TYPE_OPTIONS.find((opt) => opt.value === consultationType)
      ?.label ?? "Classical Constitutional Case-Taking";

  const morningSlots = useMemo(
    () => slots.filter((slot) => slot.session === "morning"),
    [slots],
  );

  const eveningSlots = useMemo(
    () => slots.filter((slot) => slot.session === "evening"),
    [slots],
  );

  const targetSlotsKey =
    isOpen && todayIst && appointmentDate && appointmentDate >= todayIst
      ? `${appointmentDate}::${slotsRefreshTick}`
      : "";
  const slotsLoading =
    Boolean(targetSlotsKey) && settledSlotsKey !== targetSlotsKey;

  useEffect(() => {
    if (!targetSlotsKey) return;
    let cancelled = false;
    const params = new URLSearchParams({
      date: appointmentDate,
      doctorId: CLINIC_CONFIG.leadPhysician.id,
    });

    fetch(`/api/appointments/slots?${params.toString()}`, {
      cache: "no-store",
    })
      .then(async (response) => {
        const payload = (await response.json()) as SlotsApiPayload;
        if (cancelled) return;
        if (!response.ok) {
          throw new Error(
            payload.error || "Unable to load clinic time slots for this date.",
          );
        }
        setSlots(payload.slots);
        setIsSundayDate(payload.isSunday);
        setAvailableCount(payload.availableCount);
        setSlotsError("");
        setSelectedSlot((prev) => {
          if (!prev) return "";
          const stillAvailable = payload.slots.some(
            (item) => item.timeSlot === prev && !item.unavailable,
          );
          return stillAvailable ? prev : "";
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setSlots([]);
        setAvailableCount(0);
        setSlotsError(
          err instanceof Error
            ? err.message
            : "Network error while checking slot availability.",
        );
      })
      .finally(() => {
        if (!cancelled) {
          setSettledSlotsKey(targetSlotsKey);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [targetSlotsKey, appointmentDate]);

  const triggerSlotRefresh = useCallback(() => {
    setSlotsRefreshTick((prev) => prev + 1);
  }, []);

  const handleConditionChange = useCallback(
    (nextSlug: string) => {
      setCondition(nextSlug);
      setConsultationType(inferConsultationType(nextSlug, diseases));
    },
    [diseases],
  );

  const handleDateChange = useCallback(
    (nextDate: string) => {
      setCustomDate(nextDate);
      setSelectedSlot("");
      if (nextDate && todayIst && nextDate < todayIst) {
        setValidationError(
          "Consultation date cannot be in the past. Please choose today or an upcoming date.",
        );
        return;
      }
      setValidationError("");
    },
    [todayIst],
  );

  const handleSlotSelect = useCallback((timeSlot: string) => {
    setSelectedSlot(timeSlot);
    setValidationError("");
  }, []);

  const handleClose = useCallback(() => {
    setValidationError("");
    setSubmitError("");
    setCourierErrors({});
    setIsConflictError(false);
    setStep(0);
    onClose();
  }, [onClose]);

  const handleBack = useCallback(() => {
    setValidationError("");
    setSubmitError("");
    setIsConflictError(false);
    setStep((prev) => Math.max(0, prev - 1));
  }, []);

  const handlePickAnotherSlot = useCallback(() => {
    setSubmitError("");
    setIsConflictError(false);
    setStep(1);
    triggerSlotRefresh();
  }, [triggerSlotRefresh]);

  const handleVisitModeChange = useCallback((nextMode: BookingVisitMode) => {
    setVisitMode(nextMode);
    setValidationError("");
    setSubmitError("");
    setCourierErrors({});
    setIsConflictError(false);
  }, []);

  const handleCourierAddressChange = useCallback(
    (next: CourierAddressValue) => {
      setCourierAddress(next);
      setCourierErrors({});
      setValidationError("");
    },
    [],
  );

  const handleUtrChange = useCallback((nextUtr: string) => {
    setUtrNumber(nextUtr);
    setValidationError("");
  }, []);

  const handleStepClick = useCallback(
    (target: number) => {
      if (target < step && !confirmedBooking && !isSubmitting) {
        setValidationError("");
        setSubmitError("");
        setIsConflictError(false);
        setStep(target);
      }
    },
    [confirmedBooking, isSubmitting, step],
  );

  const tempUpiReference = useMemo(() => {
    const cleanPhone = normalizeIndianPhone(phone) ?? "VIDEO";
    const compactDate = appointmentDate
      ? appointmentDate.replace(/-/g, "").slice(4)
      : "SLOT";
    return `HK-${cleanPhone.slice(-4)}-${compactDate}`;
  }, [appointmentDate, phone]);

  const composedDeliveryLine = useMemo(
    () => composeDeliveryAddressLine(courierAddress, false),
    [courierAddress],
  );

  const formattedCourierPreview = useMemo(
    () =>
      formatCourierAddress({
        deliveryAddress: composedDeliveryLine,
        deliveryLandmark: courierAddress.landmark,
        deliveryCity: courierAddress.city,
        deliveryState: courierAddress.state,
        deliveryPincode: courierAddress.pincode,
      }),
    [composedDeliveryLine, courierAddress],
  );

  const courierEstimate = useMemo(
    () =>
      visitMode === "video"
        ? estimateCourierByPincode(courierAddress.pincode)
        : null,
    [courierAddress.pincode, visitMode],
  );

  const paymentScreenshotWhatsAppUrl = useMemo(() => {
    return buildPaymentScreenshotWhatsAppUrl({
      patientName: patientName.trim() || "Patient",
      patientPhone: normalizeIndianPhone(phone) ?? phone.trim(),
      concernName: selectedConditionLabel,
      appointmentDate: appointmentDate || todayIst || "",
      timeSlot: selectedSlot || "TBD",
      feeInr: activeFeeInr,
      upiId: upiConfig.upiId,
      referenceNote: tempUpiReference,
      deliveryAddress: formattedCourierPreview,
      estimatedCourierCharge: courierEstimate?.chargeRange ?? null,
      whatsAppDigits: activeWhatsAppDigits,
      clinicBrandName: activeClinicName,
      doctorDisplayTitle: activeDoctorDisplayTitle,
    });
  }, [
    activeClinicName,
    activeDoctorDisplayTitle,
    activeFeeInr,
    activeWhatsAppDigits,
    appointmentDate,
    courierEstimate,
    formattedCourierPreview,
    patientName,
    phone,
    selectedConditionLabel,
    selectedSlot,
    tempUpiReference,
    todayIst,
    upiConfig.upiId,
  ]);

  const internationalWhatsAppUrl = useMemo(() => {
    return buildInternationalWhatsAppUrl({
      patientName: patientName.trim() || "Patient",
      patientPhone:
        normalizeIndianPhone(phone) ?? phone.trim() ?? "International",
      concernName: selectedConditionLabel,
      appointmentDate: appointmentDate || todayIst || "",
      timeSlot: selectedSlot || "TBD",
      feeInr: activeFeeInr,
      referenceNote: tempUpiReference,
      whatsAppDigits: activeWhatsAppDigits,
      clinicBrandName: activeClinicName,
      doctorDisplayTitle: activeDoctorDisplayTitle,
    });
  }, [
    activeClinicName,
    activeDoctorDisplayTitle,
    activeFeeInr,
    activeWhatsAppDigits,
    appointmentDate,
    patientName,
    phone,
    selectedConditionLabel,
    selectedSlot,
    tempUpiReference,
    todayIst,
  ]);

  const validatePatientAndAddress = useCallback((): boolean => {
    const trimmedName = patientName.trim();
    const normalizedPhone = normalizeIndianPhone(phone);
    const trimmedAlt = alternatePhone.trim();

    if (trimmedName.length < 2) {
      setValidationError(
        "Please enter the patient's full name (at least 2 characters).",
      );
      return false;
    }

    if (!normalizedPhone) {
      setValidationError(
        "Please enter a valid 10-digit Indian mobile number (e.g., 9876543210).",
      );
      return false;
    }

    if (trimmedAlt && !normalizeIndianPhone(trimmedAlt)) {
      setValidationError(
        "Alternate phone must be a valid 10-digit Indian mobile number, or leave it blank.",
      );
      return false;
    }

    if (visitMode === "video") {
      const addrErrors = validateCourierAddress(courierAddress, {
        singleLineAddress: false,
        requireAcknowledgement: true,
      });
      if (Object.keys(addrErrors).length > 0) {
        setCourierErrors(addrErrors);
        setValidationError(
          "Please complete all required Medicine Courier Delivery Address fields and acknowledge courier charges.",
        );
        return false;
      }
    }

    setCourierErrors({});
    setValidationError("");
    return true;
  }, [alternatePhone, courierAddress, patientName, phone, visitMode]);

  const handleSubmitAppointment = useCallback(
    async (options: { allowWithoutUtr?: boolean; openInternational?: boolean } = {}) => {
      if (!validatePatientAndAddress()) {
        return;
      }

      const trimmedName = patientName.trim();
      const normalizedPhone = normalizeIndianPhone(phone)!;
      const normalizedAltPhone = alternatePhone.trim()
        ? normalizeIndianPhone(alternatePhone.trim())
        : null;

      if (!appointmentDate || !selectedSlot) {
        setValidationError("Please choose an appointment date and time slot.");
        return;
      }

      let normalizedUtr: string | null = null;
      if (visitMode === "video") {
        const trimmedUtr = utrNumber.trim();
        if (trimmedUtr) {
          normalizedUtr = normalizeUtrNumber(trimmedUtr);
          if (!normalizedUtr) {
            setValidationError(
              "Please enter all 12 digits of your UPI Transaction ID / UTR, or clear it and confirm via WhatsApp screenshot.",
            );
            return;
          }
        } else if (!options.allowWithoutUtr && !screenshotConfirmed) {
          setValidationError(
            "Enter your 12-digit UPI Transaction ID / UTR, or click 'Send Payment Screenshot on WhatsApp' and tick the confirmation checkbox.",
          );
          return;
        }
      }

      setValidationError("");
      setSubmitError("");
      setIsConflictError(false);
      setIsSubmitting(true);

      try {
        const response = await fetch("/api/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            doctorId: CLINIC_CONFIG.leadPhysician.id,
            patientName: trimmedName,
            patientPhone: normalizedPhone,
            alternatePhone: normalizedAltPhone,
            patientAge: patientAge.trim() ? Number(patientAge) : null,
            patientGender: patientGender || null,
            consultationMode:
              visitMode === "video" ? "online-video" : "in-clinic",
            paymentMode:
              visitMode === "video" ? "upi-advance" : "pay-at-clinic",
            consultationFee: visitMode === "video" ? activeFeeInr : null,
            upiTransactionRef: normalizedUtr,
            concernSlug: condition,
            concernName: selectedConditionLabel,
            symptomsNotes: chiefComplaint.trim() || null,
            appointmentDate,
            timeSlot: selectedSlot,
            deliveryAddress:
              visitMode === "video" ? composedDeliveryLine : null,
            deliveryLandmark:
              visitMode === "video"
                ? courierAddress.landmark.trim() || null
                : null,
            deliveryCity:
              visitMode === "video" ? courierAddress.city.trim() : null,
            deliveryState:
              visitMode === "video" ? courierAddress.state.trim() : null,
            deliveryPincode:
              visitMode === "video"
                ? normalizeIndianPincode(courierAddress.pincode)
                : null,
            estimatedCourierCharge:
              visitMode === "video"
                ? (courierEstimate?.chargeRange ?? null)
                : null,
            courierChargeAcknowledged:
              visitMode === "video"
                ? courierAddress.courierChargeAcknowledged
                : false,
          }),
        });

        const payload =
          (await response.json()) as Partial<ConfirmedBookingState> & {
            error?: string;
          };

        if (!response.ok) {
          if (response.status === 409) {
            setIsConflictError(true);
          }
          throw new Error(
            payload.error ||
              "Unable to confirm this appointment slot. Please try again.",
          );
        }

        if (
          !payload.bookingReference ||
          !payload.whatsAppUrl ||
          !payload.googleCalendarUrl ||
          !payload.icsContent ||
          !payload.appointment
        ) {
          throw new Error(
            "Unexpected confirmation response from clinic server.",
          );
        }

        const resolvedWhatsAppUrl = options.openInternational
          ? buildInternationalWhatsAppUrl({
              patientName: trimmedName,
              patientPhone: normalizedPhone,
              concernName: selectedConditionLabel,
              appointmentDate,
              timeSlot: selectedSlot,
              feeInr: payload.appointment.consultation_fee ?? activeFeeInr,
              referenceNote: payload.bookingReference,
              whatsAppDigits: activeWhatsAppDigits,
              clinicBrandName: activeClinicName,
              doctorDisplayTitle: activeDoctorDisplayTitle,
            })
          : payload.whatsAppUrl;

        const confirmed: ConfirmedBookingState = {
          bookingReference: payload.bookingReference,
          meetLink: payload.meetLink ?? null,
          whatsAppUrl: resolvedWhatsAppUrl,
          googleCalendarUrl: payload.googleCalendarUrl,
          icsContent: payload.icsContent,
          calendarSource: payload.calendarSource ?? "local-fallback",
          storageMode: payload.storageMode ?? "demo",
          appointment: payload.appointment,
        };

        if (confirmed.storageMode === "demo") {
          saveBrowserDemoAppointment(confirmed.appointment);
        }

        trackBookingEvent(
          "completed",
          confirmed.appointment.consultation_mode,
          confirmed.appointment.concern_name,
          confirmed.bookingReference,
        );

        setConfirmedBooking(confirmed);
        setStep(confirmedStepIndex);

        if (options.openInternational) {
          window.open(resolvedWhatsAppUrl, "_blank", "noopener,noreferrer");
        }
      } catch (err) {
        setSubmitError(
          err instanceof Error
            ? err.message
            : "Unable to complete booking. Please retry.",
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      activeClinicName,
      activeDoctorDisplayTitle,
      activeFeeInr,
      activeWhatsAppDigits,
      alternatePhone,
      appointmentDate,
      chiefComplaint,
      composedDeliveryLine,
      condition,
      confirmedStepIndex,
      courierAddress,
      courierEstimate,
      patientAge,
      patientGender,
      patientName,
      phone,
      screenshotConfirmed,
      selectedConditionLabel,
      selectedSlot,
      utrNumber,
      validatePatientAndAddress,
      visitMode,
    ],
  );

  const handleBookInternational = useCallback(() => {
    trackWhatsAppClick("booking_modal_international", selectedConditionLabel);
    void handleSubmitAppointment({
      allowWithoutUtr: true,
      openInternational: true,
    });
  }, [handleSubmitAppointment, selectedConditionLabel]);

  const handleNext = useCallback(() => {
    if (step === 0) {
      setValidationError("");
      setStep(1);
      return;
    }

    if (step === 1) {
      if (!appointmentDate || appointmentDate < todayIst) {
        setValidationError(
          "Please select today or an upcoming consultation date.",
        );
        return;
      }
      if (!selectedSlot) {
        setValidationError(
          "Please tap an available morning or evening time slot to continue.",
        );
        return;
      }
      setValidationError("");
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!validatePatientAndAddress()) {
        return;
      }
      if (visitMode === "video") {
        if (!trackedStartModesRef.current.has("online-video")) {
          trackedStartModesRef.current.add("online-video");
          trackBookingEvent("started", "online-video", selectedConditionLabel);
        }
        setSubmitError("");
        setStep(3);
        return;
      }
      void handleSubmitAppointment();
      return;
    }

    if (step === 3 && visitMode === "video") {
      void handleSubmitAppointment();
    }
  }, [
    appointmentDate,
    handleSubmitAppointment,
    selectedConditionLabel,
    selectedSlot,
    step,
    todayIst,
    validatePatientAndAddress,
    visitMode,
  ]);

  const handleDownloadIcs = useCallback(() => {
    if (!confirmedBooking) return;
    const blob = new Blob([confirmedBooking.icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${confirmedBooking.bookingReference}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }, [confirmedBooking]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      mode="drawer"
      title={`Consult with ${activeDoctorName}`}
      subtitle={`${activeDoctorQualification} • ${activeClinicAddressShort}`}
      size="md"
      footer={
        <ConsultationModalFooter
          step={step}
          visitMode={visitMode}
          feeInr={activeFeeInr}
          confirmedStepIndex={confirmedStepIndex}
          isSubmitting={isSubmitting}
          confirmedBooking={confirmedBooking}
          selectedDisease={selectedDisease}
          onBack={handleBack}
          onClose={handleClose}
          onNext={handleNext}
        />
      }
    >
      <Stepper
        steps={activeSteps}
        currentStep={step}
        onStepClick={handleStepClick}
      />

      {step === 0 ? (
        <ModeSelectionStep
          visitMode={visitMode}
          feeInr={activeFeeInr}
          doctorName={activeDoctorName}
          condition={condition}
          conditionOptions={conditionOptions}
          consultationType={consultationType}
          selectedDisease={selectedDisease}
          onVisitModeChange={handleVisitModeChange}
          onConditionChange={handleConditionChange}
          onConsultationTypeChange={setConsultationType}
        />
      ) : step === 1 ? (
        <ScheduleSlotsStep
          validationError={validationError}
          visitMode={visitMode}
          feeInr={activeFeeInr}
          todayIst={todayIst}
          tomorrowIst={tomorrowIst}
          appointmentDate={appointmentDate}
          isSundayDate={isSundayDate}
          slotsLoading={slotsLoading}
          slotsError={slotsError}
          availableCount={availableCount}
          morningSlots={morningSlots}
          eveningSlots={eveningSlots}
          selectedSlot={selectedSlot}
          onDateChange={handleDateChange}
          onTriggerRefresh={triggerSlotRefresh}
          onSlotSelect={handleSlotSelect}
        />
      ) : step === 2 ? (
        <PatientDetailsStep
          appointmentDate={appointmentDate}
          selectedSlot={selectedSlot}
          visitMode={visitMode}
          feeInr={activeFeeInr}
          validationError={validationError}
          submitError={submitError}
          isConflictError={isConflictError}
          patientName={patientName}
          phone={phone}
          alternatePhone={alternatePhone}
          patientAge={patientAge}
          patientGender={patientGender}
          condition={condition}
          conditionOptions={conditionOptions}
          chiefComplaint={chiefComplaint}
          courierAddress={courierAddress}
          courierErrors={courierErrors}
          onPickAnotherSlot={handlePickAnotherSlot}
          onPatientNameChange={setPatientName}
          onPhoneChange={setPhone}
          onAlternatePhoneChange={setAlternatePhone}
          onPatientAgeChange={setPatientAge}
          onPatientGenderChange={setPatientGender}
          onConditionChange={handleConditionChange}
          onChiefComplaintChange={setChiefComplaint}
          onCourierAddressChange={handleCourierAddressChange}
        />
      ) : step === 3 && visitMode === "video" ? (
        <UPIPaymentStep
          appointmentDate={appointmentDate}
          selectedSlot={selectedSlot}
          feeInr={activeFeeInr}
          upiId={upiConfig.upiId}
          upiName={upiConfig.upiName}
          referenceNote={tempUpiReference}
          utrNumber={utrNumber}
          screenshotConfirmed={screenshotConfirmed}
          paymentScreenshotWhatsAppUrl={paymentScreenshotWhatsAppUrl}
          internationalWhatsAppUrl={internationalWhatsAppUrl}
          validationError={validationError}
          submitError={submitError}
          isConflictError={isConflictError}
          isSubmitting={isSubmitting}
          onUtrChange={handleUtrChange}
          onScreenshotConfirmedChange={(checked) => {
            setScreenshotConfirmed(checked);
            setValidationError("");
          }}
          onScreenshotWhatsAppClick={() => {
            trackWhatsAppClick(
              "booking_modal_payment_screenshot",
              selectedConditionLabel,
            );
            setScreenshotConfirmed(true);
            setValidationError("");
          }}
          onPickAnotherSlot={handlePickAnotherSlot}
          onBookInternational={handleBookInternational}
        />
      ) : confirmedBooking ? (
        <BookingConfirmedStep
          confirmedBooking={confirmedBooking}
          selectedProgramLabel={selectedProgramLabel}
          doctorDisplayTitle={activeDoctorDisplayTitle}
          doctorName={activeDoctorName}
          clinicAddressShort={activeClinicAddressShort}
          whatsAppDigits={activeWhatsAppDigits ?? ""}
          clinicBrandName={activeClinicName}
          onDownloadIcs={handleDownloadIcs}
        />
      ) : null}
    </Modal>
  );
}

/** Alias matching `BookingModal` naming convention. */
export const BookingModal = ConsultationModal;
export type BookingModalProps = ConsultationModalProps;

export default ConsultationModal;
