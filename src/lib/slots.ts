/**
 * Homeokriti Clinical Platform — Scheduling Slots, Payment, Courier & Calendar Helpers
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Single source of truth for clinic morning/evening time slots, IST date
 * helpers, Indian 10-digit phone & 6-digit PIN normalization, zero-fee dynamic
 * UPI QR payment URIs, UTR validation, courier address formatting, WhatsApp
 * confirmation/screenshot/address-correction URLs, Google Calendar quick-add
 * links, and downloadable .ics calendar payloads.
 */
import { CLINIC_CONFIG } from "@/data/clinicConfig";

export type ConsultationMode = "in-clinic" | "online-video";

export type AppointmentStatus =
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rescheduled";

export type PaymentMode = "pay-at-clinic" | "upi-advance";

/** @deprecated Legacy alias retained for backward compatibility with older payloads. */
export type PaymentMethod =
  | "pay-at-clinic"
  | "upi-qr"
  | "international-whatsapp";

export type PaymentStatus =
  | "pending"
  | "verification_pending"
  | "verified"
  | "waived";

export type PatientGender =
  | "female"
  | "male"
  | "other"
  | "prefer-not-to-say";

export interface ClinicSlotTemplate {
  timeSlot: string;
  endTimeLabel: string;
  start24: string;
  end24: string;
  session: "morning" | "evening";
  durationMinutes: number;
}

export interface SlotAvailabilityItem extends ClinicSlotTemplate {
  unavailable: boolean;
}

export const INDIAN_STATES_AND_UTS: readonly string[] = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export const CLINIC_TIME_SLOTS: readonly ClinicSlotTemplate[] = [
  // Morning Clinic & Telehealth Session: 10:00 AM – 2:00 PM
  {
    timeSlot: "10:00 AM",
    endTimeLabel: "10:30 AM",
    start24: "10:00",
    end24: "10:30",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "10:30 AM",
    endTimeLabel: "11:00 AM",
    start24: "10:30",
    end24: "11:00",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "11:00 AM",
    endTimeLabel: "11:30 AM",
    start24: "11:00",
    end24: "11:30",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "11:30 AM",
    endTimeLabel: "12:00 PM",
    start24: "11:30",
    end24: "12:00",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "12:00 PM",
    endTimeLabel: "12:30 PM",
    start24: "12:00",
    end24: "12:30",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "12:30 PM",
    endTimeLabel: "01:00 PM",
    start24: "12:30",
    end24: "13:00",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "01:00 PM",
    endTimeLabel: "01:30 PM",
    start24: "13:00",
    end24: "13:30",
    session: "morning",
    durationMinutes: 30,
  },
  {
    timeSlot: "01:30 PM",
    endTimeLabel: "02:00 PM",
    start24: "13:30",
    end24: "14:00",
    session: "morning",
    durationMinutes: 30,
  },
  // Evening Clinic & Telehealth Session: 4:30 PM – 7:30 PM
  {
    timeSlot: "04:30 PM",
    endTimeLabel: "05:00 PM",
    start24: "16:30",
    end24: "17:00",
    session: "evening",
    durationMinutes: 30,
  },
  {
    timeSlot: "05:00 PM",
    endTimeLabel: "05:30 PM",
    start24: "17:00",
    end24: "17:30",
    session: "evening",
    durationMinutes: 30,
  },
  {
    timeSlot: "05:30 PM",
    endTimeLabel: "06:00 PM",
    start24: "17:30",
    end24: "18:00",
    session: "evening",
    durationMinutes: 30,
  },
  {
    timeSlot: "06:00 PM",
    endTimeLabel: "06:30 PM",
    start24: "18:00",
    end24: "18:30",
    session: "evening",
    durationMinutes: 30,
  },
  {
    timeSlot: "06:30 PM",
    endTimeLabel: "07:00 PM",
    start24: "18:30",
    end24: "19:00",
    session: "evening",
    durationMinutes: 30,
  },
  {
    timeSlot: "07:00 PM",
    endTimeLabel: "07:30 PM",
    start24: "19:00",
    end24: "19:30",
    session: "evening",
    durationMinutes: 30,
  },
] as const;

