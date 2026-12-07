/**
 * Homeokriti UI — Medicine Courier Delivery Address Form Molecule
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import { useId } from "react";
import {
  AlertCircleIcon,
  MapPinIcon,
  TruckIcon,
} from "@/components/icons";
import { cn } from "@/lib/cn";
import {
  INDIAN_STATES_AND_UTS,
  normalizeIndianPincode,
} from "@/lib/slots";
import { AlertBanner } from "./AlertBanner";
import { Badge } from "./Badge";
import { Input } from "./Input";
import { Select, type SelectOption } from "./Select";
import styles from "./CourierAddressForm.module.scss";

export interface CourierAddressValue {
  houseBuilding: string;
  streetColony: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  courierChargeAcknowledged: boolean;
}

export interface CourierAddressErrors {
  houseBuilding?: string;
  streetColony?: string;
  city?: string;
  state?: string;
  pincode?: string;
  courierChargeAcknowledged?: string;
}

export const EMPTY_COURIER_ADDRESS: CourierAddressValue = {
  houseBuilding: "",
  streetColony: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  courierChargeAcknowledged: false,
};

export function composeDeliveryAddressLine(
  value: Pick<CourierAddressValue, "houseBuilding" | "streetColony">,
  singleLineAddress = false,
): string {
  const line1 = value.houseBuilding.trim();
  const line2 = value.streetColony.trim();
  if (singleLineAddress || !line2) return line1;
  return `${line1}, ${line2}`;
}

export function validateCourierAddress(
  value: CourierAddressValue,
  options: {
    singleLineAddress?: boolean;
    requireAcknowledgement?: boolean;
  } = {},
): CourierAddressErrors {
  const { singleLineAddress = false, requireAcknowledgement = true } = options;
  const errors: CourierAddressErrors = {};

  const houseTrimmed = value.houseBuilding.trim();
  const streetTrimmed = value.streetColony.trim();

  if (singleLineAddress) {
    if (houseTrimmed.length < 5) {
      errors.houseBuilding =
        "Please enter the complete street, house/flat no., and colony address.";
    }
  } else {
    if (houseTrimmed.length < 2) {
      errors.houseBuilding = "Enter House / Flat No. & Building name.";
    }
    if (streetTrimmed.length < 3) {
      errors.streetColony = "Enter Street, Colony, or Sector details.";
    }
  }

  if (value.city.trim().length < 2) {
    errors.city = "Enter delivery city or town.";
  }

  if (value.state.trim().length < 2) {
    errors.state = "Select delivery state or UT.";
  }

  if (!normalizeIndianPincode(value.pincode)) {
    errors.pincode = "Enter a valid 6-digit Indian PIN code (e.g., 121005).";
  }

  if (requireAcknowledgement && !value.courierChargeAcknowledged) {
    errors.courierChargeAcknowledged =
      "Please acknowledge that medicine courier charges are extra.";
  }

  return errors;
}

export interface CourierAddressFormProps {
  /** Controlled courier address state. */
  value: CourierAddressValue;
  /** Controlled change handler. */
  onChange: (next: CourierAddressValue) => void;
  /** Field-level validation error strings. */
  errors?: CourierAddressErrors;
  /** When true, combines House/Flat and Street/Colony into a single Delivery Address field (for staff editing). */
  singleLineAddress?: boolean;
  /** Hides the extra-courier-charges AlertBanner and acknowledgement checkbox (e.g., inside /clinic-desk edit drawer). */
  hideAcknowledgement?: boolean;
  /** Disables all controls while saving. */
  disabled?: boolean;
  /** Optional custom heading override. */
  title?: string;
  /** Optional subtitle override. */
  subtitle?: string;
  className?: string;
}

