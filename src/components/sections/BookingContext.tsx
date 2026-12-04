/**
 * Homeokriti Sections — Consultation Booking Context Hook
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { createContext, useContext } from "react";

export interface BookingContextValue {
  openBookingModal: (initialCondition?: string) => void;
}

export const BookingContext = createContext<BookingContextValue | null>(null);

export function useOptionalBooking(): BookingContextValue | null {
  return useContext(BookingContext);
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider.");
  }
  return ctx;
}
