/**
 * Homeokriti Clinical Platform — Google Calendar API v3 & iOS/Android Alert Sync
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Uses Google Service Account OAuth2 JWT assertion via Node.js crypto to
 * create, reschedule/update, and cancel appointments on Google Calendar with
 * native popup push reminders (30 min & 10 min prior) for both Android and
 * iOS (iPhone) calendars, plus Google Meet provisioning for video consults.
 */
import crypto from "node:crypto";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  IN_CLINIC_MODE_DISPLAY,
  findSlotTemplate,
  formatCourierAddress,
  formatPaymentSummaryLabel,
  formatReadableDate,
  type ConsultationMode,
  type PaymentMode,
  type PaymentStatus,
} from "@/lib/slots";

export interface CalendarEventInput {
  bookingReference: string;
  doctorName: string;
  patientName: string;
  patientPhone: string;
  alternatePhone?: string | null;
  consultationMode: ConsultationMode;
  concernName: string;
  appointmentDate: string;
  timeSlot: string;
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
  courierChargeAcknowledged?: boolean;
  estimatedCourierCharge?: string | null;
  rescheduledCount?: number;
  existingMeetLink?: string | null;
}

export interface CalendarProvisionResult {
  calendarEventId: string;
  meetLink: string | null;
  summaryText: string;
  source: "google-calendar" | "local-fallback";
}

export interface CalendarCancelResult {
  cancelled: boolean;
  source: "google-calendar" | "local-fallback";
}

function isConfiguredCalendarEnv(): {
  configured: boolean;
  calendarId: string;
  serviceEmail: string;
  privateKey: string;
} {
  const calendarId = process.env.GOOGLE_CALENDAR_ID?.trim() || "primary";
  const serviceEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() || "";
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY?.trim() || "";
  const privateKey = rawPrivateKey.replace(/\\n/g, "\n");

  const hasValidEmail =
    serviceEmail.includes("@") && !serviceEmail.includes("your-project");
  const hasValidKey =
    privateKey.includes("BEGIN PRIVATE KEY") &&
    !privateKey.includes("YOUR_PRIVATE_KEY_HERE");

  return {
    configured: hasValidEmail && hasValidKey,
    calendarId,
    serviceEmail,
    privateKey,
  };
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function fetchGoogleServiceAccessToken(
  serviceEmail: string,
  privateKey: string,
): Promise<string> {
  const nowSeconds = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: serviceEmail,
      scope: "https://www.googleapis.com/auth/calendar.events",
      aud: "https://oauth2.googleapis.com/token",
      exp: nowSeconds + 3600,
      iat: nowSeconds,
    }),
  );

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));

  const assertion = `${signingInput}.${signature}`;
  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!tokenRes.ok) {
    throw new Error(`Google OAuth token exchange failed (${tokenRes.status}).`);
  }

  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  if (!tokenJson.access_token) {
    throw new Error("Google OAuth response did not include an access_token.");
  }

  return tokenJson.access_token;
}

function buildFallbackMeetLink(bookingReference: string): string {
  const sanitized = bookingReference.toLowerCase().replace(/[^a-z0-9-]/g, "");
  return `https://meet.google.com/lookup/${sanitized}`;
}

function buildLocalCalendarSummary(input: CalendarEventInput): string {
  const modeLabel =
    input.consultationMode === "online-video"
      ? "Video Consult"
      : `In-Clinic (${CLINIC_CONFIG.address.shortDisplay})`;
  return `${input.bookingReference} • ${input.patientName} with ${input.doctorName} on ${formatReadableDate(input.appointmentDate)} at ${input.timeSlot} (${modeLabel})`;
}

