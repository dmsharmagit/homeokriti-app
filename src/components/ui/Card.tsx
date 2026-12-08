/**
 * Homeokriti UI — Elevated Surface Card Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Card.module.scss";
import { ClinicalImage } from "./ClinicalImage";

export type CardAspectRatio = "4/3" | "16/9" | "3/2" | "1/1";
export type CardElevation = "none" | "sm" | "md" | "lg";
export type CardPadding = "sm" | "md" | "lg";

export interface CardImageConfig {
  src: string;
  alt: string;
  aspectRatio?: CardAspectRatio;
  objectPosition?: "center" | "top";
  sizes?: string;
  overlayBadge?: ReactNode;
}

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Optional responsive image header rendered via next/image. */
  image?: CardImageConfig;
  /** Optional badge rendered in the card header beside the title. */
  badge?: ReactNode;
  /** Short category or label displayed above the card title. */
  eyebrow?: string;
  /** Primary card heading. */
  title?: string;
  /** Supporting subtitle beneath the title. */
  subtitle?: string;
  /** Optional footer slot pinned to the bottom of the card. */
  footer?: ReactNode;
  /** Enables elevated hover lift transition. */
  hoverable?: boolean;
  /** Shadow elevation level. */
  elevation?: CardElevation;
  /** Inner body padding scale (4px grid). */
  padding?: CardPadding;
  children?: ReactNode;
}

const RATIO_CLASS: Record<CardAspectRatio, string> = {
  "4/3": styles.ratio43,
  "16/9": styles.ratio169,
  "3/2": styles.ratio32,
  "1/1": styles.ratio11,
};

const ELEVATION_CLASS: Record<CardElevation, string> = {
  none: styles.elevationNone,
  sm: styles.elevationSm,
  md: styles.elevationMd,
  lg: styles.elevationLg,
};

const PADDING_CLASS: Record<CardPadding, string> = {
  sm: styles.padSm,
  md: styles.padMd,
  lg: styles.padLg,
};

export function Card({
  image,
  badge,
  eyebrow,
  title,
  subtitle,
  footer,
  hoverable = false,
  elevation = "sm",
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  const aspect = image?.aspectRatio ?? "4/3";
  const hasHeader = Boolean(eyebrow || title || subtitle || badge);

  return (
    <article
      className={cn(
        styles.card,
        ELEVATION_CLASS[elevation],
        hoverable && styles.hoverable,
        className,
      )}
      {...props}
    >
      {image ? (
        <div className={cn(styles.mediaHeader, RATIO_CLASS[aspect])}>
          <ClinicalImage
            src={image.src}
            alt={image.alt}
            fill
            sizes={
              image.sizes ??
              "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            }
            className={cn(
              styles.mediaImage,
              image.objectPosition === "top" && styles.mediaImageTop,
            )}
          />
          {image.overlayBadge ? (
            <div className={styles.mediaBadge}>{image.overlayBadge}</div>
          ) : null}
        </div>
      ) : null}

      <div className={cn(styles.body, PADDING_CLASS[padding])}>
        {hasHeader ? (
          <header className={styles.headerRow}>
            <div className={styles.headerText}>
              {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
              {title ? <h3 className={styles.title}>{title}</h3> : null}
              {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
            </div>
            {badge ? <div>{badge}</div> : null}
          </header>
        ) : null}

        {children ? <div className={styles.content}>{children}</div> : null}

        {footer ? <footer className={styles.footer}>{footer}</footer> : null}
      </div>
    </article>
  );
}

export default Card;
