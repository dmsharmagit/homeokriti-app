/**
 * Homeokriti Sanity CMS Schema — Homepage Content & Visuals (Singleton)
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Central singleton empowering visual CMS editing for Homepage Hero copy,
 * Hero feature image, About Doctor / Why Homeokriti story, and bottom CTA banner.
 */
import type { SanityDocumentSchema } from "./types";

export const homePageSchema: SanityDocumentSchema = {
  name: "homePage",
  title: "Homepage Content",
  type: "document",
  fields: [
    {
      name: "heroBadge",
      title: "Hero Eyebrow Badge",
      type: "string",
      description:
        "Concise clinical badge displayed above the main Hero headline.",
      initialValue: "Classical & Integrative Homoeopathy",
      validation: (Rule) => Rule.required().min(3).max(80),
    },
    {
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      description: "Primary H1 headline at the top of the Homepage.",
      initialValue: "Restore Root-Cause Balance Naturally & Gently",
      validation: (Rule) => Rule.required().min(10).max(160),
    },
    {
      name: "heroSubheadline",
      title: "Hero Subheadline",
      type: "text",
      rows: 3,
      description:
        "Supporting clinical summary directly beneath the Hero headline.",
      initialValue:
        "Unhurried constitutional case-taking led by Dr. Kritika Sharma (BHMS, PU Chandigarh). From autoimmune and hormonal health to integrative supportive care and dope-free sports recovery—gentle medicine grounded in individualized care.",
      validation: (Rule) => Rule.required().min(20).max(500),
    },
    {
      name: "heroImage",
      title: "Hero Feature Image",
      type: "image",
      description:
        "Editorial consultation visual shown inside the Hero media stage.",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
          initialValue:
            "Dr. Kritika Sharma in a Homeokriti white clinical coat conducting a warm one-on-one constitutional consultation with a patient",
          description: "Accessible alternative text for the Hero image.",
        },
      ],
    },
    {
      name: "aboutTitle",
      title: "About / Why Homeokriti Title",
      type: "string",
      description:
        "Section title for the Why Patients Choose Homeokriti authority block.",
      initialValue: "Why Patients Choose Homeokriti",
      validation: (Rule) => Rule.required().min(4).max(120),
    },
    {
      name: "aboutStory",
      title: "About Clinic & Lead Physician Story",
      type: "text",
      rows: 4,
      description:
        "Biographical and clinical practice story displayed alongside the physician portrait.",
      initialValue:
        "Graduated with a Bachelor of Homoeopathic Medicine & Surgery (BHMS) from Panjab University (PU), Chandigarh, Dr. Kritika Sharma leads clinical practice at Homeokriti in Jawahar Colony, NIT, Faridabad. Her practice centers on classical individualized case-taking for chronic & autoimmune disorders, women's hormonal health, pediatric and adolescent growth, dope-free sports recovery, and respectful integrative supportive care.",
      validation: (Rule) => Rule.required().min(30).max(1200),
    },
    {
      name: "ctaHeadline",
      title: "Bottom Conversion CTA Headline",
      type: "string",
      description:
        "Headline for the high-converting appointment banner above the Footer.",
      initialValue: "Begin Your Gentle Constitutional Healing Journey Today",
      validation: (Rule) => Rule.required().min(8).max(160),
    },
    {
      name: "ctaSubtext",
      title: "Bottom Conversion CTA Subtext",
      type: "text",
      rows: 3,
      description:
        "Supporting copy encouraging in-clinic or video consultation booking.",
      initialValue:
        "Speak directly with Dr. Kritika Sharma (BHMS, PU Chandigarh) for a comprehensive root-cause case assessment and individualized homeopathic remedy plan—either in-clinic at Jawahar Colony, NIT, Faridabad, Haryana or worldwide via HD video.",
      validation: (Rule) => Rule.required().min(20).max(500),
    },
  ],
  preview: {
    select: {
      title: "heroHeadline",
      subtitle: "heroBadge",
      media: "heroImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: typeof title === "string" ? title : "Homepage Content",
        subtitle:
          typeof subtitle === "string"
            ? subtitle
            : "Hero, About & Conversion CTA",
        media,
      };
    },
  },
};

export default homePageSchema;
