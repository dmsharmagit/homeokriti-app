/**
 * Homeokriti API Route — Create & List Clinic Appointments
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * POST /api/appointments  — Validates booking, reserves unified slot, stores UPI/UTR & courier delivery metadata, syncs Calendar/Meet + WhatsApp URL
 * GET  /api/appointments  — Protected queue list for Dr. Kritika Sharma's /clinic-desk portal
 */
import { NextResponse, type NextRequest } from "next/server";
import {
  BookingServiceError,
  createAppointment,
  listAppointments,
} from "@/lib/appointments";

function getExpectedClinicPin(): string {
  return process.env.NEXT_PUBLIC_CLINIC_PIN?.trim() || "2026";
}

export async function GET(request: NextRequest) {
  const providedPin = request.headers.get("x-clinic-pin")?.trim();
  if (!providedPin || providedPin !== getExpectedClinicPin()) {
    return NextResponse.json(
      { error: "Valid clinic operations PIN is required." },
      { status: 401 },
    );
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const result = await listAppointments({
      date: searchParams.get("date"),
      search: searchParams.get("search"),
      status: searchParams.get("status"),
      doctorId: searchParams.get("doctorId"),
    });

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    if (error instanceof BookingServiceError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }

    return NextResponse.json(
      { error: "Unable to load clinic appointments." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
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
    const pickStr = (camel: string, snake: string): string | undefined => {
      const val = body[camel] ?? body[snake];
      return typeof val === "string" ? val : undefined;
    };

    const rawAge = body.patientAge ?? body.patient_age;
    const patientAge =
      typeof rawAge === "number" || typeof rawAge === "string" ? rawAge : null;

    const rawCourierAck =
      body.courierChargeAcknowledged ?? body.courier_charge_acknowledged;

    const result = await createAppointment({
      doctorId: pickStr("doctorId", "doctor_id"),
      patientName: pickStr("patientName", "patient_name") ?? "",
      patientPhone: pickStr("patientPhone", "patient_phone") ?? "",
      alternatePhone: pickStr("alternatePhone", "alternate_phone"),
      patientAge,
      patientGender: pickStr("patientGender", "patient_gender"),
      consultationMode:
        pickStr("consultationMode", "consultation_mode") ?? "",
      concernSlug: pickStr("concernSlug", "concern_slug"),
      concernName: pickStr("concernName", "concern_name"),
      symptomsNotes: pickStr("symptomsNotes", "symptoms_notes"),
      appointmentDate: pickStr("appointmentDate", "appointment_date") ?? "",
      timeSlot: pickStr("timeSlot", "time_slot") ?? "",
      paymentMode: pickStr("paymentMode", "payment_mode"),
      paymentMethod: pickStr("paymentMethod", "payment_method"),
      consultationFee:
        typeof (body.consultationFee ?? body.consultation_fee) === "number" &&
        Number.isFinite(body.consultationFee ?? body.consultation_fee)
          ? Number(body.consultationFee ?? body.consultation_fee)
          : null,
      upiTransactionRef: pickStr("upiTransactionRef", "upi_transaction_ref"),
      utrNumber: pickStr("utrNumber", "utr_number"),
      deliveryAddress: pickStr("deliveryAddress", "delivery_address"),
      deliveryLandmark: pickStr("deliveryLandmark", "delivery_landmark"),
      deliveryCity: pickStr("deliveryCity", "delivery_city"),
      deliveryState: pickStr("deliveryState", "delivery_state"),
      deliveryPincode: pickStr("deliveryPincode", "delivery_pincode"),
      estimatedCourierCharge: pickStr(
        "estimatedCourierCharge",
        "estimated_courier_charge",
      ),
      courierChargeAcknowledged: Boolean(rawCourierAck),
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof BookingServiceError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode },
      );
    }

    return NextResponse.json(
      { error: "Failed to create consultation appointment." },
      { status: 500 },
    );
  }
}
