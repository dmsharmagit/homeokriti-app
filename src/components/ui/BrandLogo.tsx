/**
 * Homeokriti UI — Swappable BrandLogo Component
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Renders the Homeokriti vector brand mark (healing leaf + mortar & globule
 * motif) paired with the "Homeokriti" wordmark by default. Pass `logoSrc`
 * (e.g., "/images/homeokriti-logo.png" or "/images/homeokriti-logo.jpg") or
 * drop the file into `public/images/` to swap seamlessly across Navbar,
 * Footer, and MedicalClinic JSON-LD schema with zero cumulative layout shift
 * and automatic SVG fallback if an image fails to load.
 */
"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import styles from "./BrandLogo.module.scss";

export type BrandLogoSize = "sm" | "md" | "lg";
export type BrandLogoVariant = "default" | "inverse";

export interface BrandLogoProps {
  /** Optional path or URL to a raster/SVG brand logo (e.g. "/images/logo.png"). */
  logoSrc?: string;
  /** Optional clinic brand name displayed in the wordmark and default alt text. */
  clinicName?: string;
  /** Accessible alternative text for the brand logo. */
  alt?: string;
  /** Size preset aligned strictly to the 4px spacing grid. */
  size?: BrandLogoSize;
  /** Visual contrast variant for light/dark or inverted surfaces. */
  variant?: BrandLogoVariant;
  /** Whether to display the "Homeokriti" wordmark next to the mark. */
  showWordmark?: boolean;
  /** Optional subtle subtitle displayed beneath the wordmark. */
  tagline?: string;
  /** Optional CSS class name. */
  className?: string;
}

const SIZE_PIXELS: Record<BrandLogoSize, number> = {
  sm: 32,
  md: 40,
  lg: 48,
};

function BrandMarkSvg() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.markSvg}
      aria-hidden="true"
      focusable="false"
    >
      {/* Healing leaf silhouette */}
      <path
        d="M20.2 7C25.9 7 29.8 10.6 29.8 15.8C29.8 19.6 27.1 22.8 22.9 23.6C20.2 24.1 17.6 23.4 15.8 21.8C15.1 17.5 16.4 10.9 20.2 7Z"
        className={styles.markLeaf}
      />
      <path
        d="M17.2 21.5C19.6 18.6 22.4 15.8 25.6 13.2"
        strokeWidth="1.5"
        strokeLinecap="round"
        className={styles.markLeafVein}
      />
      {/* Homeopathic globules */}
      <circle cx="14.5" cy="15.5" r="2" className={styles.markGlobule} />
      <circle cx="11.5" cy="19.5" r="1.4" className={styles.markGlobule} />
      {/* Mortar bowl motif */}
      <path
        d="M10.5 24.5H29.5C29.1 29.4 25.1 32.8 20 32.8C14.9 32.8 10.9 29.4 10.5 24.5Z"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.markMortar}
      />
      <path
        d="M16 32.8H24"
        strokeWidth="1.85"
        strokeLinecap="round"
        className={styles.markMortar}
      />
    </svg>
  );
}

export function BrandLogo({
  logoSrc,
  clinicName = "Homeokriti",
  alt,
  size = "md",
  variant = "default",
  showWordmark = true,
  tagline,
  className,
}: BrandLogoProps) {
  const resolvedClinicName = clinicName.trim() || "Homeokriti";
  const resolvedAlt = alt?.trim() || resolvedClinicName;
  const isDefaultBrandWordmark =
    resolvedClinicName.toLowerCase() === "homeokriti";
  const dimension = SIZE_PIXELS[size];
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const normalizedLogoSrc = logoSrc?.trim() || undefined;
  const shouldRenderRaster = Boolean(
    normalizedLogoSrc && failedSrc !== normalizedLogoSrc,
  );

  return (
    <span
      className={cn(
        styles.root,
        styles[size],
        variant === "inverse" && styles.inverse,
        className,
      )}
    >
      <span className={styles.markFrame}>
        {shouldRenderRaster && normalizedLogoSrc ? (
          <Image
            src={normalizedLogoSrc}
            alt={resolvedAlt}
            width={dimension}
            height={dimension}
            sizes={`${dimension}px`}
            priority
            className={styles.logoImage}
            unoptimized={
              normalizedLogoSrc.startsWith("data:") ||
              normalizedLogoSrc.endsWith(".svg")
            }
            onError={() => setFailedSrc(normalizedLogoSrc)}
          />
        ) : (
          <BrandMarkSvg />
        )}
      </span>

      {showWordmark ? (
        <span className={styles.textGroup}>
          <span className={styles.wordmark}>
            {isDefaultBrandWordmark ? (
              <>
                Homeo<span className={styles.wordmarkAccent}>kriti</span>
              </>
            ) : (
              resolvedClinicName
            )}
          </span>
          {tagline ? <span className={styles.tagline}>{tagline}</span> : null}
        </span>
      ) : null}
    </span>
  );
}

export default BrandLogo;
