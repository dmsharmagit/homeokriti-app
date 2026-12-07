/**
 * Homeokriti UI — Accessible Custom Select Component
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  ChevronDownIcon,
} from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Select.module.scss";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Selectable option list. */
  options: readonly SelectOption[];
  /** Controlled selected value. */
  value?: string;
  /** Initial value when used uncontrolled. */
  defaultValue?: string;
  /** Callback fired when an option is selected. */
  onChange?: (value: string) => void;
  /** Visible field label. */
  label?: string;
  /** Placeholder shown when no option is selected. */
  placeholder?: string;
  /** Supplemental guidance rendered beneath the control. */
  helperText?: string;
  /** Validation error message; switches the control into error state. */
  error?: string;
  /** Optional icon rendered inside the trigger start. */
  leadingIcon?: ReactNode;
  /** Disables interaction. */
  disabled?: boolean;
  /** Marks the field required. */
  required?: boolean;
  /** Form field name emitted via a hidden input. */
  name?: string;
  /** Optional explicit HTML id. */
  id?: string;
  /** Optional additional class name. */
  className?: string;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  function Select(
    {
      options,
      value,
      defaultValue = "",
      onChange,
      label,
      placeholder = "Select an option",
      helperText,
      error,
      leadingIcon,
      disabled = false,
      required = false,
      name,
      id,
      className,
    },
    ref,
  ) {
    const generatedId = useId();
    const triggerId = id ?? generatedId;
    const labelId = `${triggerId}-label`;
    const listboxId = `${triggerId}-listbox`;
    const helperId = `${triggerId}-helper`;
    const errorId = `${triggerId}-error`;

    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    useImperativeHandle<HTMLButtonElement | null, HTMLButtonElement | null>(
      ref,
      () => triggerRef.current,
      [],
    );
    const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const typeaheadRef = useRef<{ buffer: string; timer: number | null }>({
    buffer: "",
    timer: null,
  });

  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolledValue;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === currentValue),
    [options, currentValue],
  );

  const selectedIndex = useMemo(
    () => options.findIndex((opt) => opt.value === currentValue),
    [options, currentValue],
  );

  const firstEnabledIndex = useMemo(
    () => options.findIndex((opt) => !opt.disabled),
    [options],
  );

  const findNextEnabledIndex = useCallback(
    (startIndex: number, step: 1 | -1): number => {
      if (options.length === 0) return -1;
      let idx = startIndex;
      for (let i = 0; i < options.length; i += 1) {
        idx = (idx + step + options.length) % options.length;
        if (!options[idx]?.disabled) {
          return idx;
        }
      }
      return -1;
    },
    [options],
  );

  const openDropdown = useCallback(() => {
    if (disabled || options.length === 0) return;
    const initialIndex =
      selectedIndex >= 0 && !options[selectedIndex]?.disabled
        ? selectedIndex
        : firstEnabledIndex;
    setActiveIndex(initialIndex);
    setIsOpen(true);
  }, [disabled, firstEnabledIndex, options, selectedIndex]);

  const closeDropdown = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    setActiveIndex(-1);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const commitSelection = useCallback(
    (option: SelectOption) => {
      if (option.disabled) return;
      if (!isControlled) {
        setUncontrolledValue(option.value);
      }
      onChange?.(option.value);
      closeDropdown(true);
    },
    [closeDropdown, isControlled, onChange],
  );

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeDropdown(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [closeDropdown, isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  useEffect(() => {
    const typeaheadState = typeaheadRef.current;
    return () => {
      if (typeaheadState.timer !== null) {
        window.clearTimeout(typeaheadState.timer);
      }
    };
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          const next = findNextEnabledIndex(
            activeIndex >= 0 ? activeIndex : -1,
            1,
          );
          if (next >= 0) setActiveIndex(next);
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          const prev = findNextEnabledIndex(
            activeIndex >= 0 ? activeIndex : 0,
            -1,
          );
          if (prev >= 0) setActiveIndex(prev);
        }
        break;
      }
      case "Home": {
        if (isOpen) {
          event.preventDefault();
          if (firstEnabledIndex >= 0) setActiveIndex(firstEnabledIndex);
        }
        break;
      }
      case "End": {
        if (isOpen) {
          event.preventDefault();
          const lastEnabled = findNextEnabledIndex(0, -1);
          if (lastEnabled >= 0) setActiveIndex(lastEnabled);
        }
        break;
      }
      case "Enter":
      case " ": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else if (activeIndex >= 0 && options[activeIndex]) {
          commitSelection(options[activeIndex]);
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          event.preventDefault();
          closeDropdown(true);
        }
        break;
      }
      case "Tab": {
        if (isOpen) {
          closeDropdown(false);
        }
        break;
      }
      default: {
        if (
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          const state = typeaheadRef.current;
          state.buffer += event.key.toLowerCase();
          if (state.timer !== null) window.clearTimeout(state.timer);
          state.timer = window.setTimeout(() => {
            state.buffer = "";
          }, 500);

          const matchIndex = options.findIndex(
            (opt) =>
              !opt.disabled &&
              opt.label.toLowerCase().startsWith(state.buffer),
          );
          if (matchIndex >= 0) {
            if (!isOpen) setIsOpen(true);
            setActiveIndex(matchIndex);
          }
        }
      }
    }
  };

  const describedBy = error
    ? errorId
    : helperText
      ? helperId
      : undefined;

  const activeOptionId =
    isOpen && activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined;

  return (
    <div ref={rootRef} className={cn(styles.root, className)}>
      {label ? (
        <label id={labelId} htmlFor={triggerId} className={styles.topLabel}>
          <span>{label}</span>
          {required ? (
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {name ? <input type="hidden" name={name} value={currentValue} /> : null}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={label ? `${labelId} ${triggerId}` : undefined}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        aria-activedescendant={activeOptionId}
        onClick={() => (isOpen ? closeDropdown(false) : openDropdown())}
        onKeyDown={handleKeyDown}
        className={cn(
          styles.trigger,
          Boolean(selectedOption) && styles.filled,
          isOpen && styles.open,
          Boolean(error) && styles.error,
          disabled && styles.disabled,
        )}
      >
        <span className={styles.triggerContent}>
          {leadingIcon ? (
            <span className={styles.iconSlot} aria-hidden="true">
              {leadingIcon}
            </span>
          ) : null}
          <span
            className={cn(
              styles.valueText,
              !selectedOption && styles.placeholderText,
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <span
          className={cn(styles.chevron, isOpen && styles.chevronOpen)}
          aria-hidden="true"
        >
          <ChevronDownIcon size={18} />
        </span>
      </button>

      {isOpen ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={label ? labelId : triggerId}
          className={styles.listbox}
        >
          {options.map((option, index) => {
            const isSelected = option.value === currentValue;
            const isActive = index === activeIndex;
            return (
              <li
                key={option.value}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                id={`${listboxId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled || undefined}
                onMouseEnter={() => {
                  if (!option.disabled) setActiveIndex(index);
                }}
                onMouseDown={(event) => {
                  event.preventDefault();
                  commitSelection(option);
                }}
                className={cn(
                  styles.option,
                  isActive && styles.optionActive,
                  isSelected && styles.optionSelected,
                  option.disabled && styles.optionDisabled,
                )}
              >
                <span className={styles.optionText}>
                  <span className={styles.optionLabel}>{option.label}</span>
                  {option.description ? (
                    <span className={styles.optionDesc}>
                      {option.description}
                    </span>
                  ) : null}
                </span>

                {isSelected ? (
                  <span className={styles.checkIcon} aria-hidden="true">
                    <CheckCircleIcon size={16} />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}

      {error ? (
        <p id={errorId} className={styles.errorText} role="alert">
          <AlertCircleIcon size={16} />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className={styles.helperText}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

Select.displayName = "Select";

export default Select;
