/**
 * Homeokriti Clinical Platform — Global Consultation Booking Context & Provider
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * Mounted globally in src/app/layout.tsx so clicking any consultation CTA
 * across Navbar, Hero, Treatment Cards, Treatment Detail sidebars, or Mobile
 * Sticky Bar opens the interactive 4-step ConsultationModal drawer instantly
 * without page reloads—pre-selecting the matched disease and care program.
 */
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ConsultationModal } from "@/components/sections/ConsultationModal";
import { DISEASES, type DiseaseCondition } from "@/data/diseases";
import type { SiteSettingsData } from "@/data/siteContent";

export type ConsultationType =
  | "constitutional-intake"
  | "integrative-supportive"
  | "metabolic-performance"
  | "pediatric-hormonal";

export type BookingVisitMode = "in-clinic" | "video";

export interface BookingModalOptions {
  conditionSlug?: string;
  consultationType?: ConsultationType;
  visitMode?: BookingVisitMode;
}

export interface BookingContextValue {
  isOpen: boolean;
  activeConditionSlug: string;
  activeConsultationType: ConsultationType;
  openBookingModal: (input?: string | BookingModalOptions) => void;
  closeBookingModal: () => void;
}

export const BookingContext = createContext<BookingContextValue | null>(null);

export function inferConsultationType(
  conditionSlug?: string,
  diseases: readonly DiseaseCondition[] = DISEASES,
): ConsultationType {
  if (!conditionSlug || conditionSlug === "general-constitutional") {
    return "constitutional-intake";
  }
  const disease = diseases.find((item) => item.slug === conditionSlug);
  if (!disease) return "constitutional-intake";

  if (disease.careType === "Integrative Supportive Care") {
    return "integrative-supportive";
  }
  if (disease.careType === "Metabolic & Performance Program") {
    return "metabolic-performance";
  }
  if (disease.pillar === "Women & Child") {
    return "pediatric-hormonal";
  }
  return "constitutional-intake";
}

export function BookingProvider({
  children,
  diseases = DISEASES,
  siteSettings,
}: {
  children: ReactNode;
  diseases?: readonly DiseaseCondition[];
  siteSettings?: SiteSettingsData;
}) {
  const [state, setState] = useState<{
    isOpen: boolean;
    conditionSlug: string;
    consultationType: ConsultationType;
    visitMode: BookingVisitMode;
    sessionId: number;
  }>({
    isOpen: false,
    conditionSlug: "general-constitutional",
    consultationType: "constitutional-intake",
    visitMode: "in-clinic",
    sessionId: 0,
  });

  const openBookingModal = useCallback(
    (input?: string | BookingModalOptions) => {
      const normalized: BookingModalOptions =
        typeof input === "string" ? { conditionSlug: input } : (input ?? {});
      const slug = normalized.conditionSlug || "general-constitutional";
      const consultationType =
        normalized.consultationType ?? inferConsultationType(slug, diseases);
      const visitMode = normalized.visitMode ?? "in-clinic";

      setState((prev) => ({
        isOpen: true,
        conditionSlug: slug,
        consultationType,
        visitMode,
        sessionId: prev.sessionId + 1,
      }));
    },
    [diseases],
  );

  const closeBookingModal = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isOpen: false,
    }));
  }, []);

  const contextValue = useMemo<BookingContextValue>(
    () => ({
      isOpen: state.isOpen,
      activeConditionSlug: state.conditionSlug,
      activeConsultationType: state.consultationType,
      openBookingModal,
      closeBookingModal,
    }),
    [
      state.isOpen,
      state.conditionSlug,
      state.consultationType,
      openBookingModal,
      closeBookingModal,
    ],
  );

  return (
    <BookingContext.Provider value={contextValue}>
      {children}
      <ConsultationModal
        key={state.sessionId}
        isOpen={state.isOpen}
        onClose={closeBookingModal}
        diseases={diseases}
        siteSettings={siteSettings}
        initialCondition={state.conditionSlug}
        initialConsultationType={state.consultationType}
        initialVisitMode={state.visitMode}
      />
    </BookingContext.Provider>
  );
}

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
