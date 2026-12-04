/**
 * Homeokriti UI — Light / Dark ThemeToggle Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Updates `data-theme` on `<html>` with localStorage persistence and
 * cross-instance synchronization via useSyncExternalStore.
 */
"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./ThemeToggle.module.scss";

export type ThemeMode = "light" | "dark";
export type ThemeToggleSize = "sm" | "md";

export interface ThemeToggleProps {
  /** Display current mode label ("Light" / "Dark") next to the icon. */
  showLabel?: boolean;
  /** Button size preset aligned to the 4px grid. */
  size?: ThemeToggleSize;
  /** Optional additional class name. */
  className?: string;
}

const STORAGE_KEY = "homeokriti-theme";
const THEME_EVENT = "homeokriti-theme-change";

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

function subscribeToTheme(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      if (event.newValue === "dark" || event.newValue === "light") {
        document.documentElement.setAttribute("data-theme", event.newValue);
      }
      callback();
    }
  };

  const handleCustomEvent = () => callback();

  const observer = new MutationObserver(() => callback());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT, handleCustomEvent);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT, handleCustomEvent);
  };
}

function applyTheme(nextTheme: ThemeMode) {
  document.documentElement.setAttribute("data-theme", nextTheme);
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage quota or restricted-mode errors gracefully
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function ThemeToggle({
  showLabel = true,
  size = "md",
  className,
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const isDark = theme === "dark";
  const nextTheme: ThemeMode = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => applyTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={isDark}
      title={`Switch to ${nextTheme} mode`}
      className={cn(styles.toggle, styles[size], className)}
    >
      <span className={styles.iconPill} aria-hidden="true">
        {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
      </span>
      {showLabel ? (
        <span className={styles.label}>{isDark ? "Dark" : "Light"}</span>
      ) : null}
    </button>
  );
}

export default ThemeToggle;
