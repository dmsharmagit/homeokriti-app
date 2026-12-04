/**
 * Homeokriti UI — Clinical Badge Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Badge.module.scss";

export type BadgeVariant =
  | "brand"
  | "accent"
  | "gold"
  | "success"
  | "warning"
  | "error"
  | "info";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Optional leading SVG icon. */
  icon?: ReactNode;
  /** Displays a subtle status indicator dot before the label. */
  dot?: boolean;
  children: ReactNode;
}

export function Badge({
  variant = "brand",
  size = "md",
  icon,
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(styles.badge, styles[variant], styles[size], className)}
      {...props}
    >
      {dot ? <span className={styles.dot} aria-hidden="true" /> : null}
      {icon ? (
        <span className={styles.iconSlot} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export default Badge;
