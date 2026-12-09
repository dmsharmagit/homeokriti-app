/**
 * Homeokriti Sections — Mobile Sticky Conversion Bar
 * Author: Mohit Sharma
 * Date: 2026-12-09
 */
"use client";

import { CalendarIcon, WhatsAppIcon } from "@/components/icons";
import { Button, ButtonLink } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./MobileStickyBar.module.scss";

export interface MobileStickyBarProps {
  /** Renders inside an inline phone-width frame for /design-system previewing. */
  preview?: boolean;
  onBookClick?: () => void;
  whatsAppHref?: string;
  className?: string;
}

export function MobileStickyBar({
  preview = false,
  onBookClick,
  whatsAppHref,
  className,
}: MobileStickyBarProps) {
  const resolvedWhatsAppHref =
    whatsAppHref && whatsAppHref !== CLINIC_CONFIG.whatsAppHref
      ? whatsAppHref
      : buildGeneralWhatsAppUrl();

  const barContent = (
    <div
      role="region"
      aria-label="Quick appointment actions"
      className={cn(styles.bar, !preview && styles.fixedViewport, className)}
    >
      <div className={styles.actionSlot}>
        <Button
          variant="primary"
          size="md"
          fullWidth
          leadingIcon={<CalendarIcon size={16} />}
          onClick={onBookClick}
        >
          Book Visit
        </Button>
      </div>

      <div className={styles.actionSlot}>
        <ButtonLink
          href={resolvedWhatsAppHref}
          external
          variant="outline"
          size="md"
          fullWidth
          leadingIcon={<WhatsAppIcon size={16} />}
          onClick={() => trackWhatsAppClick("mobile_sticky_bar")}
        >
          WhatsApp
        </ButtonLink>
      </div>
    </div>
  );

  if (!preview) {
    return barContent;
  }

  return (
    <div className={styles.previewFrame}>
      <div className={styles.previewHeader}>
        <span>Mobile Sticky Bar Preview (375px)</span>
        <span>Fixed Bottom on &lt; 768px</span>
      </div>
      <div className={styles.previewScreen}>
        Scroll-persistent conversion bar keeping consultation booking and
        WhatsApp care within thumb reach on mobile viewports.
      </div>
      {barContent}
    </div>
  );
}

export default MobileStickyBar;
