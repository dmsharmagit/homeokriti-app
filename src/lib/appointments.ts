/**
 * Homeokriti Clinical Platform — Appointments Data & Booking Service
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Server-side data access layer unifying Supabase PostgreSQL operations with
 * the graceful demo fallback store, strict unified double-booking protection
 * across In-Clinic and Online Video modes, zero-fee UPI QR / UTR metadata,
 * medicine courier address validation, reschedule conflict checking,
 * Google Calendar real-time sync (create / update / cancel + mobile alerts),
 * and WhatsApp confirmation links.
 */
import crypto from "node:crypto";
import { getDiseaseBySlug, getSiteSettings } from "@/lib/contentService";
import { estimateCourierByPincode } from "@/lib/courierEstimator";
import {
  cancelCalendarEvent,
  createCalendarEvent,
  updateCalendarEvent,
} from "@/lib/googleCalendar";
import {
  CLINIC_TIME_SLOTS,
  buildGoogleCalendarTemplateUrl,
  buildIcsCalendarFile,
  buildWhatsAppConfirmationUrl,
  findSlotTemplate,
  getConsultationFee,
  getTodayIstDateString,
  isSundayIsoDate,
  isValidIsoDate,
  normalizeIndianPhone,
  normalizeIndianPincode,
  normalizeUtrNumber,
  type AppointmentStatus,
  type ConsultationMode,
  type PatientGender,
  type PaymentMode,
  type PaymentStatus,
  type SlotAvailabilityItem,
} from "@/lib/slots";
import {
  DEFAULT_DEMO_DOCTOR,
  encodeFallbackAppointmentMeta,
  getDemoStore,
  getSupabaseServerClient,
  normalizeAppointmentRecord,
  type AppointmentRecord,
  type DoctorRecord,
} from "@/lib/supabase";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isLegacySchemaError(error: {
  code?: string;
  message?: string;
}): boolean {
  return (
    error.code === "PGRST204" ||
    error.code === "42703" ||
    error.code === "23514" ||
    Boolean(error.message?.includes("Could not find the"))
  );
}

function isConsultationFeeNotNullError(error: {
  code?: string;
  message?: string;
}): boolean {
  return (
    error.code === "23502" &&
    Boolean(error.message?.toLowerCase().includes("consultation_fee"))
  );
}

export class BookingServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = "BookingServiceError";
    this.statusCode = statusCode;
  }
}

export async function resolveActiveDoctor(
  doctorIdOrSlug?: string | null,
): Promise<{ doctor: DoctorRecord; storageMode: "supabase" | "demo" }> {
  const client = getSupabaseServerClient();
  const target = doctorIdOrSlug?.trim() || DEFAULT_DEMO_DOCTOR.slug;

  if (!client) {
    const store = getDemoStore();
    const matched =
      store.doctors.find(
        (doc) => doc.is_active && (doc.id === target || doc.slug === target),
      ) ?? store.doctors[0];
    return { doctor: matched ?? DEFAULT_DEMO_DOCTOR, storageMode: "demo" };
  }

  let query = client
    .from("doctors")
    .select(
      "id, slug, name, qualification, specialty, consultation_fee_clinic, consultation_fee_online, is_active",
    )
    .eq("is_active", true);

  if (UUID_REGEX.test(target)) {
    query = query.eq("id", target);
  } else {
    query = query.eq("slug", target);
  }

  const { data, error } = await query.maybeSingle();

  if (error) {
    throw new BookingServiceError(
      `Unable to load practitioner profile: ${error.message}`,
      500,
    );
  }

  if (!data) {
    throw new BookingServiceError(
      "Requested active practitioner was not found.",
      404,
    );
  }

  return {
    doctor: data as DoctorRecord,
    storageMode: "supabase",
  };
}

export interface SlotAvailabilityResponse {
  date: string;
  isSunday: boolean;
  doctor: DoctorRecord;
  storageMode: "supabase" | "demo";
  unifiedSlotLocking: boolean;
  fees: {
    inClinic: number | null;
    onlineVideo: number;
  };
  slots: SlotAvailabilityItem[];
  bookedCount: number;
  availableCount: number;
}

/**
 * Returns slot availability for `(doctor_id, appointment_date)` locked
 * unified across BOTH `in-clinic` and `online-video` consultations.
 */
