/**
 * Homeokriti UI — Scroll Storytelling Reveal Wrapper
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Reveal.module.scss";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface RevealProps {
  children: ReactNode;
  /** Entrance motion direction. */
  direction?: RevealDirection;
  /** Optional stagger delay in milliseconds. */
  delay?: number;
  /** Trigger only on first viewport intersection (defaults to true). */
  once?: boolean;
  /** IntersectionObserver visibility threshold (0..1). */
  threshold?: number;
  /** Optional additional class name. */
  className?: string;
}

const DIRECTION_CLASS: Record<RevealDirection, string> = {
  up: styles.dirUp,
  down: styles.dirDown,
  left: styles.dirLeft,
  right: styles.dirRight,
  none: styles.dirNone,
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  once = true,
  threshold = 0.12,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (delay > 0) {
      node.style.setProperty("--reveal-delay", `${delay}ms`);
    } else {
      node.style.removeProperty("--reveal-delay");
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      const raf = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    if (typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay, once, threshold]);

  return (
    <div
      ref={ref}
      className={cn(
        styles.reveal,
        DIRECTION_CLASS[direction],
        isVisible && styles.visible,
        className,
      )}
    >
      {children}
    </div>
  );
}

export default Reveal;
