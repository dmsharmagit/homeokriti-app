/**
 * Homeokriti API Route — Real-Time Slot Availability
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * GET /api/appointments/slots?date=YYYY-MM-DD&doctorId=...
 */
import { NextResponse, type NextRequest } from "next/server";
import { BookingServiceError, getSlotsForDate } from "@/lib/appointments";
import { getTodayIstDateString } from "@/lib/slots";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get("date")?.trim() || getTodayIstDateString();
    const doctorId = searchParams.get("doctorId")?.trim() || undefined;

    const availability = await getSlotsForDate(date, doctorId);

    return NextResponse.json(availability, {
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
      { error: "Unable to retrieve appointment slot availability." },
      { status: 500 },
    );
  }
}
