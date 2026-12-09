/**
 * Homeokriti UI — Zero-Fee Dynamic UPI QR Payment Card (`UpiQrPaymentCard`)
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import { useEffect, useId, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GlobeIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  CONSULTATION_ONLY_DISCLAIMER,
  buildUpiPaymentUri,
  getOnlineConsultationFee,
} from "@/lib/slots";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { AlertBanner } from "./AlertBanner";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { ButtonLink } from "./ButtonLink";
import { Input } from "./Input";
import styles from "./UPIPaymentCard.module.scss";

export interface UpiQrPaymentCardProps {
  /** Payee VPA / UPI ID (e.g., homeokriti@upi). */
  upiId: string;
  /** Payee display name shown inside UPI apps. */
  upiName: string;
  /** Consultation fee in INR (defaults to configured online consultation fee). */
  feeInr?: number;
  /** Transaction note embedded into the dynamic UPI URI (`tn=`). */
  referenceNote: string;
  /** Optional patient UTR / UPI transaction reference value (12 digits). */
  utrValue?: string;
  /** Controlled callback fired when UTR input changes (sanitized to digits). */
  onUtrChange?: (nextUtr: string) => void;
  /** Validation error displayed under the UTR input. */
  utrError?: string;
  /** Whether to show the 12-digit UTR verification input inside the card. */
  showUtrInput?: boolean;
  /** Pre-filled WhatsApp URL for sending the UPI payment screenshot to the clinic desk. */
  paymentScreenshotWhatsAppUrl?: string;
  /** Optional callback fired when the patient clicks the Send Payment Screenshot on WhatsApp quick button. */
  onScreenshotWhatsAppClick?: () => void;
  /** Controlled flag confirming patient will share / has shared screenshot on WhatsApp when UTR is omitted. */
  screenshotConfirmed?: boolean;
  /** Change handler for the WhatsApp screenshot confirmation checkbox. */
  onScreenshotConfirmedChange?: (checked: boolean) => void;
  /** Disable interactive inputs/actions while submitting. */
  disabled?: boolean;
  /** Pre-filled WhatsApp URL for patients consulting outside India. */
  internationalWhatsAppUrl?: string;
  /** Optional booking callback for reserving slot via International WhatsApp transfer. */
  onBookInternational?: () => void;
  /** Loading flag for international booking button. */
  internationalLoading?: boolean;
  /** Optional class override for card layout context. */
  className?: string;
}

export type UPIPaymentCardProps = UpiQrPaymentCardProps;

