/**
 * Homeokriti UI — Animated Underline & Pill Tabs Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import styles from "./Tabs.module.scss";

export type TabsVariant = "underline" | "pill";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
  disabled?: boolean;
  /** Optional tab panel body rendered automatically when active. */
  content?: ReactNode;
}

export interface TabsProps {
  /** Tab configuration items. */
  items: readonly TabItem[];
  /** Visual variant: animated underline or segmented pill switcher. */
  variant?: TabsVariant;
  /** Controlled active tab ID. */
  activeId?: string;
  /** Initial tab ID when uncontrolled. */
  defaultActiveId?: string;
  /** Callback fired when active tab changes. */
  onChange?: (id: string) => void;
  /** Accessible label for the tablist. */
  ariaLabel?: string;
  /** Optional additional class name. */
  className?: string;
}

export function Tabs({
  items,
  variant = "underline",
  activeId,
  defaultActiveId,
  onChange,
  ariaLabel = "Content sections",
  className,
}: TabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const firstEnabledId =
    items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? "";

  const [uncontrolledId, setUncontrolledId] = useState(
    defaultActiveId ?? firstEnabledId,
  );
  const [isIndicatorReady, setIsIndicatorReady] = useState(false);

  const isControlled = activeId !== undefined;
  const currentId = isControlled ? activeId : uncontrolledId;

  const updateIndicator = useCallback(() => {
    const activeButton = tabRefs.current[currentId];
    const indicator = indicatorRef.current;
    if (!activeButton || !indicator) return;
    indicator.style.setProperty(
      "--tab-indicator-width",
      `${activeButton.offsetWidth}px`,
    );
    indicator.style.setProperty(
      "--tab-indicator-left",
      `${activeButton.offsetLeft}px`,
    );
    setIsIndicatorReady(true);
  }, [currentId]);

  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(updateIndicator);
    return () => window.cancelAnimationFrame(raf);
  }, [updateIndicator, items, variant]);

  useEffect(() => {
    const listNode = listRef.current;
    if (!listNode || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => updateIndicator());
    observer.observe(listNode);
    return () => observer.disconnect();
  }, [updateIndicator]);

  const selectTab = (id: string) => {
    if (!isControlled) {
      setUncontrolledId(id);
    }
    onChange?.(id);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const enabledIndices = items
      .map((item, index) => (!item.disabled ? index : -1))
      .filter((index) => index >= 0);

    if (enabledIndices.length === 0) return;

    const currentPos = enabledIndices.indexOf(currentIndex);
    let targetIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        targetIndex =
          enabledIndices[(currentPos + 1) % enabledIndices.length] ?? null;
        break;
      case "ArrowLeft":
        targetIndex =
          enabledIndices[
            (currentPos - 1 + enabledIndices.length) % enabledIndices.length
          ] ?? null;
        break;
      case "Home":
        targetIndex = enabledIndices[0] ?? null;
        break;
      case "End":
        targetIndex = enabledIndices[enabledIndices.length - 1] ?? null;
        break;
      default:
        return;
    }

    if (targetIndex === null) return;
    event.preventDefault();
    const targetItem = items[targetIndex];
    if (!targetItem) return;
    selectTab(targetItem.id);
    tabRefs.current[targetItem.id]?.focus();
  };

  const activeItem = items.find((item) => item.id === currentId);
  const hasAnyPanelContent = items.some((item) => item.content !== undefined);

  return (
    <div className={cn(styles.root, className)}>
      <div
        className={cn(
          styles.tablistWrap,
          variant === "underline" ? styles.underlineWrap : styles.pillWrap,
        )}
      >
        <div
          ref={listRef}
          role="tablist"
          aria-label={ariaLabel}
          className={styles.tablist}
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className={cn(
              styles.indicator,
              isIndicatorReady && styles.indicatorReady,
              variant === "underline"
                ? styles.indicatorUnderline
                : styles.indicatorPill,
            )}
          />

          {items.map((item, index) => {
            const isSelected = item.id === currentId;
            const tabId = `${baseId}-tab-${item.id}`;
            const panelId = `${baseId}-panel-${item.id}`;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[item.id] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                disabled={item.disabled}
                aria-selected={isSelected}
                aria-controls={hasAnyPanelContent ? panelId : undefined}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  styles.tab,
                  variant === "underline"
                    ? styles.tabUnderline
                    : styles.tabPill,
                  isSelected && styles.tabActive,
                )}
              >
                {item.icon ? (
                  <span className={styles.iconSlot} aria-hidden="true">
                    {item.icon}
                  </span>
                ) : null}
                <span>{item.label}</span>
                {item.badge}
              </button>
            );
          })}
        </div>
      </div>

      {hasAnyPanelContent && activeItem?.content !== undefined ? (
        <div
          key={activeItem.id}
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className={styles.panel}
        >
          {activeItem.content}
        </div>
      ) : null}
    </div>
  );
}

export default Tabs;
