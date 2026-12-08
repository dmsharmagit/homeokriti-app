/**
 * Homeokriti Server Utility — Instant Brand Logo Auto-Detection & Schema URL
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Server-only helper imported by RootLayout and DesignSystemPage.
 * Automatically detects `/images/homeokriti-logo.png` (or `.jpg`, `.jpeg`, `.webp`)
 * once dropped into `public/images/` (or overridden via `NEXT_PUBLIC_CLINIC_LOGO_SRC`),
 * falling back cleanly to `undefined` so `BrandLogo` renders our custom inline
 * SVG vector mark without 404 requests until the final logo asset is added.
 */
import fs from "node:fs";
import path from "node:path";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { MEDIA_ASSETS } from "@/data/mediaAssets";

export function resolveBrandLogoSrc(): string | undefined {
  const envOverride = process.env.NEXT_PUBLIC_CLINIC_LOGO_SRC?.trim();
  if (envOverride) {
    return envOverride;
  }

  for (const candidate of CLINIC_CONFIG.brandLogoCandidates) {
    const relativePath = candidate.replace(/^\/+/, "");
    const diskPath = path.join(process.cwd(), "public", relativePath);
    if (fs.existsSync(diskPath)) {
      return candidate;
    }
  }

  return undefined;
}

/** Normalizes a local `/images/...` path or external URL to an absolute HTTPS URL for JSON-LD metadata. */
export function resolveAbsoluteSiteUrl(assetSrc: string): string {
  const trimmed = assetSrc.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${CLINIC_CONFIG.siteUrl}${normalizedPath}`;
}

export function resolveSchemaLogoUrl(logoSrc?: string): string {
  const target = logoSrc?.trim();
  if (target) {
    return resolveAbsoluteSiteUrl(target);
  }

  const fallbackSvgPath = path.join(
    process.cwd(),
    "public",
    "images",
    "clinical-fallback.svg",
  );
  if (fs.existsSync(fallbackSvgPath)) {
    return `${CLINIC_CONFIG.siteUrl}/images/clinical-fallback.svg`;
  }

  return MEDIA_ASSETS.clinicInterior.src;
}
