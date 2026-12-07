/**
 * Homeokriti UI — Textarea Component
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { AlertCircleIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Textarea.module.scss";

export type TextareaLabelVariant = "top" | "floating";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visible field label. */
  label?: string;
  /** Label placement style: static top label or floating label. */
  labelVariant?: TextareaLabelVariant;
  /** Supplemental guidance rendered beneath the textarea. */
  helperText?: string;
  /** Validation error message; switches the control into error state. */
  error?: string;
  /** Optional icon rendered at the top-start of the textarea. */
  leadingIcon?: ReactNode;
  /** Force visual filled state (also auto-detected from value). */
  filled?: boolean;
  /** Display live character counter when maxLength is provided. */
  showCount?: boolean;
  /** Control textarea resize handle behavior. */
  resize?: "vertical" | "none";
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      id,
      label,
      labelVariant = "top",
      placeholder,
      helperText,
      error,
      leadingIcon,
      filled,
      showCount = false,
      resize = "vertical",
      disabled = false,
      required = false,
      rows = 4,
      maxLength,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      className,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const helperId = `${textareaId}-helper`;
    const errorId = `${textareaId}-error`;

    const [uncontrolledValue, setUncontrolledValue] = useState(() =>
      defaultValue !== undefined && defaultValue !== null
        ? String(defaultValue)
        : "",
    );
    const [isFocused, setIsFocused] = useState(false);

    const isControlled = value !== undefined;
    const currentText = isControlled
      ? value !== null
        ? String(value)
        : ""
      : uncontrolledValue;

    const isFilled = Boolean(filled || currentText.length > 0);
    const isFloating = labelVariant === "floating" && Boolean(label);
    const isLabelFloated = isFocused || isFilled;

    const describedBy = error
      ? errorId
      : helperText
        ? helperId
        : undefined;

    const valueProps = isControlled
      ? { value: value ?? "" }
      : defaultValue !== undefined
        ? { defaultValue }
        : {};

    const handleFocus = (event: FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(event);
    };

    const handleBlur = (event: FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      onBlur?.(event);
    };

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      if (!isControlled) {
        setUncontrolledValue(event.target.value);
      }
      onChange?.(event);
    };

    return (
      <div className={cn(styles.root, className)}>
        {label && labelVariant === "top" ? (
          <label htmlFor={textareaId} className={styles.topLabel}>
            <span>{label}</span>
            {required ? (
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            ) : null}
          </label>
        ) : null}

        <div
          className={cn(
            styles.controlBox,
            isFloating && styles.floatingBox,
            isFilled && styles.filled,
            Boolean(error) && styles.error,
            disabled && styles.disabled,
          )}
        >
          {leadingIcon ? (
            <span className={styles.iconSlot} aria-hidden="true">
              {leadingIcon}
            </span>
          ) : null}

          <div className={styles.textareaWrap}>
            {isFloating ? (
              <label
                htmlFor={textareaId}
                className={cn(
                  styles.floatingLabel,
                  isLabelFloated && styles.floatingLabelActive,
                )}
              >
                {label}
                {required ? (
                  <span className={styles.requiredMark} aria-hidden="true">
                    {" "}
                    *
                  </span>
                ) : null}
              </label>
            ) : null}

            <textarea
              ref={ref}
              id={textareaId}
              rows={rows}
              maxLength={maxLength}
              disabled={disabled}
              required={required}
              placeholder={
                isFloating ? (isLabelFloated ? placeholder : " ") : placeholder
              }
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
              className={cn(
                styles.textarea,
                isFloating && styles.floatingTextarea,
                resize === "none" && styles.resizeNone,
              )}
              {...valueProps}
              {...props}
            />
          </div>
        </div>

        {error || helperText || showCount ? (
          <div className={styles.footerRow}>
            <div>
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

            {showCount ? (
              <span className={styles.counter}>
                {currentText.length}
                {maxLength ? `/${maxLength}` : ""}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
