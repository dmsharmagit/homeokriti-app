/**
 * Homeokriti UI — Reusable Condition Card Organism
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Shared across /, /treatments, /treatments/[slug] related conditions, and
 * /design-system so every condition preview renders identical typography,
 * category/care badges, resilient photography, subtle botanical hover accents,
 * stagger entrance timing, SPA navigation, and instant 4-step consultation
 * drawer pre-selection without page reloads.
 */
"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  LeafIcon,
} from "@/components/icons";
import { Badge, Button, Card } from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import {
  badgeVariantForCareType,
  type DiseaseCondition,
} from "@/data/diseaseTypes";
import { cn } from "@/lib/cn";

export interface ConditionCardProps {
  disease: DiseaseCondition;
  /** Shows estimated healing timeline inside footer. */
  showTimeline?: boolean;
  /** Renders top category photograph (defaults to true). */
  showImage?: boolean;
  /** Renders quick "Book" button opening global 4-step booking drawer. */
  showBookAction?: boolean;
  /** Optional stagger sequence index for directory entrance animations. */
  staggerIndex?: number;
  /** Optional click handler override for standalone previews. */
  onBookCondition?: (slug: string) => void;
  className?: string;
}

export function ConditionCard({
  disease,
  showTimeline = true,
  showImage = true,
  showBookAction = true,
  staggerIndex,
  onBookCondition,
  className,
}: ConditionCardProps) {
  const booking = useOptionalBooking();

  const handleBookClick = () => {
    if (onBookCondition) {
      onBookCondition(disease.slug);
      return;
    }
    booking?.openBookingModal(disease.slug);
  };

  const staggerStyle =
    typeof staggerIndex === "number"
      ? ({ "--stagger-index": staggerIndex } as CSSProperties)
      : undefined;

  return (
    <Card
      hoverable
      style={staggerStyle}
      className={cn(
        "hk-condition-card-shell",
        typeof staggerIndex === "number" && "hk-condition-card-staggered",
        className,
      )}
      image={
        showImage
          ? {
              src: disease.imageUrl,
              alt: disease.imageAlt,
              aspectRatio: "16/9",
              overlayBadge: (
                <Badge variant="brand" size="sm">
                  {disease.category}
                </Badge>
              ),
            }
          : undefined
      }
      eyebrow={disease.pillar}
      badge={
        <Badge variant={badgeVariantForCareType(disease.careType)} size="sm">
          {disease.careType}
        </Badge>
      }
      footer={
        <div className="hk-condition-footer">
          {showTimeline ? (
            <span className="hk-condition-timeline">
              <ClockIcon size={12} />
              <span>{disease.estimatedTimeline}</span>
            </span>
          ) : (
            <Link
              href={`/treatments/${disease.slug}`}
              className="hk-condition-meta-link"
            >
              <span>Read Condition Guide</span>
              <ArrowRightIcon size={14} />
            </Link>
          )}

          {showBookAction ? (
            <div className="hk-eyebrow-row">
              {showTimeline ? (
                <Link
                  href={`/treatments/${disease.slug}`}
                  className="hk-condition-meta-link"
                >
                  <span>Full Guide</span>
                  <ArrowRightIcon size={14} />
                </Link>
              ) : null}
              <Button
                variant="outline"
                size="sm"
                leadingIcon={<CalendarIcon size={14} />}
                onClick={handleBookClick}
              >
                Book
              </Button>
            </div>
          ) : (
            <Link
              href={`/treatments/${disease.slug}`}
              className="hk-condition-meta-link"
            >
              <span>Read Guide</span>
              <ArrowRightIcon size={14} />
            </Link>
          )}
        </div>
      }
    >
      <span className="hk-condition-botanical-accent" aria-hidden="true">
        <LeafIcon size={44} />
      </span>

      <Link
        href={`/treatments/${disease.slug}`}
        className="hk-condition-card-link"
      >
        <h3 className="hk-card-title">{disease.name}</h3>
        <p className="hk-condition-summary">{disease.shortSummary}</p>
      </Link>
    </Card>
  );
}

export default ConditionCard;
