/**
 * Homeokriti Clinical Platform — Safe GA4 & Meta Pixel Conversion Helpers
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Fires conversion telemetry cleanly when NEXT_PUBLIC_GA_MEASUREMENT_ID and/or
 * NEXT_PUBLIC_META_PIXEL_ID are configured, while silently no-oping with zero
 * console errors during SSR, blocked trackers, or unconfigured environments.
 */
import { getOnlineConsultationFee } from "@/lib/slots";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type BookingStage = "started" | "completed";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function safeGtagEvent(
  eventName: string,
  params: Record<string, unknown>,
): void {
  if (!isBrowser()) return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  } catch {
    // Ignore blocked or unavailable analytics runtime
  }
}

function safeFbqTrack(
  eventName: string,
  params?: Record<string, unknown>,
): void {
  if (!isBrowser()) return;
  try {
    if (typeof window.fbq === "function") {
      if (params) {
        window.fbq("track", eventName, params);
      } else {
        window.fbq("track", eventName);
      }
    }
  } catch {
    // Ignore blocked or unavailable Meta Pixel runtime
  }
}

function normalizeBookingMode(mode: string): "online-video" | "in-clinic" {
  const lowered = mode.trim().toLowerCase();
  if (lowered === "online-video" || lowered === "video") {
    return "online-video";
  }
  return "in-clinic";
}

/**
 * Tracks a patient WhatsApp outreach click across GA4 and Meta Pixel.
 */
export function trackWhatsAppClick(
  source: string,
  conditionName?: string,
): void {
  const cleanSource = source.trim() || "unknown";
  const cleanCondition = conditionName?.trim();

  safeGtagEvent("whatsapp_click", {
    source: cleanSource,
    ...(cleanCondition ? { condition_name: cleanCondition } : {}),
  });

  safeFbqTrack("Contact", {
    content_name: cleanCondition || "WhatsApp Consultation",
    content_category: cleanSource,
  });
}

/**
 * Tracks a patient `tel:` phone call click across GA4 and Meta Pixel.
 */
export function trackCallClick(source: string): void {
  const cleanSource = source.trim() || "unknown";

  safeGtagEvent("phone_call_click", {
    source: cleanSource,
  });

  safeFbqTrack("Contact", {
    content_name: "Phone Call",
    content_category: cleanSource,
  });
}

/**
 * Tracks consultation booking funnel milestones across GA4 and Meta Pixel.
 * - `started` fires GA4 `begin_checkout` + Meta Pixel `Schedule` / checkout metadata
 * - `completed` fires GA4 `purchase` (100 INR for `online-video`) + Meta Pixel `Schedule`
 */
export function trackBookingEvent(
  stage: BookingStage,
  mode: string,
  conditionName?: string,
  bookingReference?: string,
): void {
  const normalizedMode = normalizeBookingMode(mode);
  const isOnlineVideo = normalizedMode === "online-video";
  const feeValue = isOnlineVideo ? getOnlineConsultationFee() : 0;
  const cleanCondition = conditionName?.trim();
  const itemLabel = cleanCondition
    ? `Consultation: ${cleanCondition}`
    : "Homeopathic Consultation";

  const gaItems = [
    {
      item_id: normalizedMode,
      item_name: itemLabel,
      item_category: normalizedMode,
      price: feeValue,
      quantity: 1,
    },
  ];

  if (stage === "started") {
    safeGtagEvent("begin_checkout", {
      currency: "INR",
      value: feeValue,
      consultation_mode: normalizedMode,
      ...(cleanCondition ? { condition_name: cleanCondition } : {}),
      items: gaItems,
    });

    safeFbqTrack("Schedule", {
      stage: "started",
      content_name: cleanCondition || "Homeopathic Consultation",
      content_category: normalizedMode,
      currency: "INR",
      value: feeValue,
    });
    return;
  }

  safeGtagEvent("purchase", {
    transaction_id: bookingReference || `HK-${Date.now()}`,
    currency: "INR",
    value: feeValue,
    consultation_mode: normalizedMode,
    ...(cleanCondition ? { condition_name: cleanCondition } : {}),
    items: gaItems,
  });

  safeFbqTrack("Schedule", {
    stage: "completed",
    content_name: cleanCondition || "Homeopathic Consultation",
    content_category: normalizedMode,
    currency: "INR",
    value: feeValue,
  });
}
