/**
 * Homeokriti Dynamic XML Sitemap (/sitemap.xml)
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { getAllDiseases } from "@/lib/contentService";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const diseases = await getAllDiseases();

  // Public SEO routes only (/studio, /clinic-desk, /design-system and /api/* are intentionally excluded)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: CLINIC_CONFIG.siteUrl,
      lastModified: CLINIC_CONFIG.lastUpdatedIso,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${CLINIC_CONFIG.siteUrl}/treatments`,
      lastModified: CLINIC_CONFIG.lastUpdatedIso,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const diseaseRoutes: MetadataRoute.Sitemap = diseases.map((disease) => ({
    url: `${CLINIC_CONFIG.siteUrl}/treatments/${disease.slug}`,
    lastModified: CLINIC_CONFIG.lastUpdatedIso,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...diseaseRoutes];
}
