/**
 * Homeokriti Design System Showcase Route (/design-system)
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { Metadata } from "next";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { resolveBrandLogoSrc } from "@/lib/brandLogo";
import {
  getAllDiseases,
  getAllTestimonials,
  getContentSourceStatus,
} from "@/lib/contentService";
import { DesignSystemShowcase } from "./DesignSystemShowcase";

export const metadata: Metadata = {
  title: "Design System & Living Component Library",
  description: `Internal living component library of Homeokriti Botanical Teal tokens, shared layout primitives, BotanicalBackdrop variants, ProofNearCta social proof molecule, DoctorAuthorityBar 3-step strip, StickyConditionCta, DiseaseJourneyView interactive roadmap, DiseaseTestimonialsSection spotlight, and clinical sections.`,
  alternates: {
    canonical: `${CLINIC_CONFIG.siteUrl}/design-system`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DesignSystemPage() {
  const [diseases, stories, contentStatus] = await Promise.all([
    getAllDiseases(),
    getAllTestimonials(),
    getContentSourceStatus(),
  ]);
  const resolvedLogoSrc = resolveBrandLogoSrc();

  return (
    <DesignSystemShowcase
      diseases={diseases}
      stories={stories}
      sanityConfigured={contentStatus.sanityConfigured}
      diseasesSource={contentStatus.diseasesSource}
      testimonialsSource={contentStatus.testimonialsSource}
      resolvedLogoSrc={resolvedLogoSrc}
    />
  );
}
