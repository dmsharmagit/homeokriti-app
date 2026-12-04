/**
 * Homeokriti UI — Accessible Hover & Focus Tooltip Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Tooltip.module.scss";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  /** Tooltip text or inline markup displayed on hover/focus. */
  content: ReactNode;
  /** Preferred placement relative to the trigger element. */
  placement?: TooltipPlacement;
  /** Interactive or informational trigger element. */
  children: ReactNode;
  className?: string;
}

export function Tooltip({
  content,
  placement = "top",
  children,
  className,
}: TooltipProps) {
  const tooltipId = useId();

  return (
    <span className={cn(styles.root, className)} aria-describedby={tooltipId}>
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        className={cn(styles.bubble, styles[placement])}
      >
        {content}
      </span>
    </span>
  );
}

export default Tooltip;
