/**
 * Homeokriti UI — 5-Star Clinical Review Rating Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import { ShieldCheckIcon, StarIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./RatingStars.module.scss";

export type RatingStarsSize = "sm" | "md";

export interface RatingStarsProps {
  /** Rating value between 0 and max (defaults to 5). */
  rating: number;
  /** Maximum star count (defaults to 5). */
  max?: number;
  /** Icon dimension preset. */
  size?: RatingStarsSize;
  /** Displays numeric score alongside stars. */
  showValue?: boolean;
  /** Displays a verified patient review badge. */
  verified?: boolean;
  /** Custom label for the verified badge. */
  verifiedLabel?: string;
  /** Optional additional class name. */
  className?: string;
}

export function RatingStars({
  rating,
  max = 5,
  size = "sm",
  showValue = false,
  verified = false,
  verifiedLabel = "Verified Review",
  className,
}: RatingStarsProps) {
  const clamped = Math.max(0, Math.min(max, rating));
  const roundedFilled = Math.round(clamped);
  const starSize = size === "sm" ? 16 : 20;

  return (
    <div
      className={cn(styles.root, className)}
      aria-label={`Rated ${clamped} out of ${max} stars`}
    >
      <span className={styles.stars} aria-hidden="true">
        {Array.from({ length: max }, (_, index) => {
          const isFilled = index < roundedFilled;
          return (
            <StarIcon
              key={index}
              size={starSize}
              filled={isFilled}
              className={isFilled ? styles.starFilled : styles.starEmpty}
            />
          );
        })}
      </span>

      {showValue ? (
        <span className={styles.valueText}>{clamped.toFixed(1)}</span>
      ) : null}

      {verified ? (
        <span className={styles.verifiedPill}>
          <ShieldCheckIcon size={12} />
          <span>{verifiedLabel}</span>
        </span>
      ) : null}
    </div>
  );
}

export default RatingStars;
