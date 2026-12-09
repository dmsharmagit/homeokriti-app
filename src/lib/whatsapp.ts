/**
 * Homeokriti Clinical Platform — WhatsApp-First Conversion Link Builders
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Uses `process.env.NEXT_PUBLIC_CLINIC_WHATSAPP` (with safe fallback) to build
 * pre-filled condition-specific and general consultation WhatsApp links plus
 * normalized `tel:` dial links.
 */
import { CLINIC_CONFIG } from "@/data/clinicConfig";

/**
 * Resolves clinic WhatsApp digits without '+' (e.g. `919876543210`).
 * Prefers `NEXT_PUBLIC_CLINIC_WHATSAPP`, then optional Sanity override, then config.
 */
export function getWhatsAppPhoneNumber(overrideDigits?: string | null): string {
  const envDigits = process.env.NEXT_PUBLIC_CLINIC_WHATSAPP?.replace(/\D/g, "");
  if (envDigits && envDigits.length >= 10) {
    return envDigits.length === 10 ? `91${envDigits}` : envDigits;
  }

  const customDigits = overrideDigits?.replace(/\D/g, "");
  if (customDigits && customDigits.length >= 10) {
    return customDigits.length === 10 ? `91${customDigits}` : customDigits;
  }

  return CLINIC_CONFIG.phoneE164.replace(/\D/g, "");
}

/**
 * Exact Hinglish pre-filled condition inquiry message for Dr. Kritika Sharma.
 */
export function buildConditionWhatsAppMessage(diseaseName: string): string {
  return `Hi Homeokriti, mujhe ${diseaseName} ke treatment ke baare mein Dr. Kritika se consult karna hai.`;
}

/**
 * Builds a condition-specific pre-filled `https://wa.me/...` link.
 */
export function buildConditionWhatsAppUrl(
  diseaseName: string,
  overrideDigits?: string | null,
): string {
  const digits = getWhatsAppPhoneNumber(overrideDigits);
  const message = buildConditionWhatsAppMessage(diseaseName);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a general clinic WhatsApp link with optional pre-filled message.
 */
export function buildGeneralWhatsAppUrl(
  message = "Hi Homeokriti, mujhe Dr. Kritika se consultation ke baare mein consult karna hai.",
  overrideDigits?: string | null,
): string {
  const digits = getWhatsAppPhoneNumber(overrideDigits);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats a clean `tel:+91XXXXXXXXXX` href from phone display or digits.
 */
export function buildTelHref(phoneOrDigits?: string | null): string {
  const digits = phoneOrDigits?.replace(/\D/g, "");
  if (digits && digits.length >= 10) {
    const normalized = digits.length === 10 ? `91${digits}` : digits;
    return `tel:+${normalized}`;
  }
  return `tel:${CLINIC_CONFIG.phoneE164}`;
}