export async function getSlotsForDate(
  date: string,
  doctorIdOrSlug?: string | null,
): Promise<SlotAvailabilityResponse> {
  if (!isValidIsoDate(date)) {
    throw new BookingServiceError(
      "Invalid date format. Expected YYYY-MM-DD.",
      400,
    );
  }

  const { doctor, storageMode } = await resolveActiveDoctor(doctorIdOrSlug);
  const bookedSet = new Set<string>();

  if (storageMode === "demo") {
    const store = getDemoStore();
    for (const appt of store.appointments) {
      if (
        appt.doctor_id === doctor.id &&
        appt.appointment_date === date &&
        appt.status !== "cancelled"
      ) {
        bookedSet.add(appt.time_slot);
      }
    }
  } else {
    const client = getSupabaseServerClient()!;
    // Unified doctor calendar query: locks across both in-clinic and online-video.
    const { data, error } = await client
      .from("appointments")
      .select("time_slot")
      .eq("doctor_id", doctor.id)
      .eq("appointment_date", date)
      .neq("status", "cancelled");

    if (!error && data) {
      for (const row of data as Array<{ time_slot: string }>) {
        bookedSet.add(row.time_slot);
      }
    } else {
      const { data: rpcData, error: rpcError } = await client.rpc(
        "get_unavailable_slots",
        {
          p_doctor_id: doctor.id,
          p_date: date,
        },
      );

      if (rpcError) {
        throw new BookingServiceError(
          `Unable to query slot availability: ${rpcError.message}`,
          500,
        );
      }

      for (const row of (rpcData ?? []) as Array<{ time_slot: string }>) {
        bookedSet.add(row.time_slot);
      }
    }
  }

  const slots: SlotAvailabilityItem[] = CLINIC_TIME_SLOTS.map((template) => ({
    ...template,
    unavailable: bookedSet.has(template.timeSlot),
  }));

  const bookedCount = slots.filter((slot) => slot.unavailable).length;

  return {
    date,
    isSunday: isSundayIsoDate(date),
    doctor,
    storageMode,
    unifiedSlotLocking: true,
    fees: {
      inClinic: null,
      onlineVideo: getConsultationFee("online-video") ?? 100,
    },
    slots,
    bookedCount,
    availableCount: slots.length - bookedCount,
  };
}

export interface CreateAppointmentInput {
  doctorId?: string | null;
  patientName: string;
  patientPhone: string;
  alternatePhone?: string | null;
  patientAge?: number | string | null;
  patientGender?: string | null;
  consultationMode: string;
  concernSlug?: string | null;
  concernName?: string | null;
  symptomsNotes?: string | null;
  appointmentDate: string;
  timeSlot: string;
  paymentMode?: string | null;
  paymentMethod?: string | null;
  consultationFee?: number | null;
  upiTransactionRef?: string | null;
  utrNumber?: string | null;
  deliveryAddress?: string | null;
  deliveryLandmark?: string | null;
  deliveryCity?: string | null;
  deliveryState?: string | null;
  deliveryPincode?: string | null;
  estimatedCourierCharge?: string | null;
  courierChargeAcknowledged?: boolean;
}

export interface CreateAppointmentResult {
  appointment: AppointmentRecord;
  doctor: DoctorRecord;
  bookingReference: string;
  meetLink: string | null;
  whatsAppUrl: string;
  googleCalendarUrl: string;
  icsContent: string;
  calendarSource: "google-calendar" | "local-fallback";
  storageMode: "supabase" | "demo";
}

function generateBookingReference(appointmentDate: string): string {
  const year = appointmentDate.slice(0, 4) || "2026";
  const suffix = crypto.randomInt(1000, 9999);
  return `HK-${year}-${suffix}`;
}