function buildCalendarEventPayload(
  input: CalendarEventInput,
  includeConferenceRequest: boolean,
): Record<string, unknown> {
  const slot = findSlotTemplate(input.timeSlot);
  const start24 = slot?.start24 ?? "10:00";
  const end24 = slot?.end24 ?? "10:30";
  const startDateTime = `${input.appointmentDate}T${start24}:00+05:30`;
  const endDateTime = `${input.appointmentDate}T${end24}:00+05:30`;

  const modeTag =
    input.consultationMode === "online-video"
      ? "[Video Consult]"
      : "[In-Clinic]";
  const summary = `${modeTag} ${input.patientName} - ${input.concernName} (${input.bookingReference})`;

  const courierFormatted = formatCourierAddress({
    deliveryAddress: input.deliveryAddress,
    deliveryLandmark: input.deliveryLandmark,
    deliveryCity: input.deliveryCity,
    deliveryState: input.deliveryState,
    deliveryPincode: input.deliveryPincode,
  });

  const paymentSummary = formatPaymentSummaryLabel({
    consultationMode: input.consultationMode,
    consultationFee: input.consultationFee,
    paymentMode: input.paymentMode,
    paymentStatus: input.paymentStatus,
    upiTransactionRef: input.upiTransactionRef,
  });

  const meetHint =
    input.consultationMode === "online-video"
      ? (input.existingMeetLink ??
        buildFallbackMeetLink(input.bookingReference))
      : null;

  const descriptionLines = [
    `Booking Reference: ${input.bookingReference}`,
    `Physician: ${input.doctorName} (${CLINIC_CONFIG.leadPhysician.credential})`,
    `Patient: ${input.patientName}`,
    `Patient Phone: +91 ${input.patientPhone}`,
    `Alternate Phone: ${input.alternatePhone ? `+91 ${input.alternatePhone}` : "Not provided"}`,
    `Mode: ${input.consultationMode === "online-video" ? "Online Video Consultation (India)" : IN_CLINIC_MODE_DISPLAY}`,
    `Concern: ${input.concernName}`,
    `Symptoms / Notes: ${input.symptomsNotes?.trim() || "None provided"}`,
    input.consultationMode === "online-video"
      ? `UPI / Payment Status: ${paymentSummary}`
      : null,
    courierFormatted ? `Medicine Courier Address: ${courierFormatted}` : null,
    courierFormatted
      ? `Courier Charges: ${input.courierChargeAcknowledged ? "Extra (acknowledged by patient)" : "Extra"}${input.estimatedCourierCharge ? ` · Estimated 500g Parcel: ${input.estimatedCourierCharge}` : ""}`
      : null,
    typeof input.rescheduledCount === "number" && input.rescheduledCount > 0
      ? `Rescheduled Count: ${input.rescheduledCount}`
      : null,
    meetHint ? `Video Room: ${meetHint}` : null,
    `Clinic: ${CLINIC_CONFIG.address.fullDisplay}`,
  ].filter(Boolean);

  const payload: Record<string, unknown> = {
    summary,
    location:
      input.consultationMode === "online-video"
        ? (meetHint ?? "Google Meet (Online Video Consultation)")
        : CLINIC_CONFIG.address.fullDisplay,
    description: descriptionLines.join("\n"),
    start: {
      dateTime: startDateTime,
      timeZone: "Asia/Kolkata",
    },
    end: {
      dateTime: endDateTime,
      timeZone: "Asia/Kolkata",
    },
    // Native push/popup notifications on both Android and iPhone (iOS) calendars
    reminders: {
      useDefault: false,
      overrides: [
        { method: "popup", minutes: 30 },
        { method: "popup", minutes: 10 },
      ],
    },
  };

  if (
    includeConferenceRequest &&
    input.consultationMode === "online-video"
  ) {
    payload.conferenceData = {
      createRequest: {
        requestId: input.bookingReference,
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    };
  }

  return payload;
}

function extractMeetLink(
  eventData: {
    hangoutLink?: string;
    conferenceData?: {
      entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
    };
  },
  input: CalendarEventInput,
): string | null {
  if (input.consultationMode !== "online-video") return null;
  const videoEntryPoint = eventData.conferenceData?.entryPoints?.find(
    (entry) => entry.entryPointType === "video" && entry.uri,
  )?.uri;
  return (
    eventData.hangoutLink ??
    videoEntryPoint ??
    input.existingMeetLink ??
    buildFallbackMeetLink(input.bookingReference)
  );
}

export async function createCalendarEvent(
  input: CalendarEventInput,
): Promise<CalendarProvisionResult> {
  const summaryText = buildLocalCalendarSummary(input);
  const env = isConfiguredCalendarEnv();
  const fallbackId = `hk-cal-${input.bookingReference.toLowerCase()}`;
  const fallbackMeet =
    input.consultationMode === "online-video"
      ? (input.existingMeetLink ?? buildFallbackMeetLink(input.bookingReference))
      : null;

  if (!env.configured) {
    return {
      calendarEventId: fallbackId,
      meetLink: fallbackMeet,
      summaryText,
      source: "local-fallback",
    };
  }

  try {
    const accessToken = await fetchGoogleServiceAccessToken(
      env.serviceEmail,
      env.privateKey,
    );

    const baseEndpoint = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      env.calendarId,
    )}/events`;

    const primaryEndpoint =
      input.consultationMode === "online-video"
        ? `${baseEndpoint}?conferenceDataVersion=1`
        : baseEndpoint;

    let eventRes = await fetch(primaryEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(
        buildCalendarEventPayload(
          input,
          input.consultationMode === "online-video",
        ),
      ),
    });

    // Personal @gmail.com calendars reject service-account conferenceData creation;
    // retry without conferenceData so event & iOS/Android reminders still sync!
    if (!eventRes.ok && input.consultationMode === "online-video") {
      eventRes = await fetch(baseEndpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildCalendarEventPayload(input, false)),
      });
    }

    if (!eventRes.ok) {
      throw new Error(`Google Calendar insert failed (${eventRes.status}).`);
    }

    const eventData = (await eventRes.json()) as {
      id?: string;
      hangoutLink?: string;
      conferenceData?: {
        entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
      };
    };

    return {
      calendarEventId: eventData.id ?? fallbackId,
      meetLink: extractMeetLink(eventData, input),
      summaryText,
      source: "google-calendar",
    };
  } catch {
    // Never block patient slot confirmation if external Google Calendar API fails
    return {
      calendarEventId: fallbackId,
      meetLink: fallbackMeet,
      summaryText,
      source: "local-fallback",
    };
  }
}

export async function updateCalendarEvent(
  calendarEventId: string | null | undefined,
  input: CalendarEventInput,
): Promise<CalendarProvisionResult> {
  const summaryText = buildLocalCalendarSummary(input);
  const env = isConfiguredCalendarEnv();
  const fallbackId =
    calendarEventId || `hk-cal-${input.bookingReference.toLowerCase()}`;
  const fallbackMeet =
    input.consultationMode === "online-video"
      ? (input.existingMeetLink ?? buildFallbackMeetLink(input.bookingReference))
      : null;

  if (!env.configured) {
    return {
      calendarEventId: fallbackId,
      meetLink: fallbackMeet,
      summaryText,
      source: "local-fallback",
    };
  }

  // If the original booking only had a local fallback ID, create a real live event now
  if (!calendarEventId || calendarEventId.startsWith("hk-cal-")) {
    return createCalendarEvent(input);
  }

  try {
    const accessToken = await fetchGoogleServiceAccessToken(
      env.serviceEmail,
      env.privateKey,
    );

    const endpoint = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      env.calendarId,
    )}/events/${encodeURIComponent(calendarEventId)}`;

    const patchRes = await fetch(endpoint, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildCalendarEventPayload(input, false)),
    });

    if (patchRes.status === 404 || patchRes.status === 410) {
      return createCalendarEvent(input);
    }

    if (!patchRes.ok) {
      throw new Error(`Google Calendar update failed (${patchRes.status}).`);
    }

    const eventData = (await patchRes.json()) as {
      id?: string;
      hangoutLink?: string;
      conferenceData?: {
        entryPoints?: Array<{ entryPointType?: string; uri?: string }>;
      };
    };

    return {
      calendarEventId: eventData.id ?? calendarEventId,
      meetLink: extractMeetLink(eventData, input),
      summaryText,
      source: "google-calendar",
    };
  } catch {
    return {
      calendarEventId: fallbackId,
      meetLink: fallbackMeet,
      summaryText,
      source: "local-fallback",
    };
  }
}

export async function cancelCalendarEvent(
  calendarEventId: string | null | undefined,
): Promise<CalendarCancelResult> {
  const env = isConfiguredCalendarEnv();
  if (
    !env.configured ||
    !calendarEventId ||
    calendarEventId.startsWith("hk-cal-")
  ) {
    return {
      cancelled: true,
      source: "local-fallback",
    };
  }

  try {
    const accessToken = await fetchGoogleServiceAccessToken(
      env.serviceEmail,
      env.privateKey,
    );

    const endpoint = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
      env.calendarId,
    )}/events/${encodeURIComponent(calendarEventId)}`;

    const deleteRes = await fetch(endpoint, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!deleteRes.ok && deleteRes.status !== 404 && deleteRes.status !== 410) {
      throw new Error(`Google Calendar delete failed (${deleteRes.status}).`);
    }

    return {
      cancelled: true,
      source: "google-calendar",
    };
  } catch {
    return {
      cancelled: false,
      source: "local-fallback",
    };
  }
}

/** Backward-compatible alias for `createCalendarEvent`. */
export const provisionCalendarAndMeet = createCalendarEvent;
