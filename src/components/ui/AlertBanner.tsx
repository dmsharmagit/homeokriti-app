/**
 * Homeokriti UI — Clinical AlertBanner Callout Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { ReactNode } from "react";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  CloseIcon,
  InfoIcon,
  LeafIcon,
} from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./AlertBanner.module.scss";

export type AlertBannerVariant =
  | "info"
  | "success"
  | "warning"
  | "brand"
  | "error";

export interface AlertBannerProps {
  /** Semantic callout tone. */
  variant?: AlertBannerVariant;
  /** Optional bold callout heading. */
  title?: string;
  /** Optional custom icon overriding the default variant icon. */
  icon?: ReactNode;
  /** Optional inline action button or link. */
  action?: ReactNode;
  /** Renders a dismiss button when true. */
  dismissible?: boolean;
  /** Callback fired when dismiss button is clicked. */
  onDismiss?: () => void;
  children: ReactNode;
  className?: string;
}

function getDefaultIcon(variant: AlertBannerVariant): ReactNode {
  switch (variant) {
    case "success":
      return <CheckCircleIcon size={20} />;
    case "warning":
    case "error":
      return <AlertCircleIcon size={20} />;
    case "brand":
      return <LeafIcon size={20} />;
    case "info":
    default:
      return <InfoIcon size={20} />;
  }
}

export function AlertBanner({
  variant = "info",
  title,
  icon,
  action,
  dismissible = false,
  onDismiss,
  children,
  className,
}: AlertBannerProps) {
  const role = variant === "error" || variant === "warning" ? "alert" : "note";

  return (
    <aside role={role} className={cn(styles.banner, styles[variant], className)}>
      <div className={styles.lead}>
        <span className={styles.iconSlot} aria-hidden="true">
          {icon ?? getDefaultIcon(variant)}
        </span>
        <div className={styles.body}>
          {title ? <p className={styles.title}>{title}</p> : null}
          <div className={styles.message}>{children}</div>
        </div>
      </div>

      {action || dismissible ? (
        <div className={styles.actions}>
          {action}
          {dismissible ? (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss callout"
              className={styles.dismissButton}
            >
              <CloseIcon size={16} />
            </button>
          ) : null}
        </div>
      ) : null}
    </aside>
  );
}

export default AlertBanner;
