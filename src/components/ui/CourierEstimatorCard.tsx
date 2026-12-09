/**
 * ============================================================================
 * Homeokriti UI — Estimated Medicine Courier Card
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Displays the PIN-code-derived medicine parcel courier zone, charge range,
 * estimated transit window from NIT Faridabad (121005), and clear separate
 * billing disclaimer for standard 500g parcels.
 * ============================================================================
 */

"use client";

import { ClockIcon, MapPinIcon, TruckIcon } from "../icons";
import { cn } from "@/lib/cn";
import type { CourierEstimate } from "@/lib/courierEstimator";
import { Badge } from "./Badge";
import styles from "./CourierEstimatorCard.module.scss";

export interface CourierEstimatorCardProps {
  /** Deterministic courier zone & rate estimate; null hides the card. */
  estimate: CourierEstimate | null;
  /** Optional city/district resolved from PIN lookup or entered by user. */
  city?: string | null;
  /** Optional state/UT resolved from PIN lookup or selected by user. */
  state?: string | null;
  /** True while India Post PIN lookup is in flight. */
  isLookingUp?: boolean;
  /** Tighter spacing mode for dense panels or previews. */
  compact?: boolean;
  className?: string;
}

export function CourierEstimatorCard({
  estimate,
  city,
  state,
  isLookingUp = false,
  compact = false,
  className,
}: CourierEstimatorCardProps) {
  if (!estimate) {
    return null;
  }

  const locationLabel = [city?.trim(), state?.trim()]
    .filter((part): part is string => Boolean(part))
    .join(", ");

  return (
    <div
      className={cn(styles.card, compact && styles.compact, className)}
      role="status"
      aria-live="polite"
      data-testid="courier-estimator-card"
    >
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.iconWrap} aria-hidden="true">
            <TruckIcon size={16} />
          </span>
          <div className={styles.titleCopy}>
            <h4 className={styles.title}>Estimated Medicine Courier</h4>
            <p className={styles.originNote}>
              Dispatch from {estimate.originLabel} to PIN{" "}
              {estimate.destinationPincode}
            </p>
          </div>
        </div>

        <div className={styles.badgeRow}>
          <Badge variant="brand" size="sm">
            {estimate.zoneLabel}
          </Badge>
          {locationLabel ? (
            <Badge variant="info" size="sm" icon={<MapPinIcon size={12} />}>
              {locationLabel}
            </Badge>
          ) : isLookingUp ? (
            <Badge variant="accent" size="sm">
              Detecting City &amp; State…
            </Badge>
          ) : null}
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>Estimated Courier Charge:</span>
          <div className={styles.metricValueRow}>
            <strong className={styles.metricValue}>{estimate.chargeRange}</strong>
            <span className={styles.metricWeight}>
              ({estimate.parcelWeightLabel})
            </span>
          </div>
        </div>

        <div className={styles.metricBox}>
          <span className={styles.metricLabel}>Estimated Delivery Time:</span>
          <div className={styles.deliveryValueRow}>
            <ClockIcon size={15} />
            <strong className={styles.deliveryValue}>
              {estimate.deliveryWindow}
            </strong>
          </div>
        </div>
      </div>

      <p className={styles.disclaimer}>{estimate.disclaimer}</p>
    </div>
  );
}
