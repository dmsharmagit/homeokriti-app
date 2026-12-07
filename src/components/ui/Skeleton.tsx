/**
 * Homeokriti UI — Loading Shimmer Skeleton Component
 * Author: Mohit Sharma
 * Date: 2026-12-04
 */
"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import styles from "./Skeleton.module.scss";

export type SkeletonVariant = "text" | "circular" | "rectangular" | "card";

export interface SkeletonProps {
  /** Geometric placeholder preset. */
  variant?: SkeletonVariant;
  /** Number of stacked lines when variant is "text". */
  lines?: number;
  /** Optional explicit width token (CSS value, e.g. "var(--space-24)"). */
  width?: string;
  /** Optional explicit height token (CSS value, e.g. "var(--space-10)"). */
  height?: string;
  className?: string;
}

export function Skeleton({
  variant = "text",
  lines = 3,
  width,
  height,
  className,
}: SkeletonProps) {
  const hostRef = useRef<HTMLDivElement & HTMLSpanElement>(null);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    if (width) {
      node.style.setProperty("--skeleton-width", width);
    } else {
      node.style.removeProperty("--skeleton-width");
    }
    if (height) {
      node.style.setProperty("--skeleton-height", height);
    } else {
      node.style.removeProperty("--skeleton-height");
    }
  }, [width, height]);

  if (variant === "card") {
    return (
      <div
        ref={hostRef}
        aria-busy="true"
        aria-label="Loading content"
        className={cn(styles.card, className)}
      >
        <span className={cn(styles.shimmer, styles.cardMedia)} />
        <div className={styles.cardRow}>
          <span className={cn(styles.shimmer, styles.circular)} />
          <div className={styles.textStack}>
            <span className={cn(styles.shimmer, styles.textLine)} />
            <span className={cn(styles.shimmer, styles.textLine)} />
          </div>
        </div>
        <div className={styles.textStack}>
          <span className={cn(styles.shimmer, styles.textLine)} />
          <span className={cn(styles.shimmer, styles.textLine)} />
        </div>
      </div>
    );
  }

  if (variant === "text") {
    return (
      <div
        ref={hostRef}
        aria-busy="true"
        aria-label="Loading text"
        className={cn(styles.textStack, className)}
      >
        {Array.from({ length: Math.max(1, lines) }, (_, idx) => (
          <span
            key={idx}
            className={cn(styles.shimmer, styles.textLine)}
          />
        ))}
      </div>
    );
  }

  return (
    <span
      ref={hostRef}
      aria-busy="true"
      aria-label="Loading placeholder"
      className={cn(
        styles.shimmer,
        variant === "circular" ? styles.circular : styles.rectangular,
        className,
      )}
    />
  );
}

export default Skeleton;
