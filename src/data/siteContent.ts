/**
 * Homeokriti Clinical Platform — Client-Safe Site Settings & Homepage Content Types
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Shared type contracts and static fallback defaults for Sanity `siteSettings`
 * and `homePage` singletons. Safe for both Server Components and Client
 * Components without bundling server-only `node:fs` or `next/cache` modules.
 */
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { LEAD_DOCTOR } from "@/data/doctors";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import {
  getClinicUpiConfig,
  getClinicWhatsAppDigits,
  getOnlineConsultationFee,
} from "@/lib/slots";

export interface SiteSettingsData {
  clinicName: string;
  clinicLegalName: string;
  logoUrl?: string;
  logoAlt: string;
  doctorName: string;
  doctorQualification: string;
  doctorPortraitUrl: string;
  doctorPortraitAlt: string;
  clinicAddress: string;
  clinicAddressShort: string;
  whatsappNumber: string;
  whatsAppHref: string;
  phoneDisplay: string;
  upiId: string;
  upiName: string;
  onlineConsultationFee: number;
}

export interface HomePageData {
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageUrl: string;
  heroImageAlt: string;
  aboutTitle: string;
  aboutStory: string;
  ctaHeadline: string;
  ctaSubtext: string;
}

export function normalizeWhatsAppDigits(raw: string | null | undefined): string {
  const digits = raw?.replace(/\D/g, "") ?? "";
  if (digits.length >= 10) {
    return digits.length === 10 ? `91${digits}` : digits;
  }
  return getClinicWhatsAppDigits();
}

export function formatPhoneDisplayFromDigits(digits: string): string {
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return CLINIC_CONFIG.phoneDisplay;
}

export function getDefaultSiteSettings(): SiteSettingsData {
  const whatsappNumber = getClinicWhatsAppDigits();
  const upiConfig = getClinicUpiConfig();

  return {
    clinicName: CLINIC_CONFIG.brandName,
    clinicLegalName: CLINIC_CONFIG.clinicLegalName,
    logoUrl: undefined,
    logoAlt: CLINIC_CONFIG.brandName,
    doctorName: LEAD_DOCTOR.name,
    doctorQualification: LEAD_DOCTOR.credential,
    doctorPortraitUrl: MEDIA_ASSETS.doctorPortrait.src,
    doctorPortraitAlt: `${LEAD_DOCTOR.name}, ${LEAD_DOCTOR.credential}`,
    clinicAddress: CLINIC_CONFIG.address.fullDisplay,
    clinicAddressShort: CLINIC_CONFIG.address.shortDisplay,
    whatsappNumber,
    whatsAppHref: `https://wa.me/${whatsappNumber}`,
    phoneDisplay: formatPhoneDisplayFromDigits(whatsappNumber),
    upiId: upiConfig.upiId,
    upiName: upiConfig.upiName,
    onlineConsultationFee: getOnlineConsultationFee(),
  };
}

export const DEFAULT_HERO_HEADLINE =
  "Restore Root-Cause Balance Naturally & Gently";

export const DEFAULT_HERO_SUBHEADLINE =
  `Unhurried constitutional case-taking led by ${CLINIC_CONFIG.leadPhysician.name} (${CLINIC_CONFIG.leadPhysician.shortCredential}). From autoimmune and hormonal health to integrative supportive care and dope-free sports recovery—gentle medicine grounded in individualized care.`;

export const DEFAULT_CTA_HEADLINE =
  "Begin Your Gentle Constitutional Healing Journey Today";

export const DEFAULT_CTA_SUBTEXT =
  `Speak directly with ${CLINIC_CONFIG.leadPhysician.displayTitle} for a comprehensive root-cause case assessment and individualized homeopathic remedy plan—either in-clinic at ${CLINIC_CONFIG.address.shortDisplay} or worldwide via HD video.`;

export const DEFAULT_HOME_PAGE: HomePageData = {
  heroBadge: CLINIC_CONFIG.tagline,
  heroHeadline: DEFAULT_HERO_HEADLINE,
  heroSubheadline: DEFAULT_HERO_SUBHEADLINE,
  heroImageUrl: MEDIA_ASSETS.holisticConsultation.src,
  heroImageAlt: MEDIA_ASSETS.holisticConsultation.alt,
  aboutTitle: "Why Patients Choose Homeokriti",
  aboutStory: LEAD_DOCTOR.bio,
  ctaHeadline: DEFAULT_CTA_HEADLINE,
  ctaSubtext: DEFAULT_CTA_SUBTEXT,
};