export function CourierAddressForm({
  value,
  onChange,
  errors,
  singleLineAddress = false,
  hideAcknowledgement = false,
  disabled = false,
  title = "Medicine Courier Delivery Address",
  subtitle = "Sealed constitutional remedies are dispatched to your doorstep across India.",
  className,
}: CourierAddressFormProps) {
  const ackCheckboxId = useId();
  const ackErrorId = `${ackCheckboxId}-error`;

  const stateOptions: SelectOption[] = (() => {
    const trimmedState = value.state.trim();
    const list = INDIAN_STATES_AND_UTS.map((stateName) => ({
      value: stateName,
      label: stateName,
    }));
    if (
      trimmedState &&
      !INDIAN_STATES_AND_UTS.includes(trimmedState)
    ) {
      return [{ value: trimmedState, label: trimmedState }, ...list];
    }
    return list;
  })();

  const updateField = <K extends keyof CourierAddressValue>(
    field: K,
    nextVal: CourierAddressValue[K],
  ) => {
    onChange({
      ...value,
      [field]: nextVal,
    });
  };

  return (
    <section
      aria-label={title}
      className={cn(styles.card, className)}
    >
      <div className={styles.header}>
        <div className={styles.headerCopy}>
          <div className={styles.titleRow}>
            <TruckIcon size={18} />
            <h4 className={styles.title}>{title}</h4>
          </div>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <Badge variant="info" size="sm" icon={<TruckIcon size={12} />}>
          India Courier
        </Badge>
      </div>

      {singleLineAddress ? (
        <Input
          label="House / Flat No., Building & Street / Colony"
          required
          disabled={disabled}
          placeholder="e.g., Flat 402, Lotus Residency, Sector 21C"
          value={value.houseBuilding}
          onChange={(event) => updateField("houseBuilding", event.target.value)}
          error={errors?.houseBuilding}
          leadingIcon={<MapPinIcon size={18} />}
        />
      ) : (
        <div className={styles.fieldGrid}>
          <Input
            label="House / Flat No. & Building"
            required
            disabled={disabled}
            placeholder="e.g., Flat 402, Lotus Residency"
            value={value.houseBuilding}
            onChange={(event) =>
              updateField("houseBuilding", event.target.value)
            }
            error={errors?.houseBuilding}
            leadingIcon={<MapPinIcon size={18} />}
          />

          <Input
            label="Street / Colony / Sector"
            required
            disabled={disabled}
            placeholder="e.g., Sector 21C, Main Market Road"
            value={value.streetColony}
            onChange={(event) =>
              updateField("streetColony", event.target.value)
            }
            error={errors?.streetColony}
          />
        </div>
      )}

      <div className={styles.fieldGrid}>
        <Input
          label="Landmark (Optional)"
          disabled={disabled}
          placeholder="e.g., Near Metro Gate 2 / Mandir"
          value={value.landmark}
          onChange={(event) => updateField("landmark", event.target.value)}
        />

        <Input
          label="City / Town"
          required
          disabled={disabled}
          placeholder="e.g., Faridabad / Gurugram / Mumbai"
          value={value.city}
          onChange={(event) => updateField("city", event.target.value)}
          error={errors?.city}
        />
      </div>

      <div className={styles.fieldGrid}>
        <Select
          label="State / Union Territory"
          required
          disabled={disabled}
          placeholder="Select state or UT"
          options={stateOptions}
          value={value.state}
          onChange={(nextState) => updateField("state", nextState)}
          error={errors?.state}
        />

        <Input
          label="6-Digit PIN Code"
          required
          disabled={disabled}
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="e.g., 121005"
          value={value.pincode}
          onChange={(event) => {
            const sanitized = event.target.value
              .replace(/\D/g, "")
              .slice(0, 6);
            updateField("pincode", sanitized);
          }}
          error={errors?.pincode}
          helperText="Strict 6-digit Indian postal PIN code"
        />
      </div>

      {!hideAcknowledgement ? (
        <>
          <AlertBanner variant="warning" title="Courier Charges Extra">
            Courier charges are extra (calculated separately based on PIN code
            &amp; medicine parcel weight) and are not included in the
            consultation fee.
          </AlertBanner>

          <div className={styles.checkboxBlock}>
            <label
              htmlFor={ackCheckboxId}
              className={cn(
                styles.checkboxLabel,
                value.courierChargeAcknowledged && styles.checkboxLabelChecked,
                Boolean(errors?.courierChargeAcknowledged) &&
                  styles.checkboxLabelError,
              )}
            >
              <input
                id={ackCheckboxId}
                type="checkbox"
                disabled={disabled}
                checked={value.courierChargeAcknowledged}
                aria-invalid={errors?.courierChargeAcknowledged ? true : undefined}
                aria-describedby={
                  errors?.courierChargeAcknowledged ? ackErrorId : undefined
                }
                onChange={(event) =>
                  updateField(
                    "courierChargeAcknowledged",
                    event.target.checked,
                  )
                }
                className={styles.checkboxInput}
              />
              <span className={styles.checkboxText}>
                I understand that medicine courier charges are extra (calculated
                separately by PIN code &amp; parcel weight) and are not included
                in the consultation fee.
              </span>
            </label>

            {errors?.courierChargeAcknowledged ? (
              <p
                id={ackErrorId}
                className={styles.checkboxErrorText}
                role="alert"
              >
                <AlertCircleIcon size={16} />
                <span>{errors.courierChargeAcknowledged}</span>
              </p>
            ) : null}
          </div>
        </>
      ) : null}
    </section>
  );
}

export default CourierAddressForm;
