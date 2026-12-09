/**
 * Homeokriti Clinical Platform — Supabase Client & Demo Fallback Store
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Provides safe environment checks for NEXT_PUBLIC_SUPABASE_URL,
 * NEXT_PUBLIC_SUPABASE_ANON_KEY, and server-only SUPABASE_SERVICE_ROLE_KEY,
 * along with an in-memory + browser localStorage demo store fallback and
 * legacy column compatibility encoding so bookings, UPI verification, courier
 * address updates, and rescheduling operate smoothly before and after schema migration.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  addDaysToIsoDate,
  getConsultationFee,
  getOnlineConsultationFee,
  getTodayIstDateString,
  type AppointmentStatus,
  type ConsultationMode,
  type PatientGender,
  type PaymentMode,
  type PaymentStatus,
} from "@/lib/slots";

export interface DoctorRecord {
  id: string;
  slug: string;
  name: string;
  qualification: string;
  specialty: string;
  consultation_fee_clinic: number | null;
  consultation_fee_online: number;
  is_active: boolean;
}

export interface AppointmentRecord {
  id: string;
  booking_reference: string;
  doctor_id: string;
  patient_name: string;
  patient_phone: string;
  alternate_phone: string | null;
  patient_age: number | null;
  patient_gender: PatientGender | null;
  consultation_mode: ConsultationMode;
  concern_slug: string;
  concern_name: string;
  symptoms_notes: string | null;
  appointment_date: string;
  time_slot: string;
  status: AppointmentStatus;
  consultation_fee: number | null;
  payment_mode: PaymentMode;
  payment_status: PaymentStatus;
  upi_transaction_ref: string | null;
  delivery_address: string | null;
  delivery_landmark: string | null;
  delivery_city: string | null;
  delivery_state: string | null;
  delivery_pincode: string | null;
  courier_charge_acknowledged: boolean;
  estimated_courier_charge: string | null;
  rescheduled_count: number;
  meet_link: string | null;
  calendar_event_id: string | null;
  created_at: string;
}

export interface SupabaseEnvStatus {
  isConfigured: boolean;
  hasServiceRole: boolean;
  url: string | null;
  anonKey: string | null;
  serviceRoleKey: string | null;
}

export const DEFAULT_DEMO_DOCTOR: DoctorRecord = {
  id: "11111111-1111-4111-8111-111111111111",
  slug: "dr-kritika-sharma",
  name: CLINIC_CONFIG.leadPhysician.name,
  qualification: CLINIC_CONFIG.leadPhysician.credential,
  specialty: "Classical Constitutional & Integrative Homoeopathy",
  consultation_fee_clinic: null,
  consultation_fee_online: getOnlineConsultationFee(),
  is_active: true,
};

const DEMO_STORAGE_KEY = "homeokriti-demo-appointments-v2";
const LEGACY_PAY_META_PATTERN =
  /\n?\[HK-PAY\|method=([^|\]]+)\|fee=(\d+)\|status=([^|\]]+)\|utr=([^\]]*)\]$/;
const EXTENDED_META_PREFIX = "\n[HK-META]";
const EXTENDED_META_PATTERN = /\n?\[HK-META\](.+)$/;

export interface FallbackAppointmentMeta {
  paymentMode: PaymentMode;
  consultationFee: number | null;
  paymentStatus: PaymentStatus;
  upiTransactionRef: string | null;
  alternatePhone: string | null;
  deliveryAddress: string | null;
  deliveryLandmark: string | null;
  deliveryCity: string | null;
  deliveryState: string | null;
  deliveryPincode: string | null;
  courierChargeAcknowledged: boolean;
  estimatedCourierCharge?: string | null;
  rescheduledCount: number;
}

export function encodeFallbackAppointmentMeta(
  notes: string | null,
  meta: FallbackAppointmentMeta,
): string {
  const cleanNotes = stripFallbackAppointmentMeta(notes);
  const serialized = JSON.stringify(meta);
  return cleanNotes
    ? `${cleanNotes}${EXTENDED_META_PREFIX}${serialized}`
    : `[HK-META]${serialized}`;
}

export function stripFallbackAppointmentMeta(
  notes: string | null,
): string | null {
  if (!notes) return null;
  const stripped = notes
    .replace(EXTENDED_META_PATTERN, "")
    .replace(LEGACY_PAY_META_PATTERN, "")
    .trim();
  return stripped || null;
}

function parseExtendedFallbackMeta(
  notes: string | null,
): Partial<FallbackAppointmentMeta> | null {
  if (!notes) return null;
  const match = notes.match(EXTENDED_META_PATTERN);
  if (!match?.[1]) return null;
  try {
    return JSON.parse(match[1]) as Partial<FallbackAppointmentMeta>;
  } catch {
    return null;
  }
}

function normalizePaymentModeValue(
  rawMode: unknown,
  legacyMethod: unknown,
  fallbackMetaMode: unknown,
  consultationMode: ConsultationMode,
): PaymentMode {
  const candidate = rawMode ?? fallbackMetaMode ?? legacyMethod;
  if (candidate === "upi-advance" || candidate === "upi-qr" || candidate === "international-whatsapp") {
    return "upi-advance";
  }
  if (candidate === "pay-at-clinic") {
    return "pay-at-clinic";
  }
  return consultationMode === "online-video" ? "upi-advance" : "pay-at-clinic";
}

function normalizePaymentStatusValue(
  rawStatus: unknown,
  fallbackMetaStatus: unknown,
  paymentMode: PaymentMode,
): PaymentStatus {
  const candidate = rawStatus ?? fallbackMetaStatus;
  if (candidate === "verified" || candidate === "waived" || candidate === "verification_pending") {
    return candidate;
  }
  if (candidate === "pending" || candidate === "unpaid") {
    return "pending";
  }
  return paymentMode === "upi-advance" ? "verification_pending" : "pending";
}

export function normalizeAppointmentRecord(
  raw: Partial<AppointmentRecord> & Record<string, unknown>,
): AppointmentRecord {
  const mode: ConsultationMode =
    raw.consultation_mode === "online-video" ? "online-video" : "in-clinic";
  const rawNotes =
    typeof raw.symptoms_notes === "string" ? raw.symptoms_notes : null;
  const extendedMeta = parseExtendedFallbackMeta(rawNotes);
  const legacyMetaMatch = rawNotes?.match(LEGACY_PAY_META_PATTERN);

  const paymentMode = normalizePaymentModeValue(
    raw.payment_mode,
    raw.payment_method ?? legacyMetaMatch?.[1],
    extendedMeta?.paymentMode,
    mode,
  );

  const paymentStatus = normalizePaymentStatusValue(
    raw.payment_status,
    extendedMeta?.paymentStatus ?? legacyMetaMatch?.[3],
    paymentMode,
  );

  const parsedFee: number | null =
    mode === "in-clinic"
      ? null
      : typeof raw.consultation_fee === "number"
        ? raw.consultation_fee
        : extendedMeta && "consultationFee" in extendedMeta
          ? (extendedMeta.consultationFee ?? null)
          : legacyMetaMatch?.[2]
            ? Number(legacyMetaMatch[2])
            : getConsultationFee(mode);

  const rawRef =
    raw.upi_transaction_ref ??
    raw.utr_number ??
    extendedMeta?.upiTransactionRef ??
    legacyMetaMatch?.[4];
  const parsedRef =
    typeof rawRef === "string" && rawRef.trim() ? rawRef.trim() : null;

  const rawAltPhone = raw.alternate_phone ?? extendedMeta?.alternatePhone;
  const parsedAltPhone =
    typeof rawAltPhone === "string" && rawAltPhone.trim()
      ? rawAltPhone.trim()
      : null;

  const pickOptionalText = (
    directVal: unknown,
    metaVal: string | null | undefined,
  ): string | null => {
    const val = directVal ?? metaVal;
    return typeof val === "string" && val.trim() ? val.trim() : null;
  };

  const parsedRescheduledCount =
    typeof raw.rescheduled_count === "number" &&
    Number.isFinite(raw.rescheduled_count)
      ? Math.max(0, Math.floor(raw.rescheduled_count))
      : typeof extendedMeta?.rescheduledCount === "number"
        ? Math.max(0, Math.floor(extendedMeta.rescheduledCount))
        : 0;

  return {
    id: String(raw.id ?? ""),
    booking_reference: String(raw.booking_reference ?? ""),
    doctor_id: String(raw.doctor_id ?? DEFAULT_DEMO_DOCTOR.id),
    patient_name: String(raw.patient_name ?? ""),
    patient_phone: String(raw.patient_phone ?? ""),
    alternate_phone: parsedAltPhone,
    patient_age: typeof raw.patient_age === "number" ? raw.patient_age : null,
    patient_gender: (raw.patient_gender as PatientGender | null) ?? null,
    consultation_mode: mode,
    concern_slug: String(raw.concern_slug ?? "general-constitutional"),
    concern_name: String(
      raw.concern_name ?? "General Constitutional Evaluation",
    ),
    symptoms_notes: stripFallbackAppointmentMeta(rawNotes),
    appointment_date: String(raw.appointment_date ?? ""),
    time_slot: String(raw.time_slot ?? ""),
    status: (raw.status as AppointmentStatus) ?? "confirmed",
    consultation_fee:
      mode === "in-clinic"
        ? null
        : typeof parsedFee === "number" && Number.isFinite(parsedFee)
          ? parsedFee
          : getOnlineConsultationFee(),
    payment_mode: paymentMode,
    payment_status: paymentStatus,
    upi_transaction_ref: parsedRef,
    delivery_address: pickOptionalText(
      raw.delivery_address,
      extendedMeta?.deliveryAddress,
    ),
    delivery_landmark: pickOptionalText(
      raw.delivery_landmark,
      extendedMeta?.deliveryLandmark,
    ),
    delivery_city: pickOptionalText(
      raw.delivery_city,
      extendedMeta?.deliveryCity,
    ),
    delivery_state: pickOptionalText(
      raw.delivery_state,
      extendedMeta?.deliveryState,
    ),
    delivery_pincode: pickOptionalText(
      raw.delivery_pincode,
      extendedMeta?.deliveryPincode,
    ),
    courier_charge_acknowledged: Boolean(
      raw.courier_charge_acknowledged ??
        extendedMeta?.courierChargeAcknowledged ??
        false,
    ),
    estimated_courier_charge: pickOptionalText(
      raw.estimated_courier_charge,
      extendedMeta?.estimatedCourierCharge,
    ),
    rescheduled_count: parsedRescheduledCount,
    meet_link: typeof raw.meet_link === "string" ? raw.meet_link : null,
    calendar_event_id:
      typeof raw.calendar_event_id === "string" ? raw.calendar_event_id : null,
    created_at: String(raw.created_at ?? new Date().toISOString()),
  };
}

function isNonPlaceholderEnv(
  value: string | undefined,
  placeholderTokens: readonly string[],
): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  const lowered = trimmed.toLowerCase();
  for (const token of placeholderTokens) {
    if (lowered.includes(token)) return null;
  }
  return trimmed;
}

/**
 * Safely inspects Supabase environment variables without throwing when keys
 * are absent or still set to .env.example template placeholders.
 */
