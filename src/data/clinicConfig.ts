/**
 * Homeokriti Clinical Platform — Clinic & Physician Metadata Constants
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Single source of truth for clinic contact info, address, hours, and
 * structured-data constants shared across Layout JSON-LD, Navbar, Footer,
 * SEO routes, and llms.txt documentation.
 */

export const CLINIC_CONFIG = {
  brandName: "Homeokriti",
  clinicLegalName: "Homeokriti Holistic Homeopathy Clinic",
  siteUrl: "https://homeokriti.com",
  tagline: "Holistic Homeopathy",
  phoneDisplay: "+91 98765 43210",
  phoneE164: "+919876543210",
  whatsAppHref: "https://wa.me/919876543210",
  email: "care@homeokriti.com",
  address: {
    streetAddress: "Suite 204, Serenity Medical Plaza, Sector 18",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110075",
    addressCountry: "IN",
    fullDisplay:
      "Homeokriti Holistic Center, Suite 204, Serenity Medical Plaza, Sector 18, New Delhi",
  },
  hours: {
    clinicDays: "Monday – Saturday",
    clinicTimes: "10:00 AM – 2:00 PM • 4:30 PM – 7:30 PM",
    sundayTelehealth: "Sunday Telehealth: Pre-booked online video consultations",
  },
  leadPhysician: {
    name: "Dr. Aditi Sharma, MD (Hom.)",
    role: "Lead Constitutional Homeopath & Clinical Director",
    experience: "15+ Years Clinical Practice",
    casesHandled: "12,000+ constitutional case evaluations completed",
  },
  lastUpdatedIso: "2026-12-03",
} as const;