export async function createAppointment(
  rawInput: CreateAppointmentInput,
): Promise<CreateAppointmentResult> {
  const patientName = rawInput.patientName?.trim() ?? "";
  if (patientName.length < 2) {
    throw new BookingServiceError(
      "Please enter the patient's full name (at least 2 characters).",
      400,
    );
  }

  const normalizedPhone = normalizeIndianPhone(rawInput.patientPhone ?? "");
  if (!normalizedPhone) {
    throw new BookingServiceError(
      "Please enter a valid 10-digit Indian mobile number.",
      400,
    );
  }

  let normalizedAltPhone: string | null = null;
  const rawAltPhone = rawInput.alternatePhone?.trim() ?? "";
  if (rawAltPhone) {
    const validAlt = normalizeIndianPhone(rawAltPhone);
    if (!validAlt) {
      throw new BookingServiceError(
        "Alternate phone must be a valid 10-digit Indian mobile number.",
        400,
      );
    }
    normalizedAltPhone = validAlt;
  }

  const appointmentDate = rawInput.appointmentDate?.trim() ?? "";
  if (!isValidIsoDate(appointmentDate)) {
    throw new BookingServiceError(
      "Please select a valid consultation date (YYYY-MM-DD).",
      400,
    );
  }

  const todayIst = getTodayIstDateString();
  if (appointmentDate < todayIst) {
    throw new BookingServiceError(
      "Consultation date cannot be in the past. Please choose today or an upcoming date.",
      400,
    );
  }

  const timeSlot = rawInput.timeSlot?.trim() ?? "";
  if (!findSlotTemplate(timeSlot)) {
    throw new BookingServiceError(
      "Please select a valid clinic consultation time slot.",
      400,
    );
  }

  const rawMode = rawInput.consultationMode?.trim();
  const consultationMode: ConsultationMode | null =
    rawMode === "in-clinic"
      ? "in-clinic"
      : rawMode === "online-video" || rawMode === "video"
        ? "online-video"
        : null;

  if (!consultationMode) {
    throw new BookingServiceError(
      "Consultation mode must be 'in-clinic' or 'online-video'.",
      400,
    );
  }

  let parsedAge: number | null = null;
  if (
    rawInput.patientAge !== undefined &&
    rawInput.patientAge !== null &&
    String(rawInput.patientAge).trim() !== ""
  ) {
    const numericAge = Number(rawInput.patientAge);
    if (!Number.isInteger(numericAge) || numericAge < 0 || numericAge > 120) {
      throw new BookingServiceError(
        "Patient age must be a whole number between 0 and 120.",
        400,
      );
    }
    parsedAge = numericAge;
  }

  const rawGender = rawInput.patientGender?.trim().toLowerCase() ?? "";
  const validGenders: readonly PatientGender[] = [
    "female",
    "male",
    "other",
    "prefer-not-to-say",
  ];
  const parsedGender: PatientGender | null = validGenders.includes(
    rawGender as PatientGender,
  )
    ? (rawGender as PatientGender)
    : null;

  const concernSlug =
    rawInput.concernSlug?.trim() || "general-constitutional";
  const [matchedDisease, siteSettings] = await Promise.all([
    concernSlug !== "general-constitutional"
      ? getDiseaseBySlug(concernSlug)
      : Promise.resolve(undefined),
    getSiteSettings(),
  ]);
  const concernName =
    rawInput.concernName?.trim() ||
    matchedDisease?.name ||
    "General Constitutional Evaluation";

  const symptomsNotes = rawInput.symptomsNotes?.trim() || null;
  const expectedOnlineFee =
    siteSettings.onlineConsultationFee ??
    getConsultationFee("online-video") ??
    100;
  const consultationFee =
    consultationMode === "in-clinic"
      ? null
      : typeof rawInput.consultationFee === "number" &&
          Number.isFinite(rawInput.consultationFee) &&
          rawInput.consultationFee === expectedOnlineFee
        ? Math.round(rawInput.consultationFee)
        : expectedOnlineFee;

  // Delivery address validation (strictly required for online-video)
  let deliveryAddress: string | null = null;
  let deliveryLandmark: string | null = null;
  let deliveryCity: string | null = null;
  let deliveryState: string | null = null;
  let deliveryPincode: string | null = null;
  let courierChargeAcknowledged = false;

  if (consultationMode === "online-video") {
    deliveryAddress = rawInput.deliveryAddress?.trim() || "";
    deliveryLandmark = rawInput.deliveryLandmark?.trim() || null;
    deliveryCity = rawInput.deliveryCity?.trim() || "";
    deliveryState = rawInput.deliveryState?.trim() || "";
    deliveryPincode = normalizeIndianPincode(rawInput.deliveryPincode ?? "");
    courierChargeAcknowledged = Boolean(rawInput.courierChargeAcknowledged);

    if (deliveryAddress.length < 5) {
      throw new BookingServiceError(
        "Please enter your complete delivery address (House/Flat No., Building & Street/Colony) for medicine courier.",
        400,
      );
    }
    if (deliveryCity.length < 2) {
      throw new BookingServiceError(
        "Please enter your delivery city.",
        400,
      );
    }
    if (deliveryState.length < 2) {
      throw new BookingServiceError(
        "Please select your delivery state.",
        400,
      );
    }
    if (!deliveryPincode) {
      throw new BookingServiceError(
        "Please enter a valid 6-digit Indian PIN code (e.g., 121005).",
        400,
      );
    }
    if (!courierChargeAcknowledged) {
      throw new BookingServiceError(
        "Please acknowledge that medicine courier charges are extra and not included in the consultation fee.",
        400,
      );
    }
  }

  const estimatedCourierCharge =
    consultationMode === "online-video"
      ? (estimateCourierByPincode(deliveryPincode ?? "")?.chargeRange ??
          (rawInput.estimatedCourierCharge?.trim() || null))
      : null;

  // Payment mode & optional 12-digit UTR / UPI Transaction Ref
  let paymentMode: PaymentMode;
  let paymentStatus: PaymentStatus;
  let upiTransactionRef: string | null = null;

  if (consultationMode === "in-clinic") {
    paymentMode = "pay-at-clinic";
    paymentStatus = "pending";
  } else {
    paymentMode = "upi-advance";
    const rawRef = (
      rawInput.upiTransactionRef ??
      rawInput.utrNumber ??
      ""
    ).trim();
    if (rawRef) {
      const normalizedRef = normalizeUtrNumber(rawRef);
      if (!normalizedRef) {
        throw new BookingServiceError(
          "UPI Transaction ID / UTR must be a valid 12-digit numeric reference.",
          400,
        );
      }
      upiTransactionRef = normalizedRef;
      paymentStatus = "verification_pending";
    } else {
      upiTransactionRef = null;
      paymentStatus = "pending";
    }
  }

  // Unified practitioner & slot availability check across both modes
  const slotCheck = await getSlotsForDate(appointmentDate, rawInput.doctorId);
  const requestedSlot = slotCheck.slots.find((s) => s.timeSlot === timeSlot);

  if (!requestedSlot || requestedSlot.unavailable) {
    throw new BookingServiceError(
      `The ${timeSlot} slot on ${appointmentDate} is already booked. Please select another available slot.`,
      409,
    );
  }

  const bookingReference = generateBookingReference(appointmentDate);
  const calendarResult = await createCalendarEvent({
    bookingReference,
    doctorName: slotCheck.doctor.name,
    patientName,
    patientPhone: normalizedPhone,
    alternatePhone: normalizedAltPhone,
    consultationMode,
    concernName,
    appointmentDate,
    timeSlot,
    symptomsNotes,
    consultationFee,
    paymentMode,
    paymentStatus,
    upiTransactionRef,
    deliveryAddress,
    deliveryLandmark,
    deliveryCity,
    deliveryState,
    deliveryPincode,
    courierChargeAcknowledged,
    estimatedCourierCharge,
    rescheduledCount: 0,
  });

  let createdRecord: AppointmentRecord;

  if (slotCheck.storageMode === "demo") {
    const store = getDemoStore();
    const conflict = store.appointments.some(
      (item) =>
        item.doctor_id === slotCheck.doctor.id &&
        item.appointment_date === appointmentDate &&
        item.time_slot === timeSlot &&
        item.status !== "cancelled",
    );

    if (conflict) {
      throw new BookingServiceError(
        `The ${timeSlot} slot on ${appointmentDate} is already booked. Please pick another time.`,
        409,
      );
    }

    createdRecord = {
      id: `demo-appt-${crypto.randomUUID()}`,
      booking_reference: bookingReference,
      doctor_id: slotCheck.doctor.id,
      patient_name: patientName,
      patient_phone: normalizedPhone,
      alternate_phone: normalizedAltPhone,
      patient_age: parsedAge,
      patient_gender: parsedGender,
      consultation_mode: consultationMode,
      concern_slug: concernSlug,
      concern_name: concernName,
      symptoms_notes: symptomsNotes,
      appointment_date: appointmentDate,
      time_slot: timeSlot,
      status: "confirmed",
      consultation_fee: consultationFee,
      payment_mode: paymentMode,
      payment_status: paymentStatus,
      upi_transaction_ref: upiTransactionRef,
      delivery_address: deliveryAddress,
      delivery_landmark: deliveryLandmark,
      delivery_city: deliveryCity,
      delivery_state: deliveryState,
      delivery_pincode: deliveryPincode,
      courier_charge_acknowledged: courierChargeAcknowledged,
      estimated_courier_charge: estimatedCourierCharge,
      rescheduled_count: 0,
      meet_link: calendarResult.meetLink,
      calendar_event_id: calendarResult.calendarEventId,
      created_at: new Date().toISOString(),
    };

    store.appointments.unshift(createdRecord);
  } else {
    const client = getSupabaseServerClient()!;
    const baseInsert = {
      booking_reference: bookingReference,
      doctor_id: slotCheck.doctor.id,
      patient_name: patientName,
      patient_phone: normalizedPhone,
      patient_age: parsedAge,
      patient_gender: parsedGender,
      consultation_mode: consultationMode,
      concern_slug: concernSlug,
      concern_name: concernName,
      symptoms_notes: symptomsNotes,
      appointment_date: appointmentDate,
      time_slot: timeSlot,
      status: "confirmed",
      meet_link: calendarResult.meetLink,
      calendar_event_id: calendarResult.calendarEventId,
    };

    const fullInsertPayload = {
      ...baseInsert,
      alternate_phone: normalizedAltPhone,
      consultation_fee: consultationFee,
      payment_mode: paymentMode,
      payment_status: paymentStatus,
      upi_transaction_ref: upiTransactionRef,
      delivery_address: deliveryAddress,
      delivery_landmark: deliveryLandmark,
      delivery_city: deliveryCity,
      delivery_state: deliveryState,
      delivery_pincode: deliveryPincode,
      courier_charge_acknowledged: courierChargeAcknowledged,
      estimated_courier_charge: estimatedCourierCharge,
      rescheduled_count: 0,
    };

    let { data, error } = await client
      .from("appointments")
      .insert(fullInsertPayload)
      .select("*")
      .single();

    if (
      error &&
      consultationFee === null &&
      isConsultationFeeNotNullError(error)
    ) {
      // Graceful bridge before Supabase `ALTER TABLE ... DROP NOT NULL` runs
      const retryResult = await client
        .from("appointments")
        .insert({ ...fullInsertPayload, consultation_fee: 0 })
        .select("*")
        .single();
      data = retryResult.data;
      error = retryResult.error;
    }

    if (error && isLegacySchemaError(error)) {
      // Fallback when ALTER TABLE migration in supabase/schema.sql has not been run yet
      const fallbackNotes = encodeFallbackAppointmentMeta(symptomsNotes, {
        paymentMode,
        consultationFee,
        paymentStatus,
        upiTransactionRef,
        alternatePhone: normalizedAltPhone,
        deliveryAddress,
        deliveryLandmark,
        deliveryCity,
        deliveryState,
        deliveryPincode,
        courierChargeAcknowledged,
        estimatedCourierCharge,
        rescheduledCount: 0,
      });

      const { data: legacyData, error: legacyError } = await client
        .from("appointments")
        .insert({
          ...baseInsert,
          symptoms_notes: fallbackNotes,
        })
        .select("*")
        .single();

      if (legacyError) {
        if (legacyError.code === "23505") {
          throw new BookingServiceError(
            `The ${timeSlot} slot on ${appointmentDate} was just booked by another patient. Please choose another slot.`,
            409,
          );
        }
        throw new BookingServiceError(
          `Unable to save appointment: ${legacyError.message}`,
          500,
        );
      }

      createdRecord = normalizeAppointmentRecord(
        legacyData as Partial<AppointmentRecord> & Record<string, unknown>,
      );
    } else if (error) {
      if (error.code === "23505") {
        throw new BookingServiceError(
          `The ${timeSlot} slot on ${appointmentDate} was just booked by another patient. Please choose another slot.`,
          409,
        );
      }
      throw new BookingServiceError(
        `Unable to save appointment: ${error.message}`,
        500,
      );
    } else {
      createdRecord = normalizeAppointmentRecord(
        data as Partial<AppointmentRecord> & Record<string, unknown>,
      );
    }
  }

  const linkPayload = {
    bookingReference: createdRecord.booking_reference,
    doctorName: siteSettings.doctorName || slotCheck.doctor.name,
    patientName: createdRecord.patient_name,
    patientPhone: createdRecord.patient_phone,
    alternatePhone: createdRecord.alternate_phone,
    consultationMode: createdRecord.consultation_mode,
    concernName: createdRecord.concern_name,
    appointmentDate: createdRecord.appointment_date,
    timeSlot: createdRecord.time_slot,
    meetLink: createdRecord.meet_link,
    symptomsNotes: createdRecord.symptoms_notes,
    consultationFee: createdRecord.consultation_fee,
    paymentMode: createdRecord.payment_mode,
    paymentStatus: createdRecord.payment_status,
    upiTransactionRef: createdRecord.upi_transaction_ref,
    deliveryAddress: createdRecord.delivery_address,
    deliveryLandmark: createdRecord.delivery_landmark,
    deliveryCity: createdRecord.delivery_city,
    deliveryState: createdRecord.delivery_state,
    deliveryPincode: createdRecord.delivery_pincode,
    estimatedCourierCharge: createdRecord.estimated_courier_charge,
    clinicLegalName: siteSettings.clinicLegalName,
    clinicAddress: siteSettings.clinicAddress,
    doctorQualification: siteSettings.doctorQualification,
    whatsAppDigits: siteSettings.whatsappNumber,
  };

  return {
    appointment: createdRecord,
    doctor: slotCheck.doctor,
    bookingReference: createdRecord.booking_reference,
    meetLink: createdRecord.meet_link,
    whatsAppUrl: buildWhatsAppConfirmationUrl(linkPayload),
    googleCalendarUrl: buildGoogleCalendarTemplateUrl(linkPayload),
    icsContent: buildIcsCalendarFile(linkPayload),
    calendarSource: calendarResult.source,
    storageMode: slotCheck.storageMode,
  };
}

