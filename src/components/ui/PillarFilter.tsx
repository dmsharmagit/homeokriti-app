/**
 * Homeokriti UI — Clinical PillarFilter Chip Selector Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { cn } from "@/lib/cn";
import styles from "./PillarFilter.module.scss";

export const ALL_PILLAR_VALUE = "All Care";

export interface PillarFilterOption {
  value: string;
  label: string;
  accent?: "default" | "gold";
}

export const DEFAULT_PILLAR_OPTIONS: readonly PillarFilterOption[] = [
  { value: ALL_PILLAR_VALUE, label: "All Care" },
  {
    value: "Critical & Supportive Care",
    label: "Critical & Supportive Care",
    accent: "gold",
  },
  {
    value: "Growth, Weight & Sports",
    label: "Growth, Weight & Sports",
    accent: "gold",
  },
  { value: "Chronic Care", label: "Chronic Care" },
  { value: "Skin & Hair", label: "Skin & Hair" },
  { value: "Women & Child", label: "Women & Child" },
];

export interface PillarFilterProps {
  selected: string;
  onSelect: (pillar: string) => void;
  options?: readonly PillarFilterOption[];
  counts?: Partial<Record<string, number>>;
  ariaLabel?: string;
  className?: string;
}

export function PillarFilter({
  selected,
  onSelect,
  options = DEFAULT_PILLAR_OPTIONS,
  counts,
  ariaLabel = "Filter conditions by clinical care pillar",
  className,
}: PillarFilterProps) {
  return (
    <nav aria-label={ariaLabel} className={cn(styles.nav, className)}>
      <ul className={styles.list}>
        {options.map((option) => {
          const isActive = selected === option.value;
          const count = counts?.[option.value];
          const isGoldActive = isActive && option.accent === "gold";

          return (
            <li key={option.value}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(option.value)}
                className={cn(
                  styles.chip,
                  isActive &&
                    (isGoldActive ? styles.activeSupportive : styles.active),
                )}
              >
                <span>{option.label}</span>
                {typeof count === "number" ? (
                  <span className={styles.countPill}>{count}</span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default PillarFilter;
