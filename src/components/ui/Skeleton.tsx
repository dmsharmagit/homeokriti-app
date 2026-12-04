/**
 * Homeokriti UI — Loading Shimmer Skeleton Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import { cn } from "@/lib/cn";
import styles from "./Skeleton.module.scss";

export type SkeletonVariant = "text" | "circular" | "rectangular" | "card";

export interface SkeletonProps {
  /** Geometric placeholder preset. */
  variant?: SkeletonVariant;
  /** Number of stacked lines when variant is "text". */
  lines?: number;
  /** Optional explicit width (CSS value, e.g. "12rem"). */
  width?: string;
  /** Optional explicit height (CSS value, e.g. "var(--space-10)"). */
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
  const inlineSize = width || height ? { width, height } : undefined;

  if (variant === "card") {
    return (
      <div
        aria-busy="true"
        aria-label="Loading content"
        className={cn(styles.card, className)}
        style={inlineSize}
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
        aria-busy="true"
        aria-label="Loading text"
        className={cn(styles.textStack, className)}
        style={width ? { width } : undefined}
      >
        {Array.from({ length: Math.max(1, lines) }, (_, idx) => (
          <span
            key={idx}
            className={cn(styles.shimmer, styles.textLine)}
            style={height ? { height } : undefined}
          />
        ))}
      </div>
    );
  }

  return (
    <span
      aria-busy="true"
      aria-label="Loading placeholder"
      style={inlineSize}
      className={cn(
        styles.shimmer,
        variant === "circular" ? styles.circular : styles.rectangular,
        className,
      )}
    />
  );
}

export default Skeleton;
