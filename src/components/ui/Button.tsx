/**
 * Homeokriti UI — Button Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional icon rendered before the button label. */
  leadingIcon?: ReactNode;
  /** Optional icon rendered after the button label. */
  trailingIcon?: ReactNode;
  /** Displays an inline spinner and disables interaction while pending. */
  isLoading?: boolean;
  /** Stretch to full container width. */
  fullWidth?: boolean;
  children?: ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  isLoading = false,
  fullWidth = false,
  disabled = false,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        isLoading && styles.loading,
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <span className={styles.spinner} aria-hidden="true" />
      ) : leadingIcon ? (
        <span className={styles.iconSlot} aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}

      {children ? <span className={styles.label}>{children}</span> : null}

      {!isLoading && trailingIcon ? (
        <span className={styles.iconSlot} aria-hidden="true">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
}

export default Button;
