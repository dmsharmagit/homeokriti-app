/**
 * Homeokriti UI — Privacy-Protected Patient Avatar Component
 * Author: Mohit Sharma
 * Date: 2026-12-04
 */
"use client";

import Image from "next/image";
import { useState } from "react";
import { LockIcon, ShieldCheckIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./PrivacyAvatar.module.scss";

export type PrivacyAvatarSize = "sm" | "md" | "lg" | "xl";

export interface PrivacyAvatarProps {
  /** Patient portrait image URL (falls back seamlessly to initials on error/omission). */
  src?: string;
  /** Accessible image alt text. */
  alt: string;
  /** Patient initials displayed if no photo URL is provided or if image fails to load. */
  initials?: string;
  /** Applies multi-layer frosted blur + glass overlay to protect identity. */
  blurred?: boolean;
  /** Avatar dimensions aligned to the 4px spacing grid. */
  size?: PrivacyAvatarSize;
  /** Renders corner privacy shield badge when blurred. */
  showPrivacyBadge?: boolean;
  /** Optional additional class name. */
  className?: string;
}

const SIZE_SIZES_ATTR: Record<PrivacyAvatarSize, string> = {
  sm: "32px",
  md: "48px",
  lg: "64px",
  xl: "80px",
};

export function PrivacyAvatar({
  src,
  alt,
  initials = "HK",
  blurred = true,
  size = "md",
  showPrivacyBadge = true,
  className,
}: PrivacyAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src && failedSrc !== src);

  return (
    <span className={cn(styles.wrapper, styles[size], className)}>
      <span className={styles.frame}>
        {showImage && src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={SIZE_SIZES_ATTR[size]}
            className={cn(styles.image, blurred && styles.blurredImage)}
            onError={() => setFailedSrc(src)}
          />
        ) : (
          <span className={styles.initials}>{initials}</span>
        )}

        {blurred ? (
          <span className={styles.frostedOverlay} aria-hidden="true">
            <span className={styles.lockGlyph}>
              <LockIcon size={size === "sm" ? 12 : 14} />
            </span>
          </span>
        ) : null}
      </span>

      {blurred && showPrivacyBadge ? (
        <span
          className={styles.shieldPin}
          title="Patient identity protected"
          aria-label="Patient identity protected"
        >
          <ShieldCheckIcon size={12} />
        </span>
      ) : null}
    </span>
  );
}

export default PrivacyAvatar;