export interface ListAppointmentsFilters {
  date?: string | null;
  search?: string | null;
  status?: string | null;
  doctorId?: string | null;
}

export async function listAppointments(
  filters: ListAppointmentsFilters = {},
): Promise<{
  appointments: AppointmentRecord[];
  doctor: DoctorRecord;
  storageMode: "supabase" | "demo";
}> {
  const { doctor, storageMode } = await resolveActiveDoctor(filters.doctorId);
  const dateFilter = filters.date?.trim() || "";
  const statusFilter = filters.status?.trim() || "";
  const searchQuery = filters.search?.trim().toLowerCase() || "";

  let rows: AppointmentRecord[] = [];

  if (storageMode === "demo") {
    const store = getDemoStore();
    rows = store.appointments.filter((item) => item.doctor_id === doctor.id);
    if (dateFilter && isValidIsoDate(dateFilter)) {
      rows = rows.filter((item) => item.appointment_date === dateFilter);
    }
    if (statusFilter && statusFilter !== "all") {
      rows = rows.filter((item) => item.status === statusFilter);
    }
  } else {
    const client = getSupabaseServerClient()!;
    let query = client
      .from("appointments")
      .select("*")
      .eq("doctor_id", doctor.id)
      .order("appointment_date", { ascending: true })
      .order("time_slot", { ascending: true });

    if (dateFilter && isValidIsoDate(dateFilter)) {
      query = query.eq("appointment_date", dateFilter);
    }
    if (statusFilter && statusFilter !== "all") {
      query = query.eq("status", statusFilter);
    }

    const { data, error } = await query;
    if (error) {
      throw new BookingServiceError(
        `Unable to load clinic appointments: ${error.message}`,
        500,
      );
    }
    rows = (data ?? []).map((item) =>
      normalizeAppointmentRecord(
        item as Partial<AppointmentRecord> & Record<string, unknown>,
      ),
    );
  }

  if (searchQuery) {
    rows = rows.filter(
      (item) =>
        item.patient_name.toLowerCase().includes(searchQuery) ||
        item.patient_phone.toLowerCase().includes(searchQuery) ||
        (item.alternate_phone?.toLowerCase().includes(searchQuery) ?? false) ||
        item.booking_reference.toLowerCase().includes(searchQuery) ||
        item.concern_name.toLowerCase().includes(searchQuery) ||
        (item.upi_transaction_ref?.toLowerCase().includes(searchQuery) ??
          false) ||
        (item.delivery_pincode?.toLowerCase().includes(searchQuery) ?? false) ||
        (item.delivery_city?.toLowerCase().includes(searchQuery) ?? false),
    );
  }

  // Sort chronologically by clinic time slot order
  const slotOrder = new Map<string, number>(
    CLINIC_TIME_SLOTS.map((slot, index) => [slot.timeSlot, index]),
  );
  rows.sort((a, b) => {
    if (a.appointment_date !== b.appointment_date) {
      return a.appointment_date.localeCompare(b.appointment_date);
    }
    return (
      (slotOrder.get(a.time_slot) ?? 99) - (slotOrder.get(b.time_slot) ?? 99)
    );
  });

  return {
    appointments: rows,
    doctor,
    storageMode,
  };
}

