/**
 * Homeokriti UI — Semantic Accordion Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Accordion.module.scss";

export interface AccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  /** Ordered list of FAQ or clinical note items. */
  items: readonly AccordionItem[];
  /** Allow multiple items to remain expanded simultaneously. */
  allowMultiple?: boolean;
  /** Item IDs expanded on initial render. */
  defaultOpenIds?: readonly string[];
  /** Optional additional class name. */
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(() => [...defaultOpenIds]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isCurrentlyOpen = prev.includes(id);
      if (isCurrentlyOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={cn(styles.list, className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <section key={item.id} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className={cn(styles.trigger, isOpen && styles.triggerOpen)}
              >
                <span className={styles.titleGroup}>
                  <span className={styles.titleRow}>
                    <span className={styles.title}>{item.title}</span>
                    {item.badge}
                  </span>
                  {item.subtitle ? (
                    <span className={styles.subtitle}>{item.subtitle}</span>
                  ) : null}
                </span>

                <span
                  className={cn(styles.chevron, isOpen && styles.chevronOpen)}
                  aria-hidden="true"
                >
                  <ChevronDownIcon size={20} />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!isOpen ? true : undefined}
              className={cn(styles.panel, isOpen && styles.panelOpen)}
            >
              <div className={styles.panelInner}>
                <div className={styles.panelContent}>{item.content}</div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default Accordion;
