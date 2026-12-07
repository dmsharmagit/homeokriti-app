/**
 * Homeokriti Sanity CMS Schema — Privacy-First Patient Testimonial
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Captures disease category, patient initials & age group, treatment duration,
 * rating, recovery story, and blurred privacy portrait mapped to `PatientTestimonial`.
 */
import type { SanityDocumentSchema } from "./types";

const DISEASE_CATEGORY_OPTIONS = [
  { title: "Skin & Psoriasis", value: "Skin & Psoriasis" },
  { title: "PCOD & Hormonal", value: "PCOD & Hormonal" },
  { title: "Critical & Metabolic", value: "Critical & Metabolic" },
  { title: "Migraine & Neuro", value: "Migraine & Neuro" },
  { title: "Hair & Growth", value: "Hair & Growth" },
  { title: "Migraine", value: "Migraine" },
  { title: "Hair Fall", value: "Hair Fall" },
  { title: "Allergies", value: "Allergies" },
] as const;

const SHOWCASE_CATEGORY_OPTIONS = [
  { title: "Skin & Psoriasis", value: "Skin & Psoriasis" },
  { title: "PCOD & Hormonal", value: "PCOD & Hormonal" },
  { title: "Critical & Metabolic", value: "Critical & Metabolic" },
  { title: "Migraine & Neuro", value: "Migraine & Neuro" },
  { title: "Hair & Growth", value: "Hair & Growth" },
] as const;

export const testimonialSchema: SanityDocumentSchema = {
  name: "testimonial",
  title: "Patient Recovery Testimonial",
  type: "document",
  fields: [
    {
      name: "diseaseCategory",
      title: "Disease Category",
      type: "string",
      description: "Primary clinical condition category for this recovery story.",
      options: {
        list: DISEASE_CATEGORY_OPTIONS,
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "showcaseCategory",
      title: "Showcase Filter Tab",
      type: "string",
      description: "Filter pill bucket on the homepage testimonials showcase.",
      options: {
        list: SHOWCASE_CATEGORY_OPTIONS,
        layout: "dropdown",
      },
    },
    {
      name: "patientInitials",
      title: "Patient Initials",
      type: "string",
      description: "Abbreviated initials to protect confidentiality (e.g., SK, RM).",
      validation: (Rule) => Rule.required().min(2).max(4),
    },
    {
      name: "ageGroup",
      title: "Patient Age / Age Group",
      type: "string",
      description: "Age or age range displayed alongside initials (e.g., 29, 30–40).",
      validation: (Rule) => Rule.required().max(32),
    },
    {
      name: "patientLabel",
      title: "Display Label Override",
      type: "string",
      description:
        "Optional formatted label (e.g., 'S.K., 29 • PCOD Care'). Auto-composed from initials, age group, and category if omitted.",
    },
    {
      name: "treatmentDuration",
      title: "Treatment Duration",
      type: "string",
      description: "Duration pill text (e.g., 4 Months Constitutional Care).",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "milestonePill",
      title: "Clinical Milestone Pill",
      type: "string",
      description:
        "Optional extended badge (e.g., '4 Months Constitutional Care • Steroid-Free').",
    },
    {
      name: "rating",
      title: "Patient Rating (1–5)",
      type: "number",
      initialValue: 5,
      validation: (Rule) => Rule.required().integer().min(1).max(5),
    },
    {
      name: "story",
      title: "Patient Recovery Story",
      type: "text",
      description: "Verified patient journey narrative shared with consent.",
      validation: (Rule) => Rule.required().min(30).max(900),
    },
    {
      name: "outcomeSummary",
      title: "Verified Clinical Outcome Summary",
      type: "string",
      description:
        "Short clinical milestone achieved (e.g., Natural 29-day cycle regularity restored).",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "privacyPortrait",
      title: "Blurred Privacy Portrait",
      type: "image",
      description:
        "Rendered strictly behind PrivacyAvatar's multi-layer frosted blur to uphold confidentiality.",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
          initialValue: "Blurred confidential portrait of a patient",
        },
        {
          name: "isBlurred",
          title: "Enforce Frosted Privacy Blur",
          type: "boolean",
          initialValue: true,
        },
      ],
    },
    {
      name: "featuredSpotlight",
      title: "Featured Spotlight Story",
      type: "boolean",
      initialValue: false,
    },
  ],
  preview: {
    select: {
      initials: "patientInitials",
      ageGroup: "ageGroup",
      category: "diseaseCategory",
      duration: "treatmentDuration",
      media: "privacyPortrait",
    },
    prepare({ initials, ageGroup, category, duration, media }) {
      const i = typeof initials === "string" ? initials : "HK";
      const a = typeof ageGroup === "string" ? `, ${ageGroup}` : "";
      const c = typeof category === "string" ? ` • ${category}` : "";
      const d = typeof duration === "string" ? duration : "Constitutional Care";
      return {
        title: `${i}${a}${c}`,
        subtitle: d,
        media,
      };
    },
  },
};

export default testimonialSchema;
