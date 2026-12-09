/**
 * Homeokriti Doctor Operations Desk (/clinic-desk) — Client Portal
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * PIN-protected operations portal for Dr. Kritika Sharma with 1-click UPI
 * payment verification (`UPI Pending` / `UTR Submitted` / `Verified`),
 * clean In-Clinic display without pricing, inline Courier Address editor
 * drawer, and conflict-safe Live Reschedule modal synced automatically to
 * Google Calendar mobile alerts.
 */
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  CalendarIcon,
  CheckCircleIcon,
  ClipboardListIcon,
  CloseIcon,
  EditIcon,
  ExternalLinkIcon,
  LockIcon,
  MapPinIcon,
  PhoneIcon,
  RefreshCwIcon,
  SearchIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  TruckIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  AlertBanner,
  Badge,
  Button,
  ButtonLink,
  Card,
  CourierAddressForm,
  EMPTY_COURIER_ADDRESS,
  Input,
  Modal,
  Skeleton,
  Tabs,
  composeDeliveryAddressLine,
  validateCourierAddress,
  type BadgeVariant,
  type CourierAddressErrors,
  type CourierAddressValue,
  type TabItem,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { cn } from "@/lib/cn";
import { estimateCourierByPincode } from "@/lib/courierEstimator";
import {
  addDaysToIsoDate,
  buildRescheduledWhatsAppUrl,
  formatCourierAddress,
  formatReadableDate,
  getOnlineConsultationFee,
  getTodayIstDateString,
  IN_CLINIC_MODE_DISPLAY,
  normalizeIndianPhone,
  normalizeIndianPincode,
  type AppointmentStatus,
  type SlotAvailabilityItem,
} from "@/lib/slots";
import {
  loadBrowserDemoAppointments,
  updateBrowserDemoAppointment,
  updateBrowserDemoAppointmentStatus,
  type AppointmentRecord,
} from "@/lib/supabase";
import styles from "./page.module.scss";

const CLINIC_SESSION_PIN_KEY = "homeokriti-clinic-desk-pin";
const PIN_CHANGE_EVENT = "homeokriti-clinic-pin-change";
const SLOT_SKELETON_ITEMS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

type DeskStatusTab =
  | "all"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rescheduled";

interface AppointmentsListPayload {
  appointments: AppointmentRecord[];
  storageMode: "supabase" | "demo";
  error?: string;
}

interface SlotsApiPayload {
  date: string;
  isSunday: boolean;
  slots: SlotAvailabilityItem[];
  bookedCount: number;
  availableCount: number;
  error?: string;
}

function getExpectedClinicPin(): string {
  return process.env.NEXT_PUBLIC_CLINIC_PIN?.trim() || "2026";
}

const emptySubscribe = () => () => {};

function useClientHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

function useClientTodayIst(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => getTodayIstDateString(),
    () => "",
  );
}

