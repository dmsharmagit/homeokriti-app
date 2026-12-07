/**
 * Homeokriti Sections — Mobile Sticky Conversion Bar
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { CalendarIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { cn } from "@/lib/cn";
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
  whatsAppHref = CLINIC_CONFIG.whatsAppHref,
  className,
}: MobileStickyBarProps) {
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

      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.actionSlot}
      >
        <Button
          variant="outline"
          size="md"
          fullWidth
          leadingIcon={<WhatsAppIcon size={16} />}
        >
          WhatsApp
        </Button>
      </a>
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
