/**
 * Homeokriti Sanity CMS Schema — Global Clinic Site Settings (Singleton)
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Central singleton controlling clinic identity, swappable brand logo,
 * lead physician profile, clinic address, WhatsApp dispatch number,
 * official UPI VPA, and online video consultation fee.
 */
import type { SanityDocumentSchema } from "./types";

export const siteSettingsSchema: SanityDocumentSchema = {
  name: "siteSettings",
  title: "Clinic Site Settings",
  type: "document",
  fields: [
    {
      name: "clinicName",
      title: "Clinic Name",
      type: "string",
      description:
        "Primary clinic brand name displayed across the Navbar, Footer, and browser metadata.",
      initialValue: "Homeokriti",
      validation: (Rule) => Rule.required().min(2).max(120),
    },
    {
      name: "logo",
      title: "Clinic Brand Logo",
      type: "image",
      description:
        "Optional custom logo image (PNG, SVG, or WebP). Leave blank to render the built-in Homeokriti botanical SVG emblem.",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
          initialValue: "Homeokriti",
          description: "Accessible description read by screen readers.",
        },
      ],
    },
    {
      name: "doctorName",
      title: "Lead Physician Name",
      type: "string",
      initialValue: "Dr. Kritika Sharma",
      validation: (Rule) => Rule.required().min(2).max(120),
    },
    {
      name: "doctorQualification",
      title: "Doctor Qualification",
      type: "string",
      initialValue: "BHMS — Panjab University, Chandigarh",
      validation: (Rule) => Rule.required().min(2).max(160),
    },
    {
      name: "doctorPortrait",
      title: "Doctor Portrait",
      type: "image",
      description:
        "Featured practitioner portrait rendered in the About Doctor section and Physician Schema.org metadata.",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
          initialValue:
            "Dr. Kritika Sharma, BHMS — Panjab University, Chandigarh",
          description: "Accessible description of the physician portrait.",
        },
      ],
    },
    {
      name: "clinicAddress",
      title: "Clinic Address",
      type: "text",
      rows: 2,
      description:
        "Clinic physical address displayed across Hero, Footer, Booking Drawer, and Google Calendar invites.",
      initialValue: "Jawahar Colony, NIT, Faridabad, Haryana, India",
      validation: (Rule) => Rule.required().min(5).max(300),
    },
    {
      name: "whatsappNumber",
      title: "Clinic WhatsApp Number",
      type: "string",
      description:
        "International digits without '+' prefix (e.g., 919876543210 for India).",
      initialValue: "919876543210",
      validation: (Rule) => Rule.required().min(10).max(16),
    },
    {
      name: "upiId",
      title: "Official Clinic UPI ID",
      type: "string",
      description:
        "Payee VPA used to generate zero-fee dynamic NPCI UPI QR codes for online consultations.",
      initialValue: "homeokriti@upi",
      validation: (Rule) => Rule.required().min(3).max(100),
    },
    {
      name: "onlineConsultationFee",
      title: "Online Consultation Fee (INR)",
      type: "number",
      description:
        "Teleconsultation fee in Indian Rupees (INR) displayed on the booking drawer and UPI QR payment card.",
      initialValue: 100,
      validation: (Rule) => Rule.required().integer().min(0),
    },
  ],
  preview: {
    select: {
      title: "clinicName",
      subtitle: "doctorName",
      media: "logo",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: typeof title === "string" ? title : "Clinic Site Settings",
        subtitle:
          typeof subtitle === "string"
            ? `${subtitle} • Global Settings`
            : "Global Clinic Settings",
        media,
      };
    },
  },
};

export default siteSettingsSchema;
