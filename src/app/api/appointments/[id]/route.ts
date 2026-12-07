/**
 * Homeokriti API Route — Update Appointment Status, UPI Verification, Courier Address & Reschedule
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * PATCH /api/appointments/[id]
 */
import { NextResponse, type NextRequest } from "next/server";
import { BookingServiceError, updateAppointmentById } from "@/lib/appointments";
import type { AppointmentStatus, PaymentStatus } from "@/lib/slots";

function getExpectedClinicPin(): string {
  return process.env.NEXT_PUBLIC_CLINIC_PIN?.trim() || "2026";
}

function readOptionalNullableString(
  body: Record<string, unknown>,
  camel: string,
  snake: string,
): string | null | undefined {
  const hasKey = camel in body || snake in body;
  if (!hasKey) return undefined;
  const raw = body[camel] ?? body[snake];
  if (raw === null) return null;
  if (typeof raw === "string") return raw.trim();
  return undefined;
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const providedPin = request.headers.get("x-clinic-pin")?.trim();
  if (!providedPin || providedPin !== getExpectedClinicPin()) {
    return NextResponse.json(
      { error: "Valid clinic operations PIN is required." },
      { status: 401 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  try {
    const { id } = await context.params;
    const rawStatus = body.status;
    const status =
      typeof rawStatus === "string" && rawStatus.trim()
        ? (rawStatus.trim() as AppointmentStatus)
        : undefined;

    const rawPaymentStatus = body.paymentStatus ?? body.payment_status;
    const paymentStatus =
      typeof rawPaymentStatus === "string" && rawPaymentStatus.trim()
        ? ((rawPaymentStatus.trim() === "unpaid"
            ? "pending"
            : rawPaymentStatus.trim()) as PaymentStatus)
        : undefined;

    const hasCanonicalRef =
      "upiTransactionRef" in body || "upi_transaction_ref" in body;
    const upiTransactionRef = hasCanonicalRef
      ? readOptionalNullableString(
          body,
          "upiTransactionRef",
          "upi_transaction_ref",
        )
      : readOptionalNullableString(body, "utrNumber", "utr_number");

    const alternatePhone = readOptionalNullableString(
      body,
      "alternatePhone",
      "alternate_phone",
    );
    const deliveryAddress = readOptionalNullableString(
      body,
      "deliveryAddress",
      "delivery_address",
    );
    const deliveryLandmark = readOptionalNullableString(
      body,
      "deliveryLandmark",
      "delivery_landmark",
    );
    const deliveryCity = readOptionalNullableString(
      body,
      "deliveryCity",
      "delivery_city",
    );
    const deliveryState = readOptionalNullableString(
      body,
      "deliveryState",
      "delivery_state",
    );
    const deliveryPincode = readOptionalNullableString(
      body,
      "deliveryPincode",
      "delivery_pincode",
    );

    const rawCourierAck =
      body.courierChargeAcknowledged ?? body.courier_charge_acknowledged;
    const courierChargeAcknowledged =
      typeof rawCourierAck === "boolean" ? rawCourierAck : undefined;

    const appointmentDate =
      typeof (body.appointmentDate ?? body.appointment_date) === "string"
        ? String(body.appointmentDate ?? body.appointment_date).trim()
        : undefined;
    const timeSlot =
      typeof (body.timeSlot ?? body.time_slot) === "string"
        ? String(body.timeSlot ?? body.time_slot).trim()
        : undefined;

    const result = await updateAppointmentById(id, {
      status,
      paymentStatus,
      upiTransactionRef,
      alternatePhone,
      deliveryAddress,
      deliveryLandmark,
      deliveryCity,
      deliveryState,
      deliveryPincode,
      courierChargeAcknowledged,
      appointmentDate,
      timeSlot,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof BookingServiceError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }

    return NextResponse.json(
      { error: "Unable to update appointment status." },
      { status: 500 },
    );
  }
}
