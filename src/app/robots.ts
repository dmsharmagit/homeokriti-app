/**
 * Homeokriti Dynamic Robots Policy (/robots.txt)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinicConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/treatments", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "OAI-SearchBot",
        ],
        allow: ["/", "/treatments", "/llms.txt", "/llms-full.txt"],
      },
    ],
    sitemap: `${CLINIC_CONFIG.siteUrl}/sitemap.xml`,
    host: CLINIC_CONFIG.siteUrl,
  };
}