function subscribeSessionPin(callback: () => void): () => void {
  window.addEventListener(PIN_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PIN_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSessionPinSnapshot(): string | null {
  try {
    const saved = window.sessionStorage.getItem(CLINIC_SESSION_PIN_KEY);
    return saved && saved === getExpectedClinicPin() ? saved : null;
  } catch {
    return null;
  }
}

function writeSessionPin(pin: string | null): void {
  try {
    if (pin) {
      window.sessionStorage.setItem(CLINIC_SESSION_PIN_KEY, pin);
    } else {
      window.sessionStorage.removeItem(CLINIC_SESSION_PIN_KEY);
    }
  } catch {
    // Ignore sessionStorage restrictions cleanly
  }
  window.dispatchEvent(new Event(PIN_CHANGE_EVENT));
}

function badgeVariantForStatus(status: AppointmentStatus): BadgeVariant {
  switch (status) {
    case "completed":
      return "success";
    case "cancelled":
      return "error";
    case "rescheduled":
      return "warning";
    case "confirmed":
    default:
      return "brand";
  }
}

function paymentBadgeForAppointment(appt: AppointmentRecord): {
  label: string;
  variant: BadgeVariant;
} {
  if (appt.payment_status === "verified") {
    return { label: "Verified", variant: "success" };
  }
  if (appt.payment_status === "waived") {
    return { label: "Waived", variant: "info" };
  }
  if (appt.payment_mode === "upi-advance") {
    return appt.upi_transaction_ref
      ? { label: "UTR Submitted", variant: "warning" }
      : { label: "UPI Pending", variant: "warning" };
  }
  return { label: "In-Clinic Visit", variant: "brand" };
}

function buildPatientWhatsAppFollowUpUrl(appt: AppointmentRecord): string {
  const modeNote =
    appt.consultation_mode === "online-video" && appt.meet_link
      ? `Online Video Link: ${appt.meet_link}`
      : `Clinic Location: ${CLINIC_CONFIG.address.shortDisplay}`;

  const message = [
    `Namaste ${appt.patient_name},`,
    `This is ${CLINIC_CONFIG.leadPhysician.name}'s desk at ${CLINIC_CONFIG.brandName} (${CLINIC_CONFIG.address.shortDisplay}).`,
    `Regarding your consultation (${appt.booking_reference}) for ${appt.concern_name} on ${formatReadableDate(appt.appointment_date)} at ${appt.time_slot}.`,
    modeNote,
    "Please reply if you have lab reports or updates to share ahead of your review.",
  ].join("\n");

  return `https://wa.me/91${appt.patient_phone}?text=${encodeURIComponent(message)}`;
}

function buildVerifiedVideoWhatsAppUrl(appt: AppointmentRecord): string {
  const meetNote = appt.meet_link
    ? `Google Meet Video Link: ${appt.meet_link}`
    : "Google Meet Video Link: Will be shared 10 minutes before your slot.";

  const courierFormatted = formatCourierAddress({
    deliveryAddress: appt.delivery_address,
    deliveryLandmark: appt.delivery_landmark,
    deliveryCity: appt.delivery_city,
    deliveryState: appt.delivery_state,
    deliveryPincode: appt.delivery_pincode,
  });

  const estimatedCourierCharge =
    appt.estimated_courier_charge ??
    (appt.delivery_pincode
      ? (estimateCourierByPincode(appt.delivery_pincode)?.chargeRange ?? null)
      : null);

  const verifiedFeeInr = appt.consultation_fee ?? getOnlineConsultationFee();
  const message = [
    `Namaste ${appt.patient_name},`,
    `Your consultation fee of ₹${verifiedFeeInr} INR (${appt.upi_transaction_ref ? `UTR ${appt.upi_transaction_ref}` : appt.booking_reference}) has been VERIFIED by ${CLINIC_CONFIG.brandName}.`,
    `Doctor: ${CLINIC_CONFIG.leadPhysician.name}`,
    `Date & Time: ${formatReadableDate(appt.appointment_date)} at ${appt.time_slot}`,
    appt.consultation_mode === "online-video"
      ? meetNote
      : `Clinic Location: ${CLINIC_CONFIG.address.shortDisplay}`,
    courierFormatted
      ? `Medicine Courier Address: ${courierFormatted}${
          estimatedCourierCharge
            ? ` (Est. Courier 500g: ${estimatedCourierCharge})`
            : ""
        }`
      : null,
    "Please join 5 minutes before your scheduled slot.",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/91${appt.patient_phone}?text=${encodeURIComponent(message)}`;
}

function mergeWithBrowserDemoRecords(
  serverRows: AppointmentRecord[],
  storageMode: "supabase" | "demo",
): AppointmentRecord[] {
  if (storageMode !== "demo") return serverRows;
  const localRows = loadBrowserDemoAppointments();
  if (localRows.length === 0) return serverRows;
  const byRef = new Map<string, AppointmentRecord>();
  for (const row of serverRows) {
    byRef.set(row.booking_reference, row);
  }
  for (const localRow of localRows) {
    if (!byRef.has(localRow.booking_reference)) {
      byRef.set(localRow.booking_reference, localRow);
    }
  }
  return Array.from(byRef.values());
}

export function ClinicDeskPortal() {
  const isHydrated = useClientHydrated();
  const todayIst = useClientTodayIst();
  const tomorrowIst = useMemo(
    () => (todayIst ? addDaysToIsoDate(todayIst, 1) : ""),
    [todayIst],
  );
  const activePin = useSyncExternalStore(
    subscribeSessionPin,
    getSessionPinSnapshot,
    () => null,
  );

  // PIN Auth Form State
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  // Queue & Filter State
  const [selectedDateOverride, setSelectedDateOverride] = useState<
    string | null
  >(null);
  const selectedDate = selectedDateOverride ?? todayIst;
  const [searchQuery, setSearchQuery] = useState("");
  const [statusTab, setStatusTab] = useState<DeskStatusTab>("all");

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [todayStatsRows, setTodayStatsRows] = useState<AppointmentRecord[]>([]);
  const [storageMode, setStorageMode] = useState<"supabase" | "demo">("demo");
  const [refreshTick, setRefreshTick] = useState(0);
  const [settledQueryKey, setSettledQueryKey] = useState("");
  const [loadError, setLoadError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [actionBanner, setActionBanner] = useState<{
    variant: "success" | "error";
    title: string;
    message: string;
    actionUrl?: string;
    actionLabel?: string;
  } | null>(null);

  // Inline Edit Courier Address Modal State
  const [editingAddressAppt, setEditingAddressAppt] =
    useState<AppointmentRecord | null>(null);
  const [editAddressForm, setEditAddressForm] = useState<CourierAddressValue>(
    EMPTY_COURIER_ADDRESS,
  );
  const [editAltPhone, setEditAltPhone] = useState("");
  const [editAddressErrors, setEditAddressErrors] =
    useState<CourierAddressErrors>({});
  const [editAddressErrorMsg, setEditAddressErrorMsg] = useState("");
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  // Live Reschedule Modal State
  const [rescheduleAppt, setRescheduleAppt] =
    useState<AppointmentRecord | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleSlot, setRescheduleSlot] = useState("");
  const [rescheduleSlots, setRescheduleSlots] = useState<
    SlotAvailabilityItem[]
  >([]);
  const [settledRescheduleKey, setSettledRescheduleKey] = useState("");
  const [rescheduleSlotsError, setRescheduleSlotsError] = useState("");
  const [rescheduleSubmitError, setRescheduleSubmitError] = useState("");
  const [isSavingReschedule, setIsSavingReschedule] = useState(false);

  const targetRescheduleKey =
    rescheduleAppt &&
    rescheduleDate &&
    todayIst &&
    rescheduleDate >= todayIst
      ? `${rescheduleAppt.id}::${rescheduleAppt.doctor_id}::${rescheduleDate}`
      : "";
  const rescheduleSlotsLoading =
    Boolean(targetRescheduleKey) &&
    settledRescheduleKey !== targetRescheduleKey;

  const activeQueryKey =
    activePin && todayIst
      ? `${activePin}::${selectedDate}::${refreshTick}`
      : "";
  const isLoading = Boolean(activeQueryKey) && settledQueryKey !== activeQueryKey;

  useEffect(() => {
    if (!activeQueryKey || !activePin || !todayIst) return;
    let cancelled = false;

    const headers = { "x-clinic-pin": activePin };
    const queueParams = new URLSearchParams({
      doctorId: CLINIC_CONFIG.leadPhysician.id,
    });
    if (selectedDate) {
      queueParams.set("date", selectedDate);
    }

    const todayParams = new URLSearchParams({
      doctorId: CLINIC_CONFIG.leadPhysician.id,
      date: todayIst,
    });

    Promise.all([
      fetch(`/api/appointments?${queueParams.toString()}`, {
        headers,
        cache: "no-store",
      }),
      selectedDate === todayIst
        ? Promise.resolve(null)
        : fetch(`/api/appointments?${todayParams.toString()}`, {
            headers,
            cache: "no-store",
          }),
    ])
      .then(async ([queueRes, todayRes]) => {
        const queuePayload = (await queueRes.json()) as AppointmentsListPayload;
        if (cancelled) return;

        if (!queueRes.ok) {
          if (queueRes.status === 401) {
            writeSessionPin(null);
          }
          throw new Error(
            queuePayload.error || "Unable to load clinic appointments.",
          );
        }

        const mergedQueue = mergeWithBrowserDemoRecords(
          queuePayload.appointments,
          queuePayload.storageMode,
        ).filter((item) =>
          selectedDate ? item.appointment_date === selectedDate : true,
        );

        setStorageMode(queuePayload.storageMode);
        setAppointments(mergedQueue);
        setLoadError("");

        if (todayRes) {
          const todayPayload =
            (await todayRes.json()) as AppointmentsListPayload;
          if (!cancelled && todayRes.ok) {
            const mergedToday = mergeWithBrowserDemoRecords(
              todayPayload.appointments,
              todayPayload.storageMode,
            ).filter((item) => item.appointment_date === todayIst);
            setTodayStatsRows(mergedToday);
          }
        } else {
          setTodayStatsRows(mergedQueue);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(
          err instanceof Error
            ? err.message
            : "Failed to synchronize clinic queue.",
        );
      })
      .finally(() => {
        if (!cancelled) {
          setSettledQueryKey(activeQueryKey);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeQueryKey, activePin, todayIst, selectedDate]);

  // Fetch live unified slots whenever Reschedule Modal date changes
  useEffect(() => {
    if (!targetRescheduleKey || !rescheduleAppt) return;
    let cancelled = false;

    const params = new URLSearchParams({
      date: rescheduleDate,
      doctorId: rescheduleAppt.doctor_id,
    });

    fetch(`/api/appointments/slots?${params.toString()}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        const payload = (await res.json()) as SlotsApiPayload;
        if (cancelled) return;
        if (!res.ok) {
          throw new Error(payload.error || "Could not load available slots.");
        }
        setRescheduleSlots(payload.slots);
        setRescheduleSlotsError("");
      })
      .catch((err) => {
        if (cancelled) return;
        setRescheduleSlots([]);
        setRescheduleSlotsError(
          err instanceof Error ? err.message : "Error fetching slot timings.",
        );
      })
      .finally(() => {
        if (!cancelled) {
          setSettledRescheduleKey(targetRescheduleKey);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [targetRescheduleKey, rescheduleAppt, rescheduleDate]);

  const applyUpdatedAppointment = useCallback((updated: AppointmentRecord) => {
    setAppointments((prev) =>
      prev.map((row) => (row.id === updated.id ? updated : row)),
    );
    setTodayStatsRows((prev) =>
      prev.map((row) => (row.id === updated.id ? updated : row)),
    );
  }, []);

  const handleUnlock = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const expected = getExpectedClinicPin();
    if (pinInput.trim() !== expected) {
      setPinError("Incorrect clinic access PIN. Please check and try again.");
      return;
    }
    setPinError("");
    const verified = pinInput.trim();
    setPinInput("");
    writeSessionPin(verified);
  };

  const handleLock = () => {
    writeSessionPin(null);
    setAppointments([]);
    setActionBanner(null);
  };

  const handleUpdateStatus = async (
    appointment: AppointmentRecord,
    nextStatus: AppointmentStatus,
  ) => {
    if (!activePin) return;
    setUpdatingId(appointment.id);
    setActionBanner(null);

    try {
      const response = await fetch(`/api/appointments/${appointment.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-clinic-pin": activePin,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      const payload = (await response.json()) as {
        appointment?: AppointmentRecord;
        storageMode?: "supabase" | "demo";
        error?: string;
      };

      if (!response.ok || !payload.appointment) {
        throw new Error(payload.error || "Could not update slot status.");
      }

      if (payload.storageMode === "demo") {
        updateBrowserDemoAppointmentStatus(appointment.id, nextStatus);
      }

      const updated = payload.appointment;
      applyUpdatedAppointment(updated);

      setActionBanner({
        variant: "success",
        title: `Slot ${nextStatus === "completed" ? "Marked Completed" : "Cancelled"}`,
        message: `${updated.patient_name} (${updated.booking_reference}) updated to "${nextStatus}".`,
      });
    } catch (err) {
      setActionBanner({
        variant: "error",
        title: "Status Update Failed",
        message:
          err instanceof Error
            ? err.message
            : "Unable to update appointment status.",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleVerifyUpiPayment = async (appointment: AppointmentRecord) => {
    if (!activePin) return;
    setUpdatingId(appointment.id);
    setActionBanner(null);

    try {
      const response = await fetch(`/api/appointments/${appointment.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-clinic-pin": activePin,
        },
        body: JSON.stringify({ paymentStatus: "verified" }),
      });

      const payload = (await response.json()) as {
        appointment?: AppointmentRecord;
        storageMode?: "supabase" | "demo";
        error?: string;
      };

      if (!response.ok || !payload.appointment) {
        throw new Error(payload.error || "Could not verify payment status.");
      }

      if (payload.storageMode === "demo") {
        updateBrowserDemoAppointment(appointment.id, {
          payment_status: "verified",
        });
      }

      const updated = payload.appointment;
      applyUpdatedAppointment(updated);

      const whatsappUrl = buildVerifiedVideoWhatsAppUrl(updated);
      const verifiedFeeInr =
        updated.consultation_fee ?? getOnlineConsultationFee();

      setActionBanner({
        variant: "success",
        title: "UPI Payment Verified",
        message: `${updated.patient_name} (${updated.booking_reference}) marked Verified (₹${verifiedFeeInr}). Google Calendar synced.`,
        actionUrl: whatsappUrl,
        actionLabel: "Send Video Link on WhatsApp",
      });
    } catch (err) {
      setActionBanner({
        variant: "error",
        title: "Payment Verification Failed",
        message:
          err instanceof Error
            ? err.message
            : "Unable to verify UPI payment status.",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const openEditAddressModal = (appt: AppointmentRecord) => {
    setEditingAddressAppt(appt);
    setEditAddressForm({
      houseBuilding: appt.delivery_address ?? "",
      streetColony: "",
      landmark: appt.delivery_landmark ?? "",
      city: appt.delivery_city ?? "",
      state: appt.delivery_state ?? "",
      pincode: appt.delivery_pincode ?? "",
      courierChargeAcknowledged: appt.courier_charge_acknowledged,
    });
    setEditAltPhone(appt.alternate_phone ?? "");
    setEditAddressErrors({});
    setEditAddressErrorMsg("");
  };

  const closeEditAddressModal = () => {
    if (isSavingAddress) return;
    setEditingAddressAppt(null);
    setEditAddressErrors({});
    setEditAddressErrorMsg("");
  };

  const handleSaveAddress = async () => {
    if (!editingAddressAppt || !activePin) return;

    const errors = validateCourierAddress(editAddressForm, {
      singleLineAddress: true,
      requireAcknowledgement: false,
    });
    if (Object.keys(errors).length > 0) {
      setEditAddressErrors(errors);
      setEditAddressErrorMsg(
        "Please fill in all required courier address fields and a valid 6-digit PIN code.",
      );
      return;
    }

    const trimmedAlt = editAltPhone.trim();
    const normalizedAlt = trimmedAlt ? normalizeIndianPhone(trimmedAlt) : null;
    if (trimmedAlt && !normalizedAlt) {
      setEditAddressErrorMsg(
        "Alternate phone must be a valid 10-digit Indian mobile number, or leave blank.",
      );
      return;
    }

    setEditAddressErrors({});
    setEditAddressErrorMsg("");
    setIsSavingAddress(true);

    const deliveryAddress = composeDeliveryAddressLine(editAddressForm, true);
    const deliveryLandmark = editAddressForm.landmark.trim() || null;
    const deliveryCity = editAddressForm.city.trim();
    const deliveryState = editAddressForm.state.trim();
    const deliveryPincode = normalizeIndianPincode(editAddressForm.pincode)!;

    try {
      const response = await fetch(
        `/api/appointments/${editingAddressAppt.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "x-clinic-pin": activePin,
          },
          body: JSON.stringify({
            deliveryAddress,
            deliveryLandmark,
            deliveryCity,
            deliveryState,
            deliveryPincode,
            alternatePhone: normalizedAlt,
          }),
        },
      );

      const payload = (await response.json()) as {
        appointment?: AppointmentRecord;
        storageMode?: "supabase" | "demo";
        error?: string;
      };

      if (!response.ok || !payload.appointment) {
        throw new Error(payload.error || "Unable to update delivery address.");
      }

      if (payload.storageMode === "demo") {
        updateBrowserDemoAppointment(editingAddressAppt.id, {
          delivery_address: deliveryAddress,
          delivery_landmark: deliveryLandmark,
          delivery_city: deliveryCity,
          delivery_state: deliveryState,
          delivery_pincode: deliveryPincode,
          estimated_courier_charge:
            payload.appointment.estimated_courier_charge ??
            estimateCourierByPincode(deliveryPincode)?.chargeRange ??
            editingAddressAppt.estimated_courier_charge,
          alternate_phone: normalizedAlt,
        });
      }

      const updated = payload.appointment;
      applyUpdatedAppointment(updated);
      setEditingAddressAppt(null);

      setActionBanner({
        variant: "success",
        title: "Courier Delivery Address Updated",
        message: `Saved updated address (PIN ${updated.delivery_pincode}) for ${updated.patient_name} (${updated.booking_reference}) and synced Google Calendar.`,
      });
    } catch (err) {
      setEditAddressErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to save updated delivery address.",
      );
    } finally {
      setIsSavingAddress(false);
    }
  };

  const openRescheduleModal = (appt: AppointmentRecord) => {
    setRescheduleAppt(appt);
    const defaultDate =
      todayIst && appt.appointment_date < todayIst
        ? todayIst
        : appt.appointment_date || todayIst;
    setRescheduleDate(defaultDate);
    setRescheduleSlot("");
    setRescheduleSubmitError("");
    setRescheduleSlotsError("");
  };

  const closeRescheduleModal = () => {
    if (isSavingReschedule) return;
    setRescheduleAppt(null);
    setRescheduleSlot("");
    setRescheduleSubmitError("");
  };

  const handleConfirmReschedule = async () => {
    if (!rescheduleAppt || !activePin) return;
    if (!rescheduleDate || (todayIst && rescheduleDate < todayIst)) {
      setRescheduleSubmitError(
        "Please pick today or an upcoming consultation date.",
      );
      return;
    }
    if (!rescheduleSlot) {
      setRescheduleSubmitError(
        "Please select an available time slot to reschedule.",
      );
      return;
    }
    if (
      rescheduleDate === rescheduleAppt.appointment_date &&
      rescheduleSlot === rescheduleAppt.time_slot
    ) {
      setRescheduleSubmitError(
        "Please select a different date or time slot from the current appointment.",
      );
      return;
    }

    setRescheduleSubmitError("");
    setIsSavingReschedule(true);

    try {
      const response = await fetch(`/api/appointments/${rescheduleAppt.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-clinic-pin": activePin,
        },
        body: JSON.stringify({
          appointmentDate: rescheduleDate,
          timeSlot: rescheduleSlot,
          status: "rescheduled",
        }),
      });

      const payload = (await response.json()) as {
        appointment?: AppointmentRecord;
        calendarSource?: "google-calendar" | "local-fallback";
        storageMode?: "supabase" | "demo";
        error?: string;
      };

      if (!response.ok || !payload.appointment) {
        throw new Error(
          payload.error || "Unable to reschedule this appointment slot.",
        );
      }

      const updated = payload.appointment;

      if (payload.storageMode === "demo") {
        updateBrowserDemoAppointment(rescheduleAppt.id, {
          appointment_date: updated.appointment_date,
          time_slot: updated.time_slot,
          status: updated.status,
          rescheduled_count: updated.rescheduled_count,
        });
      }

      setRescheduleAppt(null);
      setRefreshTick((n) => n + 1);

      const whatsappUrl = buildRescheduledWhatsAppUrl({
        bookingReference: updated.booking_reference,
        patientName: updated.patient_name,
        patientPhone: updated.patient_phone,
        appointmentDate: updated.appointment_date,
        timeSlot: updated.time_slot,
        consultationMode: updated.consultation_mode,
        meetLink: updated.meet_link,
      });

      setActionBanner({
        variant: "success",
        title: `Appointment Rescheduled (${updated.rescheduled_count}x)`,
        message: `${updated.patient_name} (${updated.booking_reference}) moved to ${formatReadableDate(updated.appointment_date)} at ${updated.time_slot}. Google Calendar & mobile reminders updated.`,
        actionUrl: whatsappUrl,
        actionLabel: "Send Updated Slot on WhatsApp",
      });
    } catch (err) {
      setRescheduleSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to reschedule slot. Please try another timing.",
      );
    } finally {
      setIsSavingReschedule(false);
    }
  };

  // Today's Stats Strip calculations
  const todayStats = useMemo(() => {
    const activeNonCancelled = todayStatsRows.filter(
      (row) => row.status !== "cancelled",
    );
    return {
      total: activeNonCancelled.length,
      inClinic: activeNonCancelled.filter(
        (row) => row.consultation_mode === "in-clinic",
      ).length,
      onlineVideo: activeNonCancelled.filter(
        (row) => row.consultation_mode === "online-video",
      ).length,
      completed: todayStatsRows.filter((row) => row.status === "completed")
        .length,
    };
  }, [todayStatsRows]);

  const searchedAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return appointments;
    return appointments.filter(
      (row) =>
        row.patient_name.toLowerCase().includes(q) ||
        row.patient_phone.toLowerCase().includes(q) ||
        (row.alternate_phone ?? "").toLowerCase().includes(q) ||
        row.booking_reference.toLowerCase().includes(q) ||
        row.concern_name.toLowerCase().includes(q) ||
        (row.upi_transaction_ref ?? "").toLowerCase().includes(q) ||
        (row.delivery_pincode ?? "").toLowerCase().includes(q) ||
        (row.delivery_city ?? "").toLowerCase().includes(q),
    );
  }, [appointments, searchQuery]);

  const tabCounts = useMemo(() => {
    return {
      all: searchedAppointments.length,
      confirmed: searchedAppointments.filter((r) => r.status === "confirmed")
        .length,
      completed: searchedAppointments.filter((r) => r.status === "completed")
        .length,
      cancelled: searchedAppointments.filter((r) => r.status === "cancelled")
        .length,
      rescheduled: searchedAppointments.filter(
        (r) => r.status === "rescheduled",
      ).length,
    };
  }, [searchedAppointments]);

  const visibleAppointments = useMemo(() => {
    if (statusTab === "all") return searchedAppointments;
    return searchedAppointments.filter((row) => row.status === statusTab);
  }, [searchedAppointments, statusTab]);

  const statusTabs: readonly TabItem[] = useMemo(
    () => [
      {
        id: "all",
        label: "All",
        badge: (
          <Badge variant="brand" size="sm">
            {tabCounts.all}
          </Badge>
        ),
      },
      {
        id: "confirmed",
        label: "Confirmed",
        badge: (
          <Badge variant="info" size="sm">
            {tabCounts.confirmed}
          </Badge>
        ),
      },
      {
        id: "completed",
        label: "Completed",
        badge: (
          <Badge variant="success" size="sm">
            {tabCounts.completed}
          </Badge>
        ),
      },
      {
        id: "cancelled",
        label: "Cancelled",
        badge: (
          <Badge variant="error" size="sm">
            {tabCounts.cancelled}
          </Badge>
        ),
      },
      {
        id: "rescheduled",
        label: "Rescheduled",
        badge: (
          <Badge variant="warning" size="sm">
            {tabCounts.rescheduled}
          </Badge>
        ),
      },
    ],
    [tabCounts],
  );

  const morningRescheduleSlots = useMemo(
    () => rescheduleSlots.filter((s) => s.session === "morning"),
    [rescheduleSlots],
  );
  const eveningRescheduleSlots = useMemo(
    () => rescheduleSlots.filter((s) => s.session === "evening"),
    [rescheduleSlots],
  );

  if (!isHydrated) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <Skeleton variant="rectangular" />
        </div>
      </main>
    );
  }

  if (!activePin) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.pinGateWrap}>
            <Card
              className={styles.pinCard}
              elevation="md"
              padding="lg"
              eyebrow="Restricted Clinic Operations"
              title="Dr. Kritika Sharma — Clinic Desk"
              subtitle={`${CLINIC_CONFIG.clinicLegalName} • ${CLINIC_CONFIG.address.shortDisplay}`}
              badge={
                <Badge variant="brand" size="sm" icon={<LockIcon size={12} />}>
                  PIN Protected
                </Badge>
              }
            >
              <form onSubmit={handleUnlock} className={styles.pinForm}>
                <Input
                  label="Clinic Access PIN"
                  required
                  type="password"
                  inputMode="numeric"
                  autoComplete="current-password"
                  placeholder="Enter 4-digit clinic PIN"
                  value={pinInput}
                  onChange={(event) => {
                    setPinInput(event.target.value);
                    if (pinError) setPinError("");
                  }}
                  error={pinError}
                  leadingIcon={<LockIcon size={18} />}
                  helperText="Authorized clinic staff access only. Disallowed from search indexing."
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  leadingIcon={<ShieldCheckIcon size={18} />}
                >
                  Unlock Clinic Operations Desk
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Header Banner */}
        <header className={styles.headerCard}>
          <div className={styles.headerMeta}>
            <div className={styles.badgeRow}>
              <Badge
                variant="brand"
                size="sm"
                icon={<StethoscopeIcon size={12} />}
              >
                Doctor Operations Desk
              </Badge>
              <Badge
                variant={storageMode === "supabase" ? "success" : "info"}
                size="sm"
                dot
              >
                {storageMode === "supabase"
                  ? "Supabase PostgreSQL Live"
                  : "Local Demo Fallback Mode"}
              </Badge>
            </div>
            <h1 className={styles.title}>
              {CLINIC_CONFIG.leadPhysician.name} &mdash; Patient Queue
            </h1>
            <p className={styles.subtitle}>
              {CLINIC_CONFIG.leadPhysician.credential} &bull;{" "}
              {CLINIC_CONFIG.address.shortDisplay}
            </p>
          </div>

          <div className={styles.headerActions}>
            <Button
              variant="outline"
              size="sm"
              leadingIcon={<RefreshCwIcon size={14} />}
              onClick={() => setRefreshTick((n) => n + 1)}
              isLoading={isLoading}
            >
              Refresh Queue
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={<LockIcon size={14} />}
              onClick={handleLock}
            >
              Lock Desk
            </Button>
          </div>
        </header>

        {/* Today's Stats Strip */}
        <section aria-label="Today's clinic metrics" className={styles.statsGrid}>
          <Card
            elevation="sm"
            padding="sm"
            eyebrow="Today's Total"
            badge={
              <Badge
                variant="brand"
                size="sm"
                icon={<ClipboardListIcon size={12} />}
              >
                Active
              </Badge>
            }
          >
            <p className={styles.statValue}>{todayStats.total}</p>
            <p className={styles.statMeta}>
              Scheduled for {todayIst ? formatReadableDate(todayIst) : "Today"}
            </p>
          </Card>

          <Card
            elevation="sm"
            padding="sm"
            eyebrow="In-Clinic Visits"
            badge={
              <Badge variant="accent" size="sm" icon={<MapPinIcon size={12} />}>
                NIT Faridabad
              </Badge>
            }
          >
            <p className={styles.statValue}>{todayStats.inClinic}</p>
            <p className={styles.statMeta}>Face-to-face consultations</p>
          </Card>

          <Card
            elevation="sm"
            padding="sm"
            eyebrow="Online Video Consults"
            badge={
              <Badge variant="info" size="sm" icon={<VideoIcon size={12} />}>
                Google Meet
              </Badge>
            }
          >
            <p className={styles.statValue}>{todayStats.onlineVideo}</p>
            <p className={styles.statMeta}>HD Telehealth + Courier</p>
          </Card>

          <Card
            elevation="sm"
            padding="sm"
            eyebrow="Completed"
            badge={
              <Badge
                variant="success"
                size="sm"
                icon={<CheckCircleIcon size={12} />}
              >
                Reviewed
              </Badge>
            }
          >
            <p className={styles.statValue}>{todayStats.completed}</p>
            <p className={styles.statMeta}>Consultations wrapped up today</p>
          </Card>
        </section>

        {/* Filter Controls */}
        <section
          aria-label="Filter appointments"
          className={styles.controlsPanel}
        >
          <div className={styles.controlsGrid}>
            <Input
              label="Search Patient Queue"
              placeholder="Search name, phone, UTR, PIN code, city, concern, or HK-2026 ref..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              leadingIcon={<SearchIcon size={18} />}
            />

            <div className={styles.dateFilterRow}>
              <Input
                label="Appointment Date"
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDateOverride(event.target.value)}
                leadingIcon={<CalendarIcon size={18} />}
              />
              <div className={styles.quickFilterButtons}>
                <Button
                  variant={selectedDate === todayIst ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDateOverride(todayIst)}
                >
                  Today
                </Button>
                {tomorrowIst ? (
                  <Button
                    variant={
                      selectedDate === tomorrowIst ? "primary" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedDateOverride(tomorrowIst)}
                  >
                    Tomorrow
                  </Button>
                ) : null}
                <Button
                  variant={selectedDate === "" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDateOverride("")}
                >
                  All Dates
                </Button>
              </div>
            </div>
          </div>

          <Tabs
            items={statusTabs}
            variant="pill"
            activeId={statusTab}
            onChange={(id) => setStatusTab(id as DeskStatusTab)}
            ariaLabel="Filter appointments by status"
          />
        </section>

        {actionBanner ? (
          <AlertBanner
            variant={actionBanner.variant}
            title={actionBanner.title}
            dismissible
            onDismiss={() => setActionBanner(null)}
            action={
              actionBanner.actionUrl ? (
                <ButtonLink
                  href={actionBanner.actionUrl}
                  external
                  variant="outline"
                  size="sm"
                  leadingIcon={<WhatsAppIcon size={14} />}
                >
                  {actionBanner.actionLabel ?? "Open WhatsApp"}
                </ButtonLink>
              ) : undefined
            }
          >
            {actionBanner.message}
          </AlertBanner>
        ) : null}

        {loadError ? (
          <AlertBanner
            variant="error"
            title="Queue Synchronization Issue"
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRefreshTick((n) => n + 1)}
              >
                Retry
              </Button>
            }
          >
            {loadError}
          </AlertBanner>
        ) : null}

        {/* Patient Queue Cards */}
        {isLoading && appointments.length === 0 ? (
          <div className={styles.skeletonList}>
            <Skeleton variant="card" />
            <Skeleton variant="card" />
          </div>
        ) : visibleAppointments.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>No matching appointments found</p>
            <p className={styles.emptyText}>
              {selectedDate
                ? `There are no ${statusTab === "all" ? "" : `${statusTab} `}consultations scheduled for ${formatReadableDate(selectedDate)} matching your search.`
                : "No appointments match your current filter."}
            </p>
            <div className={styles.quickFilterButtons}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setStatusTab("all");
                  setSelectedDateOverride("");
                }}
              >
                View All Dates
              </Button>
            </div>
          </div>
        ) : (
          <section
            aria-label="Actionable patient queue"
            className={styles.queueGrid}
          >
            {visibleAppointments.map((appt) => {
              const isBusy = updatingId === appt.id;
              const paymentBadge = paymentBadgeForAppointment(appt);
              const canVerifyUpi =
                appt.payment_mode === "upi-advance" &&
                appt.payment_status !== "verified" &&
                appt.payment_status !== "waived" &&
                appt.status !== "cancelled";
              const formattedAddress = formatCourierAddress({
                deliveryAddress: appt.delivery_address,
                deliveryLandmark: appt.delivery_landmark,
                deliveryCity: appt.delivery_city,
                deliveryState: appt.delivery_state,
                deliveryPincode: appt.delivery_pincode,
              });

              const demographics = [
                appt.patient_age !== null ? `${appt.patient_age} yrs` : null,
                appt.patient_gender ? appt.patient_gender : null,
                `+91 ${appt.patient_phone}`,
                appt.alternate_phone ? `Alt: +91 ${appt.alternate_phone}` : null,
              ]
                .filter(Boolean)
                .join(" • ");

              return (
                <Card
                  key={appt.id}
                  elevation="sm"
                  padding="md"
                  eyebrow={`${appt.booking_reference} • ${formatReadableDate(appt.appointment_date)} at ${appt.time_slot}`}
                  title={appt.patient_name}
                  subtitle={demographics}
                  badge={
                    <div className={styles.queueBadges}>
                      {appt.rescheduled_count > 0 ? (
                        <Badge variant="warning" size="sm">
                          Rescheduled ({appt.rescheduled_count}x)
                        </Badge>
                      ) : null}
                      <Badge
                        variant={badgeVariantForStatus(appt.status)}
                        size="sm"
                        dot
                      >
                        {appt.status}
                      </Badge>
                    </div>
                  }
                  footer={
                    <div className={styles.cardFooterActions}>
                      <ButtonLink
                        href={buildPatientWhatsAppFollowUpUrl(appt)}
                        external
                        variant="outline"
                        size="sm"
                        leadingIcon={<WhatsAppIcon size={14} />}
                      >
                        WhatsApp Follow-Up
                      </ButtonLink>

                      <div className={styles.statusActionGroup}>
                        {canVerifyUpi ? (
                          <Button
                            variant="secondary"
                            size="sm"
                            isLoading={isBusy}
                            leadingIcon={<ShieldCheckIcon size={14} />}
                            onClick={() => void handleVerifyUpiPayment(appt)}
                          >
                            Verify UPI Payment
                          </Button>
                        ) : null}

                        <Button
                          variant="outline"
                          size="sm"
                          disabled={
                            isBusy ||
                            appt.status === "cancelled" ||
                            appt.status === "completed"
                          }
                          leadingIcon={<CalendarIcon size={14} />}
                          onClick={() => openRescheduleModal(appt)}
                        >
                          Reschedule
                        </Button>

                        <Button
                          variant="primary"
                          size="sm"
                          isLoading={isBusy}
                          disabled={
                            appt.status === "completed" ||
                            appt.status === "cancelled"
                          }
                          leadingIcon={<CheckCircleIcon size={14} />}
                          onClick={() =>
                            void handleUpdateStatus(appt, "completed")
                          }
                        >
                          Mark Completed
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={
                            isBusy ||
                            appt.status === "cancelled" ||
                            appt.status === "completed"
                          }
                          leadingIcon={<CloseIcon size={14} />}
                          onClick={() =>
                            void handleUpdateStatus(appt, "cancelled")
                          }
                        >
                          Cancel Slot
                        </Button>
                      </div>
                    </div>
                  }
                >
                  <div className={styles.queueCardBody}>
                    <div className={styles.queueBadges}>
                      <Badge
                        variant={
                          appt.consultation_mode === "online-video"
                            ? "info"
                            : "accent"
                        }
                        size="sm"
                        icon={
                          appt.consultation_mode === "online-video" ? (
                            <VideoIcon size={12} />
                          ) : (
                            <MapPinIcon size={12} />
                          )
                        }
                      >
                        {appt.consultation_mode === "online-video"
                          ? "Video Call"
                          : IN_CLINIC_MODE_DISPLAY}
                      </Badge>

                      {appt.consultation_mode === "online-video" ||
                      appt.payment_mode === "upi-advance" ? (
                        <Badge
                          variant={paymentBadge.variant}
                          size="sm"
                          icon={<ShieldCheckIcon size={12} />}
                        >
                          {paymentBadge.label}
                        </Badge>
                      ) : null}

                      {appt.upi_transaction_ref ? (
                        <Badge variant="info" size="sm">
                          UTR: {appt.upi_transaction_ref}
                        </Badge>
                      ) : null}

                      {appt.consultation_mode === "online-video" &&
                      appt.consultation_fee !== null ? (
                        <Badge variant="gold" size="sm">
                          Fee: ₹{appt.consultation_fee}
                        </Badge>
                      ) : null}

                      <Badge
                        variant="brand"
                        size="sm"
                        icon={<PhoneIcon size={12} />}
                      >
                        {appt.patient_phone}
                      </Badge>
                    </div>

                    <div className={styles.detailBlock}>
                      <p className={styles.detailLabel}>
                        Concern &amp; Clinical Notes
                      </p>
                      <p className={styles.detailValue}>
                        <strong>{appt.concern_name}</strong>
                      </p>
                      <p className={styles.statMeta}>
                        {appt.symptoms_notes ||
                          "No additional symptom notes recorded by patient."}
                      </p>
                    </div>

                    {appt.consultation_mode === "online-video" ||
                    formattedAddress ? (
                      <div className={styles.courierBlock}>
                        <div className={styles.courierHeader}>
                          <span className={styles.courierTitleGroup}>
                            <TruckIcon size={14} />
                            <span>Medicine Courier Address</span>
                          </span>
                          <div className={styles.courierMetaRow}>
                            {appt.delivery_pincode ? (
                              <Badge variant="info" size="sm">
                                PIN {appt.delivery_pincode}
                              </Badge>
                            ) : null}
                            {(() => {
                              const estCourier =
                                appt.estimated_courier_charge ??
                                (appt.consultation_mode === "online-video" &&
                                appt.delivery_pincode
                                  ? (estimateCourierByPincode(
                                      appt.delivery_pincode,
                                    )?.chargeRange ?? null)
                                  : null);
                              return estCourier ? (
                                <Badge variant="brand" size="sm">
                                  Est. Courier: {estCourier}
                                </Badge>
                              ) : null;
                            })()}
                            <Button
                              variant="ghost"
                              size="sm"
                              leadingIcon={<EditIcon size={14} />}
                              onClick={() => openEditAddressModal(appt)}
                            >
                              Edit Address
                            </Button>
                          </div>
                        </div>

                        <p className={styles.courierAddressText}>
                          {formattedAddress ||
                            "No courier address recorded yet. Click Edit Address to add."}
                        </p>
                        <p className={styles.statMeta}>
                          {appt.courier_charge_acknowledged
                            ? "Extra courier charges acknowledged by patient."
                            : "Remind patient that courier charges are extra."}
                        </p>
                      </div>
                    ) : null}

                    {appt.consultation_mode === "online-video" &&
                    appt.meet_link ? (
                      <div className={styles.meetRow}>
                        <span>Telehealth Room</span>
                        <a
                          href={appt.meet_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.meetLink}
                        >
                          <VideoIcon size={14} />
                          <span>Launch Meet</span>
                          <ExternalLinkIcon size={12} />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </Card>
              );
            })}
          </section>
        )}
      </div>

      {/* Inline Courier Address Edit Drawer */}
      <Modal
        isOpen={Boolean(editingAddressAppt)}
        onClose={closeEditAddressModal}
        mode="drawer"
        size="md"
        title="Edit Medicine Courier Address"
        subtitle={
          editingAddressAppt
            ? `${editingAddressAppt.patient_name} (${editingAddressAppt.booking_reference})`
            : undefined
        }
        footer={
          <div className={styles.modalFooterRow}>
            <Button
              variant="ghost"
              disabled={isSavingAddress}
              onClick={closeEditAddressModal}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              isLoading={isSavingAddress}
              leadingIcon={<CheckCircleIcon size={16} />}
              onClick={() => void handleSaveAddress()}
            >
              Save Courier Address
            </Button>
          </div>
        }
      >
        <div className={styles.modalStack}>
          {editAddressErrorMsg ? (
            <AlertBanner variant="error" title="Address Validation">
              {editAddressErrorMsg}
            </AlertBanner>
          ) : null}

          <Input
            label="Alternate Phone (Optional)"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit alternate mobile"
            disabled={isSavingAddress}
            value={editAltPhone}
            onChange={(event) => {
              setEditAltPhone(event.target.value);
              setEditAddressErrorMsg("");
            }}
            leadingIcon={<PhoneIcon size={18} />}
          />

          <CourierAddressForm
            value={editAddressForm}
            onChange={(next) => {
              setEditAddressForm(next);
              setEditAddressErrors({});
              setEditAddressErrorMsg("");
            }}
            errors={editAddressErrors}
            singleLineAddress
            hideAcknowledgement
            disabled={isSavingAddress}
            subtitle="Update address per patient's WhatsApp correction; syncs to Google Calendar."
          />
        </div>
      </Modal>

      {/* Live Conflict-Safe Reschedule Drawer */}
      <Modal
        isOpen={Boolean(rescheduleAppt)}
        onClose={closeRescheduleModal}
        mode="drawer"
        size="md"
        title="Reschedule Appointment"
        subtitle={
          rescheduleAppt
            ? `${rescheduleAppt.patient_name} (${rescheduleAppt.booking_reference}) • Current: ${formatReadableDate(rescheduleAppt.appointment_date)} at ${rescheduleAppt.time_slot}`
            : undefined
        }
        footer={
          <div className={styles.modalFooterRow}>
            <Button
              variant="ghost"
              disabled={isSavingReschedule}
              onClick={closeRescheduleModal}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              isLoading={isSavingReschedule}
              leadingIcon={<CalendarIcon size={16} />}
              onClick={() => void handleConfirmReschedule()}
            >
              Confirm Reschedule
            </Button>
          </div>
        }
      >
        <div className={styles.modalStack}>
          {rescheduleAppt ? (
            <AlertBanner variant="info" title="Google Calendar & Mobile Alert Sync">
              Confirming a new slot checks unified availability, increments{" "}
              <strong>rescheduled_count</strong> (currently{" "}
              {rescheduleAppt.rescheduled_count}), and shifts Dr.
              Kritika&apos;s Android &amp; iPhone calendar alert automatically.
            </AlertBanner>
          ) : null}

          {rescheduleSubmitError ? (
            <AlertBanner variant="error" title="Reschedule Error">
              {rescheduleSubmitError}
            </AlertBanner>
          ) : null}

          <Input
            label="New Appointment Date"
            required
            type="date"
            min={todayIst || undefined}
            disabled={isSavingReschedule}
            value={rescheduleDate}
            onChange={(event) => {
              setRescheduleDate(event.target.value);
              setRescheduleSlot("");
              setRescheduleSubmitError("");
            }}
            leadingIcon={<CalendarIcon size={18} />}
          />

          {todayIst && tomorrowIst ? (
            <div className={styles.quickFilterButtons}>
              <Button
                variant={rescheduleDate === todayIst ? "primary" : "outline"}
                size="sm"
                onClick={() => {
                  setRescheduleDate(todayIst);
                  setRescheduleSlot("");
                }}
              >
                Today
              </Button>
              <Button
                variant={rescheduleDate === tomorrowIst ? "primary" : "outline"}
                size="sm"
                onClick={() => {
                  setRescheduleDate(tomorrowIst);
                  setRescheduleSlot("");
                }}
              >
                Tomorrow
              </Button>
            </div>
          ) : null}

          {rescheduleDate && todayIst && rescheduleDate < todayIst ? (
            <AlertBanner variant="error" title="Invalid Date">
              Reschedule date cannot be in the past. Please pick today or an upcoming date.
            </AlertBanner>
          ) : rescheduleSlotsError ? (
            <AlertBanner variant="error" title="Unable to Load Slots">
              {rescheduleSlotsError}
            </AlertBanner>
          ) : rescheduleSlotsLoading ? (
            <div className={styles.slotSkeletonGrid}>
              {SLOT_SKELETON_ITEMS.map((item) => (
                <Skeleton
                  key={`desk-slot-skel-${item}`}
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
                <div className={styles.slotGrid}>
                  {morningRescheduleSlots.map((slot) => {
                    const isCurrent =
                      rescheduleAppt?.appointment_date === rescheduleDate &&
                      rescheduleAppt?.time_slot === slot.timeSlot;
                    const isSelected = rescheduleSlot === slot.timeSlot;
                    const isDisabled = slot.unavailable || isCurrent;
                    return (
                      <button
                        key={slot.timeSlot}
                        type="button"
                        disabled={isDisabled || isSavingReschedule}
                        onClick={() => {
                          setRescheduleSlot(slot.timeSlot);
                          setRescheduleSubmitError("");
                        }}
                        className={cn(
                          styles.slotButton,
                          isSelected && styles.slotSelected,
                        )}
                      >
                        <span>{slot.timeSlot}</span>
                        {isCurrent ? (
                          <span className={styles.slotSubtext}>Current</span>
                        ) : slot.unavailable ? (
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
                <div className={styles.slotGrid}>
                  {eveningRescheduleSlots.map((slot) => {
                    const isCurrent =
                      rescheduleAppt?.appointment_date === rescheduleDate &&
                      rescheduleAppt?.time_slot === slot.timeSlot;
                    const isSelected = rescheduleSlot === slot.timeSlot;
                    const isDisabled = slot.unavailable || isCurrent;
                    return (
                      <button
                        key={slot.timeSlot}
                        type="button"
                        disabled={isDisabled || isSavingReschedule}
                        onClick={() => {
                          setRescheduleSlot(slot.timeSlot);
                          setRescheduleSubmitError("");
                        }}
                        className={cn(
                          styles.slotButton,
                          isSelected && styles.slotSelected,
                        )}
                      >
                        <span>{slot.timeSlot}</span>
                        {isCurrent ? (
                          <span className={styles.slotSubtext}>Current</span>
                        ) : slot.unavailable ? (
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
      </Modal>
    </main>
  );
}

export default ClinicDeskPortal;
