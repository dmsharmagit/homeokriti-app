/**
 * Homeokriti Dynamic Robots Policy (/robots.txt)
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinicConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/treatments",
          "/treatments/",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: [
          "/api/",
          "/studio",
          "/studio/",
          "/clinic-desk",
          "/clinic-desk/",
          "/design-system",
          "/design-system/",
        ],
      },
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "OAI-SearchBot",
        ],
        allow: ["/", "/treatments", "/treatments/", "/llms.txt", "/llms-full.txt"],
        disallow: [
          "/api/",
          "/studio",
          "/studio/",
          "/clinic-desk",
          "/clinic-desk/",
          "/design-system",
          "/design-system/",
        ],
      },
    ],
    sitemap: `${CLINIC_CONFIG.siteUrl}/sitemap.xml`,
    host: CLINIC_CONFIG.siteUrl,
  };
}
