/**
 * Homeokriti UI — Resilient ClinicalImage Wrapper with Local SVG Fallback
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Wraps next/image with automatic error recovery to `/images/clinical-fallback.svg`
 * so clinical visuals never display broken image frames if an external CDN fails.
 */
"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import {
  CLINICAL_IMAGE_FALLBACK,
  resolveClinicalImageSrc,
} from "@/data/mediaAssets";

export interface ClinicalImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallbackSrc?: string;
}

export function ClinicalImage({
  src,
  alt,
  fallbackSrc = CLINICAL_IMAGE_FALLBACK,
  onError,
  unoptimized,
  ...props
}: ClinicalImageProps) {
  const primarySrc = resolveClinicalImageSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const activeSrc = failedSrc === primarySrc ? fallbackSrc : primarySrc;
  const isSvgOrData =
    activeSrc.endsWith(".svg") || activeSrc.startsWith("data:");

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      unoptimized={unoptimized ?? isSvgOrData}
      onError={(event) => {
        if (activeSrc !== fallbackSrc) {
          setFailedSrc(primarySrc);
        }
        onError?.(event);
      }}
    />
  );
}

export default ClinicalImage;
