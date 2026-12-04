/**
 * Homeokriti Dynamic XML Sitemap (/sitemap.xml)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";

export default function sitemap(): MetadataRoute.Sitemap {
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
    {
      url: `${CLINIC_CONFIG.siteUrl}/design-system`,
      lastModified: CLINIC_CONFIG.lastUpdatedIso,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const diseaseRoutes: MetadataRoute.Sitemap = DISEASES.map((disease) => ({
    url: `${CLINIC_CONFIG.siteUrl}/treatments/${disease.slug}`,
    lastModified: CLINIC_CONFIG.lastUpdatedIso,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...diseaseRoutes];
}