export function UpiQrPaymentCard({
  upiId,
  upiName,
  feeInr = getOnlineConsultationFee(),
  referenceNote,
  utrValue = "",
  onUtrChange,
  utrError,
  showUtrInput = true,
  paymentScreenshotWhatsAppUrl,
  onScreenshotWhatsAppClick,
  screenshotConfirmed,
  onScreenshotConfirmedChange,
  disabled = false,
  internationalWhatsAppUrl,
  onBookInternational,
  internationalLoading = false,
  className,
}: UpiQrPaymentCardProps) {
  const [copied, setCopied] = useState(false);
  const screenshotCheckId = useId();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const upiUri = buildUpiPaymentUri({
    upiId,
    upiName,
    amountInr: feeInr,
    transactionNote: referenceNote,
  });

  async function handleCopyUpiId() {
    if (disabled) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.header}>
        <div className={styles.headerCopy}>
          <div className={styles.titleRow}>
            <QrCodeIcon size={18} />
            <h4 className={styles.title}>Scan &amp; Pay via Any UPI App</h4>
          </div>
          <p className={styles.subtitle}>
            Zero gateway fee — GPay, PhonePe, Paytm, BHIM, or any bank UPI app
          </p>
        </div>

        <div className={styles.feeWrap}>
          <span className={styles.feeAmount}>₹{feeInr}</span>
          <Badge
            variant="success"
            size="sm"
            icon={<ShieldCheckIcon size={12} />}
          >
            0% Gateway Fee
          </Badge>
        </div>
      </div>

      <AlertBanner variant="info">{CONSULTATION_ONLY_DISCLAIMER}</AlertBanner>

      <div className={styles.qrLayout}>
        <div className={styles.qrFrame}>
          <QRCodeSVG
            value={upiUri}
            size={148}
            level="M"
            marginSize={1}
            bgColor="var(--bg-qr-canvas)"
            fgColor="var(--fg-qr-code)"
            title={`UPI Payment QR for ₹${feeInr} to ${upiName}`}
          />
          <span className={styles.qrCaption}>
            Pay ₹{feeInr} to {upiName}
          </span>
        </div>

        <div className={styles.upiDetails}>
          <div className={styles.upiIdBox}>
            <span className={styles.upiIdLabel}>Official Clinic UPI ID</span>
            <div className={styles.upiIdRow}>
              <span className={styles.upiIdValue}>{upiId}</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                leadingIcon={
                  copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />
                }
                onClick={() => void handleCopyUpiId()}
              >
                {copied ? "Copied" : "Copy UPI ID"}
              </Button>
            </div>
          </div>

          <div className={styles.actionsRow}>
            <ButtonLink
              href={upiUri}
              variant="secondary"
              size="sm"
              leadingIcon={<ExternalLinkIcon size={14} />}
            >
              Open UPI App
            </ButtonLink>
          </div>

          <p className={styles.referenceNote}>
            Booking Note: <strong>{referenceNote}</strong>
          </p>
        </div>
      </div>

      {showUtrInput ? (
        <div className={styles.utrBlock}>
          <Input
            label="12-Digit UPI Transaction ID / UTR (Optional if sending screenshot)"
            name="upiTransactionRef"
            inputMode="numeric"
            autoComplete="off"
            maxLength={12}
            disabled={disabled}
            placeholder="Enter 12-digit UTR (e.g. 412398765432)"
            value={utrValue}
            onChange={(event) => {
              const sanitized = event.target.value
                .replace(/\D/g, "")
                .slice(0, 12);
              onUtrChange?.(sanitized);
            }}
            error={utrError}
            helperText="Enter the 12-digit UTR from your UPI receipt for instant desk verification, or send your screenshot on WhatsApp below."
          />

          {paymentScreenshotWhatsAppUrl ? (
            <div className={styles.screenshotBox}>
              <div className={styles.screenshotTop}>
                <div className={styles.screenshotCopy}>
                  <p className={styles.screenshotTitle}>
                    Prefer sharing your payment receipt directly?
                  </p>
                  <p className={styles.screenshotText}>
                    Tap below to send your ₹{feeInr} UPI screenshot to
                    Homeokriti&apos;s clinic desk on WhatsApp.
                  </p>
                </div>

                <ButtonLink
                  href={paymentScreenshotWhatsAppUrl}
                  external
                  variant="outline"
                  size="sm"
                  leadingIcon={<WhatsAppIcon size={16} />}
                  onClick={() => onScreenshotWhatsAppClick?.()}
                >
                  Send Payment Screenshot on WhatsApp
                </ButtonLink>
              </div>

              {onScreenshotConfirmedChange ? (
                <label htmlFor={screenshotCheckId} className={styles.ackLabel}>
                  <input
                    id={screenshotCheckId}
                    type="checkbox"
                    disabled={disabled}
                    checked={Boolean(screenshotConfirmed)}
                    onChange={(event) =>
                      onScreenshotConfirmedChange(event.target.checked)
                    }
                    className={styles.ackCheckbox}
                  />
                  <span className={styles.ackText}>
                    I have paid ₹{feeInr} via UPI and shared (or am sharing) my
                    payment screenshot on WhatsApp.
                  </span>
                </label>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {onBookInternational || internationalWhatsAppUrl ? (
        <div className={styles.internationalRow}>
          <span className={styles.internationalIcon} aria-hidden="true">
            <GlobeIcon size={15} />
          </span>
          {onBookInternational ? (
            <button
              type="button"
              className={styles.internationalLink}
              disabled={disabled || internationalLoading}
              onClick={onBookInternational}
            >
              {internationalLoading
                ? "Reserving slot for International Transfer..."
                : "Consulting from outside India? Book via International Transfer on WhatsApp"}
            </button>
          ) : (
            <a
              href={internationalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.internationalLink}
              onClick={() =>
                trackWhatsAppClick("upi_payment_card_international")
              }
            >
              Consulting from outside India? Book via International Transfer on
              WhatsApp
            </a>
          )}
        </div>
      ) : null}
    </div>
  );
}

/** Backward-compatible alias for `UpiQrPaymentCard`. */
export const UPIPaymentCard = UpiQrPaymentCard;

export default UpiQrPaymentCard;
