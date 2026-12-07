/**
 * Homeokriti UI — Accessible Modal Dialog & Slide-Over Drawer
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { CloseIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Modal.module.scss";

export type ModalMode = "dialog" | "drawer";
export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  /** Controls visibility of the modal/drawer. */
  isOpen: boolean;
  /** Callback fired on Escape key, close button, or backdrop click. */
  onClose: () => void;
  /** Accessible dialog title. */
  title: string;
  /** Optional supporting subtitle rendered below the title. */
  subtitle?: string;
  /** Display as centered dialog or right-aligned slide-over drawer. */
  mode?: ModalMode;
  /** Maximum width preset. */
  size?: ModalSize;
  /** Optional footer actions row. */
  footer?: ReactNode;
  /** Whether clicking the blurred backdrop dismisses the modal (default true). */
  closeOnBackdropClick?: boolean;
  /** Modal body contents. */
  children: ReactNode;
  /** Optional additional class name for the panel. */
  className?: string;
}

const SIZE_CLASS: Record<ModalSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      !element.hasAttribute("disabled") &&
      element.getAttribute("aria-hidden") !== "true" &&
      (element.offsetParent !== null || element.getClientRects().length > 0),
  );
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  mode = "dialog",
  size = "md",
  footer,
  closeOnBackdropClick = true,
  children,
  className,
}: ModalProps) {
  const titleId = useId();
  const subtitleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      if (panel.contains(document.activeElement)) return;
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      } else {
        panel.focus();
      }
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusables = getFocusableElements(panel);
      if (focusables.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const firstFocusable = focusables[0];
      const lastFocusable = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (!panel.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastFocusable : firstFocusable).focus();
        return;
      }

      if (event.shiftKey && activeElement === firstFocusable) {
        event.preventDefault();
        lastFocusable.focus();
      } else if (!event.shiftKey && activeElement === lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      const previousFocus = previousFocusRef.current;
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [isOpen]);

  const isDrawer = mode === "drawer";

  return (
    <div
      role="presentation"
      aria-hidden={!isOpen}
      inert={!isOpen ? true : undefined}
      onMouseDown={(event) => {
        if (closeOnBackdropClick && event.target === event.currentTarget) {
          onCloseRef.current();
        }
      }}
      className={cn(
        styles.overlay,
        isDrawer ? styles.overlayDrawer : styles.overlayDialog,
        isOpen && styles.overlayOpen,
      )}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        className={cn(
          styles.panel,
          isDrawer ? styles.panelDrawer : styles.panelDialog,
          SIZE_CLASS[size],
          className,
        )}
      >
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            {subtitle ? (
              <p id={subtitleId} className={styles.subtitle}>
                {subtitle}
              </p>
            ) : null}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Close dialog"
            className={styles.closeButton}
          >
            <CloseIcon size={18} />
          </button>
        </header>

        <div className={styles.body}>{children}</div>

        {footer ? <footer className={styles.footer}>{footer}</footer> : null}
      </div>
    </div>
  );
}

export default Modal;
