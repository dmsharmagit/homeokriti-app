/**
 * Homeokriti Sanity CMS Schema — A–Z Clinical Disease & Treatment Guide
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Matches all fields of `DiseaseCondition` in `src/data/diseaseTypes.ts`.
 */
import type { SanityDocumentSchema } from "./types";

const ALPHABET_OPTIONS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
] as const;

const PILLAR_OPTIONS = [
  { title: "Critical & Supportive Care", value: "Critical & Supportive Care" },
  { title: "Growth, Weight & Sports", value: "Growth, Weight & Sports" },
  { title: "Chronic Care", value: "Chronic Care" },
  { title: "Skin & Hair", value: "Skin & Hair" },
  { title: "Women & Child", value: "Women & Child" },
] as const;

const CARE_TYPE_OPTIONS = [
  { title: "Constitutional Treatment", value: "Constitutional Treatment" },
  { title: "Integrative Supportive Care", value: "Integrative Supportive Care" },
  {
    title: "Metabolic & Performance Program",
    value: "Metabolic & Performance Program",
  },
] as const;

const CATEGORY_OPTIONS = [
  { title: "Critical & Supportive Care", value: "Critical & Supportive Care" },
  { title: "Growth, Weight & Athletes", value: "Growth, Weight & Athletes" },
  { title: "Dermatology & Hair", value: "Dermatology & Hair" },
  { title: "Respiratory & ENT", value: "Respiratory & ENT" },
  { title: "Women's Health & Endocrine", value: "Women's Health & Endocrine" },
  { title: "Digestive & Metabolic", value: "Digestive & Metabolic" },
  { title: "Joints, Spine & Pain", value: "Joints, Spine & Pain" },
  { title: "Neurology, Mind & Sleep", value: "Neurology, Mind & Sleep" },
  {
    title: "Immunity, Pediatric & Urology",
    value: "Immunity, Pediatric & Urology",
  },
] as const;

const TESTIMONIAL_CATEGORY_OPTIONS = [
  { title: "Skin & Psoriasis", value: "Skin & Psoriasis" },
  { title: "PCOD & Hormonal", value: "PCOD & Hormonal" },
  { title: "Critical & Metabolic", value: "Critical & Metabolic" },
  { title: "Migraine & Neuro", value: "Migraine & Neuro" },
  { title: "Hair & Growth", value: "Hair & Growth" },
  { title: "Migraine", value: "Migraine" },
  { title: "Hair Fall", value: "Hair Fall" },
  { title: "Allergies", value: "Allergies" },
] as const;

export const diseaseSchema: SanityDocumentSchema = {
  name: "disease",
  title: "A–Z Disease & Treatment Guide",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Condition Name",
      type: "string",
      description: "Display title of the condition (e.g., Psoriasis, PCOD / PCOS).",
      validation: (Rule) => Rule.required().min(2).max(140),
    },
    {
      name: "slug",
      title: "URL Slug",
      type: "slug",
      description: "Unique path segment under /treatments/[slug].",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "letter",
      title: "A–Z Index Letter",
      type: "string",
      description: "Alphabetical directory index letter (A–Z).",
      options: {
        list: [...ALPHABET_OPTIONS],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required().length(1),
    },
    {
      name: "pillar",
      title: "Clinical Care Pillar",
      type: "string",
      options: {
        list: PILLAR_OPTIONS,
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "careType",
      title: "Care Pathway Type",
      type: "string",
      options: {
        list: CARE_TYPE_OPTIONS,
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "category",
      title: "Clinical Specialty Category",
      type: "string",
      options: {
        list: CATEGORY_OPTIONS,
        layout: "dropdown",
      },
    },
    {
      name: "shortSummary",
      title: "Short Clinical Summary",
      type: "text",
      description: "Concise 1–2 sentence overview displayed on cards and hero headers.",
      validation: (Rule) => Rule.required().min(20).max(400),
    },
    {
      name: "commonSymptoms",
      title: "Common Symptoms & Triggers",
      type: "array",
      of: [{ type: "string" }],
      description: "Key symptom patterns evaluated during constitutional case-taking.",
      validation: (Rule) => Rule.required().min(2),
    },
    {
      name: "homeopathicPerspective",
      title: "Classical Homeopathic Perspective",
      type: "text",
      description:
        "How miasmatic and individualized constitutional prescribing addresses root causes.",
      validation: (Rule) => Rule.required().min(40),
    },
    {
      name: "integrativeSupportNote",
      title: "Integrative Co-Management Note",
      type: "text",
      description:
        "Responsible guidance on coordinating alongside ongoing specialist or conventional therapy.",
      validation: (Rule) => Rule.required().min(20),
    },
    {
      name: "lifestyleAndNutrition",
      title: "Lifestyle & Nutrition Guidelines",
      type: "array",
      of: [{ type: "string" }],
      description: "Actionable daily diet, hydration, and routine recommendations.",
      validation: (Rule) => Rule.required().min(2),
    },
    {
      name: "estimatedTimeline",
      title: "Estimated Clinical Timeline",
      type: "string",
      description:
        "Realistic healing window (e.g., 4–8 weeks initial calming; 3–6 months consolidation).",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "faqs",
      title: "Condition FAQs",
      type: "array",
      of: [
        {
          type: "object",
          name: "faqItem",
          title: "FAQ Item",
          fields: [
            {
              name: "question",
              title: "Question",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "answer",
              title: "Clinical Answer",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    },
    {
      name: "mainImage",
      title: "Clinical Cover Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
          description: "Accessible description of the clinical image.",
        },
      ],
    },
    {
      name: "testimonialCategory",
      title: "Matched Testimonial Category",
      type: "string",
      options: {
        list: TESTIMONIAL_CATEGORY_OPTIONS,
        layout: "dropdown",
      },
    },
    {
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: "name",
      letter: "letter",
      pillar: "pillar",
      media: "mainImage",
    },
    prepare({ title, letter, pillar, media }) {
      const letterTag = typeof letter === "string" ? `[${letter}] ` : "";
      const subtitleText =
        typeof pillar === "string" ? pillar : "Clinical Condition Guide";
      return {
        title: `${letterTag}${typeof title === "string" ? title : "Untitled Condition"}`,
        subtitle: subtitleText,
        media,
      };
    },
  },
};

export default diseaseSchema;
