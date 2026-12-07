/**
 * Homeokriti UI — Input Component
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
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { AlertCircleIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Input.module.scss";

export type InputLabelVariant = "top" | "floating";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visible field label. */
  label?: string;
  /** Label placement style: static top label or animated floating label. */
  labelVariant?: InputLabelVariant;
  /** Supplemental guidance rendered beneath the input when no error is active. */
  helperText?: string;
  /** Validation error message; switches the control into error state. */
  error?: string;
  /** Optional icon rendered inside the start of the input. */
  leadingIcon?: ReactNode;
  /** Optional icon or indicator rendered inside the end of the input. */
  trailingIcon?: ReactNode;
  /** Force visual filled state (also auto-detected from value). */
  filled?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    labelVariant = "top",
    placeholder,
    helperText,
    error,
    leadingIcon,
    trailingIcon,
    filled,
    disabled = false,
    required = false,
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
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const [uncontrolledFilled, setUncontrolledFilled] = useState(() =>
    Boolean(
      defaultValue !== undefined &&
        defaultValue !== null &&
        String(defaultValue).length > 0,
    ),
  );
  const [isFocused, setIsFocused] = useState(false);

  const isControlled = value !== undefined;
  const hasValue = isControlled
    ? value !== null && String(value).length > 0
    : uncontrolledFilled;
  const isFilled = Boolean(filled || hasValue);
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

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(event);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setUncontrolledFilled(event.target.value.length > 0);
    }
    onChange?.(event);
  };

  return (
    <div className={cn(styles.root, className)}>
      {label && labelVariant === "top" ? (
        <label htmlFor={inputId} className={styles.topLabel}>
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

        <div className={styles.inputWrap}>
          {isFloating ? (
            <label
              htmlFor={inputId}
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

          <input
            ref={ref}
            id={inputId}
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
            className={cn(styles.input, isFloating && styles.floatingInput)}
            {...valueProps}
            {...props}
          />
        </div>

        {trailingIcon ? (
          <span className={styles.iconSlot} aria-hidden="true">
            {trailingIcon}
          </span>
        ) : null}
      </div>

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

Input.displayName = "Input";

export default Input;