export interface UpdateAppointmentInput {
  status?: AppointmentStatus;
  paymentStatus?: PaymentStatus;
  upiTransactionRef?: string | null;
  alternatePhone?: string | null;
  deliveryAddress?: string | null;
  deliveryLandmark?: string | null;
  deliveryCity?: string | null;
  deliveryState?: string | null;
  deliveryPincode?: string | null;
  courierChargeAcknowledged?: boolean;
  appointmentDate?: string;
  timeSlot?: string;
}

export async function updateAppointmentById(
  id: string,
  input: UpdateAppointmentInput,
): Promise<{
  appointment: AppointmentRecord;
  calendarSource: "google-calendar" | "local-fallback";
  storageMode: "supabase" | "demo";
}> {
  const validStatuses: readonly AppointmentStatus[] = [
    "confirmed",
    "completed",
    "cancelled",
    "rescheduled",
  ];
  const validPaymentStatuses: readonly PaymentStatus[] = [
    "pending",
    "verification_pending",
    "verified",
    "waived",
  ];

  if (input.status !== undefined && !validStatuses.includes(input.status)) {
    throw new BookingServiceError(
      "Status must be one of: confirmed, completed, cancelled, rescheduled.",
      400,
    );
  }

  if (
    input.paymentStatus !== undefined &&
    !validPaymentStatuses.includes(input.paymentStatus)
  ) {
    throw new BookingServiceError(
      "Payment status must be one of: pending, verification_pending, verified, waived.",
      400,
    );
  }

  let normalizedRef: string | null | undefined = undefined;
  if (input.upiTransactionRef !== undefined) {
    if (
      input.upiTransactionRef === null ||
      input.upiTransactionRef.trim() === ""
    ) {
      normalizedRef = null;
    } else {
      const validUtr = normalizeUtrNumber(input.upiTransactionRef);
      if (!validUtr) {
        throw new BookingServiceError(
          "UPI Transaction ID / UTR must be a valid 12-digit number.",
          400,
        );
      }
      normalizedRef = validUtr;
    }
  }

  let normalizedAltPhone: string | null | undefined = undefined;
  if (input.alternatePhone !== undefined) {
    if (input.alternatePhone === null || input.alternatePhone.trim() === "") {
      normalizedAltPhone = null;
    } else {
      const validAlt = normalizeIndianPhone(input.alternatePhone);
      if (!validAlt) {
        throw new BookingServiceError(
          "Alternate phone must be a valid 10-digit Indian mobile number.",
          400,
        );
      }
      normalizedAltPhone = validAlt;
    }
  }

  const hasAddressPatch =
    input.deliveryAddress !== undefined ||
    input.deliveryLandmark !== undefined ||
    input.deliveryCity !== undefined ||
    input.deliveryState !== undefined ||
    input.deliveryPincode !== undefined ||
    input.courierChargeAcknowledged !== undefined;

  const hasReschedulePatch =
    input.appointmentDate !== undefined || input.timeSlot !== undefined;

  if (
    input.status === undefined &&
    input.paymentStatus === undefined &&
    normalizedRef === undefined &&
    normalizedAltPhone === undefined &&
    !hasAddressPatch &&
    !hasReschedulePatch
  ) {
    throw new BookingServiceError("No valid update fields were provided.", 400);
  }

  const client = getSupabaseServerClient();
  const store = !client ? getDemoStore() : null;

  let current: AppointmentRecord;
  let demoIndex = -1;

  if (!client && store) {
    demoIndex = store.appointments.findIndex(
      (item) => item.id === id || item.booking_reference === id,
    );
    if (demoIndex === -1) {
      throw new BookingServiceError("Appointment record not found.", 404);
    }
    current = store.appointments[demoIndex];
  } else {
    let fetchQuery = client!.from("appointments").select("*");
    if (UUID_REGEX.test(id)) {
      fetchQuery = fetchQuery.eq("id", id);
    } else {
      fetchQuery = fetchQuery.eq("booking_reference", id);
    }
    const { data: existingRaw, error: fetchErr } =
      await fetchQuery.maybeSingle();
    if (fetchErr) {
      throw new BookingServiceError(
        `Unable to load appointment for update: ${fetchErr.message}`,
        500,
      );
    }
    if (!existingRaw) {
      throw new BookingServiceError("Appointment record not found.", 404);
    }
    current = normalizeAppointmentRecord(
      existingRaw as Partial<AppointmentRecord> & Record<string, unknown>,
    );
  }

  // Validate and compute courier address updates
  let nextDeliveryAddress = current.delivery_address;
  let nextDeliveryLandmark = current.delivery_landmark;
  let nextDeliveryCity = current.delivery_city;
  let nextDeliveryState = current.delivery_state;
  let nextDeliveryPincode = current.delivery_pincode;
  let nextEstimatedCourierCharge = current.estimated_courier_charge;
  const nextCourierAck =
    input.courierChargeAcknowledged ?? current.courier_charge_acknowledged;

  if (hasAddressPatch) {
    nextDeliveryAddress =
      input.deliveryAddress !== undefined
        ? input.deliveryAddress?.trim() || null
        : current.delivery_address;
    nextDeliveryLandmark =
      input.deliveryLandmark !== undefined
        ? input.deliveryLandmark?.trim() || null
        : current.delivery_landmark;
    nextDeliveryCity =
      input.deliveryCity !== undefined
        ? input.deliveryCity?.trim() || null
        : current.delivery_city;
    nextDeliveryState =
      input.deliveryState !== undefined
        ? input.deliveryState?.trim() || null
        : current.delivery_state;

    if (input.deliveryPincode !== undefined) {
      const rawPin = input.deliveryPincode?.trim() || "";
      if (!rawPin) {
        nextDeliveryPincode = null;
      } else {
        const validPin = normalizeIndianPincode(rawPin);
        if (!validPin) {
          throw new BookingServiceError(
            "Delivery PIN code must be a valid 6-digit Indian postal code (e.g., 121005).",
            400,
          );
        }
        nextDeliveryPincode = validPin;
      }
    }

    if (current.consultation_mode === "online-video") {
      if (!nextDeliveryAddress || nextDeliveryAddress.length < 5) {
        throw new BookingServiceError(
          "Delivery address must be at least 5 characters for online video consultations.",
          400,
        );
      }
      if (!nextDeliveryCity || nextDeliveryCity.length < 2) {
        throw new BookingServiceError(
          "Delivery city is required for online video consultations.",
          400,
        );
      }
      if (!nextDeliveryState || nextDeliveryState.length < 2) {
        throw new BookingServiceError(
          "Delivery state is required for online video consultations.",
          400,
        );
      }
      if (!nextDeliveryPincode) {
        throw new BookingServiceError(
          "A valid 6-digit Indian PIN code is required for online video consultations.",
          400,
        );
      }
      nextEstimatedCourierCharge =
        estimateCourierByPincode(nextDeliveryPincode)?.chargeRange ??
        nextEstimatedCourierCharge;
    }
  }

  // Validate and compute reschedule updates
  let nextDate = current.appointment_date;
  let nextSlot = current.time_slot;
  let nextRescheduledCount = current.rescheduled_count;
  let isReschedulingSlot = false;

  if (hasReschedulePatch) {
    nextDate = input.appointmentDate?.trim() || current.appointment_date;
    nextSlot = input.timeSlot?.trim() || current.time_slot;

    if (!isValidIsoDate(nextDate)) {
      throw new BookingServiceError(
        "Reschedule date must be a valid YYYY-MM-DD date.",
        400,
      );
    }
    const todayIst = getTodayIstDateString();
    if (nextDate < todayIst) {
      throw new BookingServiceError(
        "Reschedule date cannot be in the past.",
        400,
      );
    }
    if (!findSlotTemplate(nextSlot)) {
      throw new BookingServiceError(
        "Please pick a valid clinic consultation time slot.",
        400,
      );
    }

    isReschedulingSlot =
      nextDate !== current.appointment_date || nextSlot !== current.time_slot;

    if (isReschedulingSlot) {
      if (!client && store) {
        const conflict = store.appointments.some(
          (item, idx) =>
            idx !== demoIndex &&
            item.doctor_id === current.doctor_id &&
            item.appointment_date === nextDate &&
            item.time_slot === nextSlot &&
            item.status !== "cancelled",
        );
        if (conflict) {
          throw new BookingServiceError(
            `Cannot reschedule to ${nextSlot} on ${nextDate}; another active consultation already occupies that slot.`,
            409,
          );
        }
      } else {
        const { data: conflicts, error: conflictErr } = await client!
          .from("appointments")
          .select("id")
          .eq("doctor_id", current.doctor_id)
          .eq("appointment_date", nextDate)
          .eq("time_slot", nextSlot)
          .neq("status", "cancelled")
          .neq("id", current.id);

        if (conflictErr) {
          throw new BookingServiceError(
            `Unable to verify slot availability: ${conflictErr.message}`,
            500,
          );
        }
        if (conflicts && conflicts.length > 0) {
          throw new BookingServiceError(
            `Cannot reschedule to ${nextSlot} on ${nextDate}; another active consultation already occupies that slot.`,
            409,
          );
        }
      }

      nextRescheduledCount = current.rescheduled_count + 1;
    }
  }

  const nextStatus: AppointmentStatus =
    input.status ?? (isReschedulingSlot ? "rescheduled" : current.status);
  const nextPaymentStatus = input.paymentStatus ?? current.payment_status;
  const nextRef =
    normalizedRef !== undefined ? normalizedRef : current.upi_transaction_ref;
  const nextAltPhone =
    normalizedAltPhone !== undefined
      ? normalizedAltPhone
      : current.alternate_phone;

  // Sync Google Calendar (cancel event if cancelled, or update reminders & metadata)
  const { doctor } = await resolveActiveDoctor(current.doctor_id);
  let calendarSource: "google-calendar" | "local-fallback" = "local-fallback";
  let nextCalendarEventId = current.calendar_event_id;
  let nextMeetLink = current.meet_link;

  if (nextStatus === "cancelled" && current.status !== "cancelled") {
    const cancelRes = await cancelCalendarEvent(current.calendar_event_id);
    calendarSource = cancelRes.source;
  } else if (
    nextStatus !== "cancelled" &&
    (isReschedulingSlot ||
      hasAddressPatch ||
      input.paymentStatus !== undefined ||
      normalizedRef !== undefined ||
      normalizedAltPhone !== undefined)
  ) {
    const updateCalRes = await updateCalendarEvent(current.calendar_event_id, {
      bookingReference: current.booking_reference,
      doctorName: doctor.name,
      patientName: current.patient_name,
      patientPhone: current.patient_phone,
      alternatePhone: nextAltPhone,
      consultationMode: current.consultation_mode,
      concernName: current.concern_name,
      appointmentDate: nextDate,
      timeSlot: nextSlot,
      symptomsNotes: current.symptoms_notes,
      consultationFee: current.consultation_fee,
      paymentMode: current.payment_mode,
      paymentStatus: nextPaymentStatus,
      upiTransactionRef: nextRef,
      deliveryAddress: nextDeliveryAddress,
      deliveryLandmark: nextDeliveryLandmark,
      deliveryCity: nextDeliveryCity,
      deliveryState: nextDeliveryState,
      deliveryPincode: nextDeliveryPincode,
      courierChargeAcknowledged: nextCourierAck,
      estimatedCourierCharge: nextEstimatedCourierCharge,
      rescheduledCount: nextRescheduledCount,
      existingMeetLink: current.meet_link,
    });
    calendarSource = updateCalRes.source;
    nextCalendarEventId = updateCalRes.calendarEventId;
    if (updateCalRes.meetLink) {
      nextMeetLink = updateCalRes.meetLink;
    }
  }

  if (!client && store) {
    const updated: AppointmentRecord = {
      ...current,
      status: nextStatus,
      payment_status: nextPaymentStatus,
      upi_transaction_ref: nextRef,
      alternate_phone: nextAltPhone,
      delivery_address: nextDeliveryAddress,
      delivery_landmark: nextDeliveryLandmark,
      delivery_city: nextDeliveryCity,
      delivery_state: nextDeliveryState,
      delivery_pincode: nextDeliveryPincode,
      courier_charge_acknowledged: nextCourierAck,
      estimated_courier_charge: nextEstimatedCourierCharge,
      appointment_date: nextDate,
      time_slot: nextSlot,
      rescheduled_count: nextRescheduledCount,
      calendar_event_id: nextCalendarEventId,
      meet_link: nextMeetLink,
    };
    store.appointments[demoIndex] = updated;
    return { appointment: updated, calendarSource, storageMode: "demo" };
  }

  const patchPayload: Record<string, unknown> = {
    status: nextStatus,
    payment_status: nextPaymentStatus,
    upi_transaction_ref: nextRef,
    alternate_phone: nextAltPhone,
    delivery_address: nextDeliveryAddress,
    delivery_landmark: nextDeliveryLandmark,
    delivery_city: nextDeliveryCity,
    delivery_state: nextDeliveryState,
    delivery_pincode: nextDeliveryPincode,
    courier_charge_acknowledged: nextCourierAck,
    estimated_courier_charge: nextEstimatedCourierCharge,
    appointment_date: nextDate,
    time_slot: nextSlot,
    rescheduled_count: nextRescheduledCount,
    calendar_event_id: nextCalendarEventId,
    meet_link: nextMeetLink,
  };

  let query = client!.from("appointments").update(patchPayload);
  if (UUID_REGEX.test(id)) {
    query = query.eq("id", id);
  } else {
    query = query.eq("booking_reference", id);
  }

  const { data, error } = await query.select("*").maybeSingle();

  if (error && isLegacySchemaError(error)) {
    const legacyPatch: Record<string, unknown> = {
      status: nextStatus,
      appointment_date: nextDate,
      time_slot: nextSlot,
      calendar_event_id: nextCalendarEventId,
      meet_link: nextMeetLink,
      symptoms_notes: encodeFallbackAppointmentMeta(current.symptoms_notes, {
        paymentMode: current.payment_mode,
        consultationFee: current.consultation_fee,
        paymentStatus: nextPaymentStatus,
        upiTransactionRef: nextRef,
        alternatePhone: nextAltPhone,
        deliveryAddress: nextDeliveryAddress,
        deliveryLandmark: nextDeliveryLandmark,
        deliveryCity: nextDeliveryCity,
        deliveryState: nextDeliveryState,
        deliveryPincode: nextDeliveryPincode,
        courierChargeAcknowledged: nextCourierAck,
        estimatedCourierCharge: nextEstimatedCourierCharge,
        rescheduledCount: nextRescheduledCount,
      }),
    };

    let legacyUpdate = client!.from("appointments").update(legacyPatch);
    if (UUID_REGEX.test(id)) {
      legacyUpdate = legacyUpdate.eq("id", id);
    } else {
      legacyUpdate = legacyUpdate.eq("booking_reference", id);
    }

    const { data: legacyUpdated, error: legacyErr } = await legacyUpdate
      .select("*")
      .maybeSingle();

    if (legacyErr) {
      if (legacyErr.code === "23505") {
        throw new BookingServiceError(
          "Target date/time slot already has an active appointment.",
          409,
        );
      }
      throw new BookingServiceError(
        `Unable to update appointment: ${legacyErr.message}`,
        500,
      );
    }

    return {
      appointment: normalizeAppointmentRecord(
        legacyUpdated as Partial<AppointmentRecord> & Record<string, unknown>,
      ),
      calendarSource,
      storageMode: "supabase",
    };
  }

  if (error) {
    if (error.code === "23505") {
      throw new BookingServiceError(
        "Target date/time slot already has an active appointment.",
        409,
      );
    }
    throw new BookingServiceError(
      `Unable to update appointment: ${error.message}`,
      500,
    );
  }

  if (!data) {
    throw new BookingServiceError("Appointment record not found.", 404);
  }

  return {
    appointment: normalizeAppointmentRecord(
      data as Partial<AppointmentRecord> & Record<string, unknown>,
    ),
    calendarSource,
    storageMode: "supabase",
  };
}
