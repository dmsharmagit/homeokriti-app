/**
 * Homeokriti UI — Accessible Link Styled as Button
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Shares Button.module.scss styles directly so anchor/route CTAs avoid
 * invalid nested interactive elements (<button> inside <a>).
 */
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ButtonSize, ButtonVariant } from "./Button";
import styles from "./Button.module.scss";

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  external = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  );

  const inner = (
    <>
      {leadingIcon ? (
        <span className={styles.iconSlot} aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
      {trailingIcon ? (
        <span className={styles.iconSlot} aria-hidden="true">
          {trailingIcon}
        </span>
      ) : null}
    </>
  );

  if (
    external ||
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("upi:")
  ) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        {...props}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {inner}
    </Link>
  );
}

export default ButtonLink;