export function getSupabaseEnvStatus(): SupabaseEnvStatus {
  const rawUrl = isNonPlaceholderEnv(process.env.NEXT_PUBLIC_SUPABASE_URL, [
    "your-project-ref",
    "your-supabase",
  ]);
  const validUrl =
    rawUrl && /^https?:\/\/.+/i.test(rawUrl) ? rawUrl : null;

  const anonKey = isNonPlaceholderEnv(
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    ["your-supabase-anon-key"],
  );

  const serviceRoleKey =
    typeof window === "undefined"
      ? isNonPlaceholderEnv(process.env.SUPABASE_SERVICE_ROLE_KEY, [
          "your-supabase-service-role-key",
        ])
      : null;

  return {
    isConfigured: Boolean(validUrl && (anonKey || serviceRoleKey)),
    hasServiceRole: Boolean(validUrl && serviceRoleKey),
    url: validUrl,
    anonKey,
    serviceRoleKey,
  };
}

let cachedBrowserClient: SupabaseClient | null = null;
let cachedServerClient: SupabaseClient | null = null;

/**
 * Returns a browser-safe Supabase client when public env vars are configured,
 * or null when operating in local demo fallback mode.
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  const status = getSupabaseEnvStatus();
  if (!status.url || !status.anonKey) return null;
  if (!cachedBrowserClient) {
    cachedBrowserClient = createClient(status.url, status.anonKey);
  }
  return cachedBrowserClient;
}

/**
 * Returns a server-only Supabase client preferring SUPABASE_SERVICE_ROLE_KEY,
 * falling back to NEXT_PUBLIC_SUPABASE_ANON_KEY, or null in demo mode.
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    return getSupabaseBrowserClient();
  }
  const status = getSupabaseEnvStatus();
  const key = status.serviceRoleKey ?? status.anonKey;
  if (!status.url || !key) return null;

  if (!cachedServerClient) {
    cachedServerClient = createClient(status.url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedServerClient;
}

// -----------------------------------------------------------------------------
// Graceful In-Memory + LocalStorage Demo Store (Active When Supabase Unset)
// -----------------------------------------------------------------------------
interface DemoGlobalStore {
  doctors: DoctorRecord[];
  appointments: AppointmentRecord[];
}

const globalForDemo = globalThis as typeof globalThis & {
  __homeokritiDemoStore?: DemoGlobalStore;
};

function createInitialSeedAppointments(): AppointmentRecord[] {
  const today = getTodayIstDateString();
  const tomorrow = addDaysToIsoDate(today, 1);
  const videoFee = getOnlineConsultationFee();

  return [
    {
      id: "demo-appt-1001",
      booking_reference: "HK-2026-1042",
      doctor_id: DEFAULT_DEMO_DOCTOR.id,
      patient_name: "Ananya Verma",
      patient_phone: "9811456720",
      alternate_phone: null,
      patient_age: 29,
      patient_gender: "female",
      consultation_mode: "in-clinic",
      concern_slug: "pcod-pcos",
      concern_name: "PCOD / PCOS & Hormonal Balance",
      symptoms_notes: "Irregular cycles for 8 months, mild fatigue.",
      appointment_date: today,
      time_slot: "10:00 AM",
      status: "completed",
      consultation_fee: null,
      payment_mode: "pay-at-clinic",
      payment_status: "verified",
      upi_transaction_ref: null,
      delivery_address: null,
      delivery_landmark: null,
      delivery_city: null,
      delivery_state: null,
      delivery_pincode: null,
      courier_charge_acknowledged: false,
      estimated_courier_charge: null,
      rescheduled_count: 0,
      meet_link: null,
      calendar_event_id: "hk-cal-hk-2026-1042",
      created_at: `${today}T04:15:00.000Z`,
    },
    {
      id: "demo-appt-1002",
      booking_reference: "HK-2026-1089",
      doctor_id: DEFAULT_DEMO_DOCTOR.id,
      patient_name: "Rohan Malhotra",
      patient_phone: "9871234098",
      alternate_phone: "9811002244",
      patient_age: 34,
      patient_gender: "male",
      consultation_mode: "online-video",
      concern_slug: "psoriasis",
      concern_name: "Psoriasis",
      symptoms_notes: "Scalp and elbow plaques worsening in dry winter air.",
      appointment_date: today,
      time_slot: "11:00 AM",
      status: "confirmed",
      consultation_fee: videoFee,
      payment_mode: "upi-advance",
      payment_status: "verification_pending",
      upi_transaction_ref: "412398765432",
      delivery_address: "Flat 402, Lotus Residency, Sector 45",
      delivery_landmark: "Near Metro Station Gate 2",
      delivery_city: "Gurugram",
      delivery_state: "Haryana",
      delivery_pincode: "122003",
      courier_charge_acknowledged: true,
      estimated_courier_charge: "₹40 – ₹50",
      rescheduled_count: 0,
      meet_link: "https://meet.google.com/lookup/hk-2026-1089",
      calendar_event_id: "hk-cal-hk-2026-1089",
      created_at: `${today}T05:10:00.000Z`,
    },
    {
      id: "demo-appt-1003",
      booking_reference: "HK-2026-1124",
      doctor_id: DEFAULT_DEMO_DOCTOR.id,
      patient_name: "Meera Nair",
      patient_phone: "9958112233",
      alternate_phone: null,
      patient_age: 41,
      patient_gender: "female",
      consultation_mode: "in-clinic",
      concern_slug: "migraine",
      concern_name: "Migraine",
      symptoms_notes: "Right-sided pulsating headaches triggered by sunlight.",
      appointment_date: today,
      time_slot: "05:00 PM",
      status: "confirmed",
      consultation_fee: null,
      payment_mode: "pay-at-clinic",
      payment_status: "pending",
      upi_transaction_ref: null,
      delivery_address: null,
      delivery_landmark: null,
      delivery_city: null,
      delivery_state: null,
      delivery_pincode: null,
      courier_charge_acknowledged: false,
      estimated_courier_charge: null,
      rescheduled_count: 0,
      meet_link: null,
      calendar_event_id: "hk-cal-hk-2026-1124",
      created_at: `${today}T06:30:00.000Z`,
    },
    {
      id: "demo-appt-1004",
      booking_reference: "HK-2026-1158",
      doctor_id: DEFAULT_DEMO_DOCTOR.id,
      patient_name: "Kabir Bansal",
      patient_phone: "9810998877",
      alternate_phone: null,
      patient_age: 11,
      patient_gender: "male",
      consultation_mode: "online-video",
      concern_slug: "allergic-rhinitis",
      concern_name: "Allergic Rhinitis",
      symptoms_notes: "Morning sneezing spells and seasonal nasal congestion.",
      appointment_date: tomorrow,
      time_slot: "10:30 AM",
      status: "confirmed",
      consultation_fee: videoFee,
      payment_mode: "upi-advance",
      payment_status: "verified",
      upi_transaction_ref: "412300112233",
      delivery_address: "B-18, Greater Kailash Part 1",
      delivery_landmark: "Opposite M-Block Park",
      delivery_city: "New Delhi",
      delivery_state: "Delhi",
      delivery_pincode: "110048",
      courier_charge_acknowledged: true,
      estimated_courier_charge: "₹40 – ₹50",
      rescheduled_count: 0,
      meet_link: "https://meet.google.com/lookup/hk-2026-1158",
      calendar_event_id: "hk-cal-hk-2026-1158",
      created_at: `${today}T07:05:00.000Z`,
    },
  ];
}

export function getDemoStore(): DemoGlobalStore {
  if (!globalForDemo.__homeokritiDemoStore) {
    globalForDemo.__homeokritiDemoStore = {
      doctors: [DEFAULT_DEMO_DOCTOR],
      appointments: createInitialSeedAppointments(),
    };
  }
  return globalForDemo.__homeokritiDemoStore;
}

/**
 * Browser-side localStorage helpers so demo bookings persist smoothly across
 * local browser refreshes even before live Supabase credentials are added.
 */
export function loadBrowserDemoAppointments(): AppointmentRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((row) =>
          normalizeAppointmentRecord(
            row as Partial<AppointmentRecord> & Record<string, unknown>,
          ),
        )
      : [];
  } catch {
    return [];
  }
}

export function saveBrowserDemoAppointment(record: AppointmentRecord): void {
  if (typeof window === "undefined") return;
  try {
    const existing = loadBrowserDemoAppointments();
    const next = [
      normalizeAppointmentRecord(
        record as unknown as Partial<AppointmentRecord> &
          Record<string, unknown>,
      ),
      ...existing.filter((item) => item.id !== record.id),
    ];
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode restrictions cleanly
  }
}

export function updateBrowserDemoAppointment(
  id: string,
  patch: Partial<AppointmentRecord>,
): void {
  if (typeof window === "undefined") return;
  try {
    const existing = loadBrowserDemoAppointments();
    const next = existing.map((item) =>
      item.id === id ? { ...item, ...patch } : item,
    );
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors cleanly
  }
}

export function updateBrowserDemoAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): void {
  updateBrowserDemoAppointment(id, { status });
}
