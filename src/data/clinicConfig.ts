/**
 * Homeokriti Clinical Platform — Clinic & Physician Metadata Constants
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * Single source of truth for clinic contact info, address, hours, and
 * structured-data constants shared across Layout JSON-LD, Navbar, Footer,
 * SEO routes, booking drawer, and llms.txt documentation.
 */
import { DOCTORS, LEAD_DOCTOR } from "@/data/doctors";

export const CLINIC_CONFIG = {
  brandName: "Homeokriti",
  clinicLegalName: "Homeokriti — Classical & Integrative Homoeopathy Clinic",
  siteUrl: "https://homeokriti.com",
  tagline: "Classical & Integrative Homoeopathy",
  phoneDisplay: "+91 98765 43210",
  phoneE164: "+919876543210",
  whatsAppHref: "https://wa.me/919876543210",
  email: "care@homeokriti.com",
  address: {
    streetAddress: "Jawahar Colony, NIT",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    postalCode: "121005",
    addressCountry: "IN",
    fullDisplay:
      "Homeokriti — Classical & Integrative Homoeopathy Clinic, Jawahar Colony, NIT, Faridabad, Haryana, India",
    shortDisplay: "Jawahar Colony, NIT, Faridabad, Haryana",
  },
  hours: {
    clinicDays: "Monday – Saturday",
    clinicTimes: "10:00 AM – 2:00 PM • 4:30 PM – 7:30 PM",
    sundayTelehealth: "Sunday Telehealth: Pre-booked online video consultations",
  },
  leadPhysician: {
    id: LEAD_DOCTOR.id,
    name: LEAD_DOCTOR.name,
    displayTitle: `${LEAD_DOCTOR.name} (${LEAD_DOCTOR.shortCredential})`,
    credential: LEAD_DOCTOR.credential,
    shortCredential: LEAD_DOCTOR.shortCredential,
    university: LEAD_DOCTOR.university,
    role: LEAD_DOCTOR.role,
    clinicalFocus: LEAD_DOCTOR.clinicalFocus,
    philosophyQuote: LEAD_DOCTOR.philosophyQuote,
  },
  doctors: DOCTORS,
  brandLogoCandidates: [
    "/images/homeokriti-logo.png",
    "/images/homeokriti-logo.jpg",
    "/images/homeokriti-logo.jpeg",
    "/images/homeokriti-logo.webp",
  ] as readonly string[],
  defaultSchemaLogoPath: "/images/homeokriti-logo.png",
  lastUpdatedIso: "2026-12-07",
} as const;
