/**
 * Homeokriti UI — A–Z Alphabet Filter Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useMemo } from "react";
import { cn } from "@/lib/cn";
import styles from "./AlphabetFilter.module.scss";

const ALPHABET_LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
] as const;

export const ALL_FILTER_VALUE = "All";

export interface AlphabetFilterProps {
  /** Currently active letter ("All" or "A"–"Z"). */
  selected: string;
  /** Handler invoked when the user chooses a letter or "All". */
  onSelect: (letter: string) => void;
  /** Optional allowlist of letters that have matching records; unlisted letters become disabled. */
  availableLetters?: readonly string[];
  /** Optional explicit list of disabled letters. */
  disabledLetters?: readonly string[];
  /** Optional per-letter item counts for accessible tooltips/labels. */
  counts?: Partial<Record<string, number>>;
  /** Accessible landmark label. */
  ariaLabel?: string;
  /** Optional additional class name. */
  className?: string;
}

export function AlphabetFilter({
  selected,
  onSelect,
  availableLetters,
  disabledLetters,
  counts,
  ariaLabel = "Browse conditions alphabetically",
  className,
}: AlphabetFilterProps) {
  const availableSet = useMemo(
    () =>
      availableLetters
        ? new Set(availableLetters.map((item) => item.toUpperCase()))
        : null,
    [availableLetters],
  );

  const disabledSet = useMemo(
    () =>
      disabledLetters
        ? new Set(disabledLetters.map((item) => item.toUpperCase()))
        : null,
    [disabledLetters],
  );

  const normalizedSelected =
    selected.toLowerCase() === "all"
      ? ALL_FILTER_VALUE
      : selected.toUpperCase();

  const items = [ALL_FILTER_VALUE, ...ALPHABET_LETTERS] as const;

  return (
    <nav aria-label={ariaLabel} className={cn(styles.nav, className)}>
      <ul className={styles.list}>
        {items.map((letter) => {
          const isAll = letter === ALL_FILTER_VALUE;
          const isActive = normalizedSelected === letter;
          const isDisabled = isAll
            ? false
            : Boolean(
                (availableSet && !availableSet.has(letter)) ||
                  disabledSet?.has(letter),
              );

          const count = counts?.[letter];
          const labelText = isAll
            ? "Show all conditions"
            : count !== undefined
              ? `Filter by letter ${letter} (${count} conditions)`
              : `Filter by letter ${letter}`;

          return (
            <li key={letter}>
              <button
                type="button"
                disabled={isDisabled}
                aria-pressed={isActive}
                aria-label={labelText}
                title={labelText}
                onClick={() => onSelect(letter)}
                className={cn(
                  styles.letterButton,
                  isAll && styles.allButton,
                  isActive && styles.active,
                )}
              >
                {letter}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default AlphabetFilter;