export function findSlotTemplate(
  timeSlot: string,
): ClinicSlotTemplate | undefined {
  return CLINIC_TIME_SLOTS.find((slot) => slot.timeSlot === timeSlot);
}

/**
 * Returns today's date in YYYY-MM-DD formatted for Asia/Kolkata (IST).
 */
export function getTodayIstDateString(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/**
 * Adds `days` calendar days to a YYYY-MM-DD string safely in UTC.
 */
export function addDaysToIsoDate(dateStr: string, days: number): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function isSundayIsoDate(value: string): boolean {
  if (!isValidIsoDate(value)) return false;
  return new Date(`${value}T00:00:00Z`).getUTCDay() === 0;
}

export function formatReadableDate(dateStr: string): string {
  if (!isValidIsoDate(dateStr)) return dateStr;
  const dt = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(dt);
}

/**
 * Normalizes an Indian mobile number input (supports +91, 91, 0 prefix, spaces/dashes)
 * to a clean 10-digit string, or returns null when invalid.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let tenDigit = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    tenDigit = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    tenDigit = digits.slice(1);
  }
  if (!/^\d{10}$/.test(tenDigit)) return null;
  if (/^(\d)\1{9}$/.test(tenDigit)) return null;
  return tenDigit;
}

/**
 * Validates and normalizes a 6-digit Indian postal PIN code (100000–999999).
 */
export function normalizeIndianPincode(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  return /^[1-9]\d{5}$/.test(digits) ? digits : null;
}

export function getClinicWhatsAppDigits(): string {
  const envVal = process.env.NEXT_PUBLIC_CLINIC_WHATSAPP?.replace(/\D/g, "");
  if (envVal && envVal.length >= 10) {
    return envVal;
  }
  return CLINIC_CONFIG.phoneE164.replace(/\D/g, "");
}

export const CONSULTATION_ONLY_DISCLAIMER =
  "Note: These are consultation charges only. Personalized homeopathic medicines and courier delivery charges are separate." as const;

export const IN_CLINIC_MODE_DISPLAY =
  "In-Clinic Visit — Jawahar Colony, NIT, Faridabad" as const;

export function getOnlineConsultationFee(): number {
  const parsed = Number(process.env.NEXT_PUBLIC_ONLINE_CONSULTATION_FEE || 100);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.round(parsed) : 100;
}

export function getConsultationFee(mode: ConsultationMode): number | null {
  if (mode === "in-clinic") return null;
  return getOnlineConsultationFee();
}

export function getClinicUpiConfig(): { upiId: string; upiName: string } {
  const upiId =
    process.env.NEXT_PUBLIC_CLINIC_UPI_ID?.trim() || "homeokriti@upi";
  const upiName =
    process.env.NEXT_PUBLIC_CLINIC_UPI_NAME?.trim() || "Homeokriti Clinic";
  return { upiId, upiName };
}

export function normalizeUtrNumber(raw: string): string | null {
  const cleaned = raw.replace(/\s+/g, "").trim();
  return /^\d{12}$/.test(cleaned) ? cleaned : null;
}

export function buildUpiPaymentUri(input: {
  upiId: string;
  upiName: string;
  amountInr: number;
  transactionNote: string;
}): string {
  return [
    `upi://pay?pa=${encodeURIComponent(input.upiId).replace(/%40/g, "@")}`,
    `pn=${encodeURIComponent(input.upiName)}`,
    `am=${encodeURIComponent(String(input.amountInr))}`,
    "cu=INR",
    `tn=${encodeURIComponent(input.transactionNote)}`,
  ].join("&");
}

export interface CourierAddressSummaryInput {
  deliveryAddress?: string | null;
  deliveryLandmark?: string | null;
  deliveryCity?: string | null;
  deliveryState?: string | null;
  deliveryPincode?: string | null;
}

export function formatCourierAddress(
  input: CourierAddressSummaryInput,
): string | null {
  const line = input.deliveryAddress?.trim();
  const landmark = input.deliveryLandmark?.trim();
  const city = input.deliveryCity?.trim();
  const state = input.deliveryState?.trim();
  const pin = input.deliveryPincode?.trim();

  const cityStatePin = [
    [city, state].filter(Boolean).join(", "),
    pin ? `- ${pin}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const parts = [
    line || null,
    landmark ? `Near ${landmark}` : null,
    cityStatePin || null,
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : null;
}

export interface PaymentScreenshotWhatsAppInput {
  patientName: string;
  patientPhone: string;
  concernName: string;
  appointmentDate: string;
  timeSlot: string;
  feeInr: number;
  upiId: string;
  referenceNote: string;
  deliveryAddress?: string | null;
  estimatedCourierCharge?: string | null;
  whatsAppDigits?: string;
  clinicBrandName?: string;
  doctorDisplayTitle?: string;
}

export function buildPaymentScreenshotWhatsAppUrl(
  input: PaymentScreenshotWhatsAppInput,
): string {
  const recipient = input.whatsAppDigits?.replace(/\D/g, "") || getClinicWhatsAppDigits();
  const brandName = input.clinicBrandName?.trim() || CLINIC_CONFIG.brandName;
  const doctorDisplayTitle =
    input.doctorDisplayTitle?.trim() || CLINIC_CONFIG.leadPhysician.displayTitle;
  const lines = [
    `Namaste ${brandName} Team,`,
    `I have paid ₹${input.feeInr} INR via UPI (${input.upiId}) for my Online Video Consultation with ${doctorDisplayTitle}.`,
    "I am sharing my UPI payment screenshot here for verification.",
    input.patientName.trim()
      ? `Patient Name: ${input.patientName.trim()}`
      : null,
    input.patientPhone.trim()
      ? `Mobile: +91 ${input.patientPhone.trim()}`
      : null,
    `Concern: ${input.concernName}`,
    input.appointmentDate && input.timeSlot
      ? `Slot: ${formatReadableDate(input.appointmentDate)} at ${input.timeSlot}`
      : null,
    `Payment Ref Note: ${input.referenceNote}`,
    input.deliveryAddress?.trim()
      ? `Courier Address: ${input.deliveryAddress.trim()}`
      : null,
    input.estimatedCourierCharge
      ? `Estimated Courier (500g approx.): ${input.estimatedCourierCharge} (billed separately)`
      : null,
  ].filter(Boolean);

  return `https://wa.me/${recipient}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export interface AddressCorrectionWhatsAppInput {
  bookingReference: string;
  patientName: string;
  patientPhone: string;
  currentAddress: string;
  estimatedCourierCharge?: string | null;
  whatsAppDigits?: string;
  clinicBrandName?: string;
}

export function buildAddressCorrectionWhatsAppUrl(
  input: AddressCorrectionWhatsAppInput,
): string {
  const recipient = input.whatsAppDigits?.replace(/\D/g, "") || getClinicWhatsAppDigits();
  const brandName = input.clinicBrandName?.trim() || CLINIC_CONFIG.brandName;
  const lines = [
    `Namaste ${brandName} Team,`,
    `I need to update the medicine courier delivery address for my confirmed Online Video Consultation.`,
    `Booking ID: ${input.bookingReference}`,
    `Patient: ${input.patientName} (+91 ${input.patientPhone})`,
    `Current Saved Address: ${input.currentAddress}`,
    input.estimatedCourierCharge
      ? `Current Estimated Courier (500g approx.): ${input.estimatedCourierCharge}`
      : null,
    "Corrected Address:",
    "House/Flat No. & Building: ",
    "Street/Colony & Landmark: ",
    "City, State & 6-Digit PIN Code: ",
  ].filter(Boolean);

  return `https://wa.me/${recipient}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export interface InternationalTransferWhatsAppInput {
  patientName: string;
  patientPhone: string;
  concernName: string;
  appointmentDate: string;
  timeSlot: string;
  feeInr: number;
  referenceNote?: string;
  whatsAppDigits?: string;
  clinicBrandName?: string;
  doctorDisplayTitle?: string;
}

export function buildInternationalWhatsAppUrl(
  input: InternationalTransferWhatsAppInput,
): string {
  const recipient = input.whatsAppDigits?.replace(/\D/g, "") || getClinicWhatsAppDigits();
  const brandName = input.clinicBrandName?.trim() || CLINIC_CONFIG.brandName;
  const doctorDisplayTitle =
    input.doctorDisplayTitle?.trim() || CLINIC_CONFIG.leadPhysician.displayTitle;
  const lines = [
    `Namaste ${brandName} Team,`,
    `I am consulting from outside India and would like to book an Online Video Consultation with ${doctorDisplayTitle}.`,
    input.patientName.trim()
      ? `Patient Name: ${input.patientName.trim()}`
      : null,
    input.patientPhone.trim()
      ? `Contact Number: ${input.patientPhone.trim()}`
      : null,
    `Concern: ${input.concernName}`,
    input.appointmentDate && input.timeSlot
      ? `Preferred Slot: ${formatReadableDate(input.appointmentDate)} at ${input.timeSlot}`
      : null,
    `Consultation Fee: ₹${input.feeInr} INR`,
    input.referenceNote ? `Booking Ref: ${input.referenceNote}` : null,
    "Please share your Wise / Remitly / NRI bank transfer details so I can confirm this slot.",
  ].filter(Boolean);

  return `https://wa.me/${recipient}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export interface ConfirmationLinksInput {
  bookingReference: string;
  doctorName: string;
  patientName: string;
  patientPhone: string;
  alternatePhone?: string | null;
  consultationMode: ConsultationMode;
  concernName: string;
  appointmentDate: string;
  timeSlot: string;
  meetLink?: string | null;
  symptomsNotes?: string | null;
  consultationFee?: number | null;
  paymentMode?: PaymentMode;
  paymentStatus?: PaymentStatus;
  upiTransactionRef?: string | null;
  deliveryAddress?: string | null;
  deliveryLandmark?: string | null;
  deliveryCity?: string | null;
  deliveryState?: string | null;
  deliveryPincode?: string | null;
  estimatedCourierCharge?: string | null;
  clinicLegalName?: string;
  clinicAddress?: string;
  doctorQualification?: string;
  whatsAppDigits?: string;
}

export function formatPaymentSummaryLabel(input: {
  consultationMode?: ConsultationMode;
  consultationFee?: number | null;
  paymentMode?: PaymentMode;
  paymentStatus?: PaymentStatus;
  upiTransactionRef?: string | null;
}): string {
  if (input.consultationMode === "in-clinic") {
    return IN_CLINIC_MODE_DISPLAY;
  }
  const feeStr =
    typeof input.consultationFee === "number"
      ? `₹${input.consultationFee}`
      : `₹${getOnlineConsultationFee()}`;
  const utrPart = input.upiTransactionRef
    ? ` · UTR ${input.upiTransactionRef}`
    : "";

  if (input.paymentStatus === "verified") {
    return `Verified Paid (${feeStr}${utrPart})`;
  }
  if (input.paymentStatus === "waived") {
    return "Fee Waived";
  }
  if (input.paymentMode === "upi-advance") {
    return input.upiTransactionRef
      ? `UTR Submitted for Verification (${feeStr}${utrPart})`
      : `UPI Advance Pending / Screenshot (${feeStr})`;
  }
  return IN_CLINIC_MODE_DISPLAY;
}

export function buildWhatsAppConfirmationUrl(
  input: ConfirmationLinksInput,
  targetPhoneDigits?: string,
): string {
  const recipient =
    targetPhoneDigits ??
    input.whatsAppDigits?.replace(/\D/g, "") ??
    getClinicWhatsAppDigits();
  const clinicLegalName =
    input.clinicLegalName?.trim() || CLINIC_CONFIG.clinicLegalName;
  const clinicAddress =
    input.clinicAddress?.trim() || CLINIC_CONFIG.address.fullDisplay;
  const doctorQualification =
    input.doctorQualification?.trim() ||
    CLINIC_CONFIG.leadPhysician.shortCredential;
  const modeLabel =
    input.consultationMode === "online-video"
      ? "Online Video Consultation (India)"
      : IN_CLINIC_MODE_DISPLAY;

  const courierFormatted = formatCourierAddress({
    deliveryAddress: input.deliveryAddress,
    deliveryLandmark: input.deliveryLandmark,
    deliveryCity: input.deliveryCity,
    deliveryState: input.deliveryState,
    deliveryPincode: input.deliveryPincode,
  });

  const lines = [
    `Namaste! Appointment Confirmed at ${clinicLegalName}`,
    `Booking Ref: ${input.bookingReference}`,
    `Physician: ${input.doctorName} (${doctorQualification})`,
    `Patient: ${input.patientName} (+91 ${input.patientPhone})`,
    input.alternatePhone ? `Alternate Phone: +91 ${input.alternatePhone}` : null,
    `Date & Slot: ${formatReadableDate(input.appointmentDate)} at ${input.timeSlot}`,
    `Format: ${modeLabel}`,
    `Health Concern: ${input.concernName}`,
    input.consultationMode === "online-video"
      ? `Payment: ${formatPaymentSummaryLabel({
          consultationMode: input.consultationMode,
          consultationFee: input.consultationFee,
          paymentMode: input.paymentMode,
          paymentStatus: input.paymentStatus,
          upiTransactionRef: input.upiTransactionRef,
        })}`
      : null,
    input.consultationMode === "online-video" && input.meetLink
      ? `Google Meet Link: ${input.meetLink}`
      : `Clinic Location: ${clinicAddress}`,
    courierFormatted
      ? `Medicine Courier Address: ${courierFormatted}${
          input.estimatedCourierCharge
            ? ` (Estimated Courier 500g parcel: ${input.estimatedCourierCharge} — billed separately from consultation fee)`
            : " (Courier charges extra)"
        }`
      : null,
    input.symptomsNotes?.trim() ? `Notes: ${input.symptomsNotes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${recipient}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildRescheduledWhatsAppUrl(input: {
  bookingReference: string;
  patientName: string;
  patientPhone: string;
  appointmentDate: string;
  timeSlot: string;
  consultationMode: ConsultationMode;
  meetLink?: string | null;
}): string {
  const lines = [
    `Namaste ${input.patientName},`,
    `Your consultation (${input.bookingReference}) with ${CLINIC_CONFIG.leadPhysician.name} at ${CLINIC_CONFIG.brandName} has been rescheduled.`,
    `New Date & Time: ${formatReadableDate(input.appointmentDate)} at ${input.timeSlot}`,
    input.consultationMode === "online-video" && input.meetLink
      ? `Google Meet Link: ${input.meetLink}`
      : `Clinic Location: ${CLINIC_CONFIG.address.fullDisplay}`,
    "Please reply here if you need any assistance.",
  ];
  return `https://wa.me/91${input.patientPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function toUtcCompactStamp(dateStr: string, time24: string): string {
  // Convert IST (+05:30) wall-clock date+time to UTC compact stamp YYYYMMDDTHHmmssZ
  const isoIst = `${dateStr}T${time24}:00+05:30`;
  const utc = new Date(isoIst);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${utc.getUTCFullYear()}${pad(utc.getUTCMonth() + 1)}${pad(utc.getUTCDate())}T${pad(utc.getUTCHours())}${pad(utc.getUTCMinutes())}${pad(utc.getUTCSeconds())}Z`;
}

export function buildGoogleCalendarTemplateUrl(
  input: ConfirmationLinksInput,
): string {
  const slot = findSlotTemplate(input.timeSlot);
  const start24 = slot?.start24 ?? "10:00";
  const end24 = slot?.end24 ?? "10:30";

  const startStamp = toUtcCompactStamp(input.appointmentDate, start24);
  const endStamp = toUtcCompactStamp(input.appointmentDate, end24);

  const modePrefix =
    input.consultationMode === "online-video"
      ? "[Video Consult]"
      : "[In-Clinic]";
  const title = `${modePrefix} ${input.patientName} - ${input.concernName} (${input.bookingReference})`;
  const location =
    input.consultationMode === "online-video"
      ? (input.meetLink ?? "Online Google Meet Consultation")
      : CLINIC_CONFIG.address.fullDisplay;

  const courierFormatted = formatCourierAddress({
    deliveryAddress: input.deliveryAddress,
    deliveryLandmark: input.deliveryLandmark,
    deliveryCity: input.deliveryCity,
    deliveryState: input.deliveryState,
    deliveryPincode: input.deliveryPincode,
  });

  const detailsParts = [
    `Booking Reference: ${input.bookingReference}`,
    `Physician: ${input.doctorName}`,
    `Patient: ${input.patientName} (+91 ${input.patientPhone})`,
    input.alternatePhone ? `Alternate Phone: +91 ${input.alternatePhone}` : null,
    `Concern: ${input.concernName}`,
    `Consultation Mode: ${input.consultationMode === "online-video" ? "Online Video Consultation (India)" : IN_CLINIC_MODE_DISPLAY}`,
    input.meetLink ? `Google Meet: ${input.meetLink}` : null,
    courierFormatted ? `Courier Delivery Address: ${courierFormatted}` : null,
    input.estimatedCourierCharge
      ? `Estimated Courier (500g approx.): ${input.estimatedCourierCharge}`
      : null,
    `Clinic Address: ${CLINIC_CONFIG.address.fullDisplay}`,
    `Clinic Helpline: ${CLINIC_CONFIG.phoneDisplay}`,
  ].filter(Boolean);

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startStamp}/${endStamp}`,
    details: detailsParts.join("\n"),
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildIcsCalendarFile(input: ConfirmationLinksInput): string {
  const slot = findSlotTemplate(input.timeSlot);
  const start24 = slot?.start24 ?? "10:00";
  const end24 = slot?.end24 ?? "10:30";

  const dtStart = toUtcCompactStamp(input.appointmentDate, start24);
  const dtEnd = toUtcCompactStamp(input.appointmentDate, end24);
  const nowUtc = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const dtStamp = `${nowUtc.getUTCFullYear()}${pad(nowUtc.getUTCMonth() + 1)}${pad(nowUtc.getUTCDate())}T${pad(nowUtc.getUTCHours())}${pad(nowUtc.getUTCMinutes())}${pad(nowUtc.getUTCSeconds())}Z`;

  const location =
    input.consultationMode === "online-video"
      ? (input.meetLink ?? "Online Google Meet Video Consultation")
      : CLINIC_CONFIG.address.fullDisplay;

  const courierFormatted = formatCourierAddress({
    deliveryAddress: input.deliveryAddress,
    deliveryLandmark: input.deliveryLandmark,
    deliveryCity: input.deliveryCity,
    deliveryState: input.deliveryState,
    deliveryPincode: input.deliveryPincode,
  });

  const descriptionLines = [
    `Booking Reference: ${input.bookingReference}`,
    `Physician: ${input.doctorName} (${CLINIC_CONFIG.leadPhysician.credential})`,
    `Patient: ${input.patientName} (+91 ${input.patientPhone})`,
    input.alternatePhone ? `Alternate Phone: +91 ${input.alternatePhone}` : "",
    `Concern: ${input.concernName}`,
    input.meetLink ? `Google Meet Link: ${input.meetLink}` : "",
    courierFormatted ? `Courier Address: ${courierFormatted}` : "",
    input.estimatedCourierCharge
      ? `Estimated Courier (500g approx.): ${input.estimatedCourierCharge}`
      : "",
    `Clinic: ${CLINIC_CONFIG.address.fullDisplay}`,
    `Phone: ${CLINIC_CONFIG.phoneDisplay}`,
  ].filter(Boolean);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Homeokriti Clinic//SaaS Operations Engine//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${input.bookingReference}@homeokriti.com`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`Homeokriti Consult — ${input.doctorName} (${input.bookingReference})`)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join("\n"))}`,
    `LOCATION:${escapeIcsText(location)}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Homeokriti Consultation Reminder (30 min)",
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Homeokriti Consultation Starting in 10 Minutes",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
