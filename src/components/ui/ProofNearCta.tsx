/**
 * Homeokriti UI — ProofNearCta Social Proof Molecule
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Compact trust molecule placed immediately adjacent (12px–16px) to primary
 * conversion CTAs across the Homepage Hero, Condition Detail pages, and
 * BookingModal. Combines a frosted PrivacyAvatar + patient initials badge,
 * verified 4.9★ patient review pill, and a concise 1–2 line recovery quote
 * dynamically matched to the active condition or top featured recovery story.
 */
import { CheckCircleIcon, ShieldCheckIcon } from "@/components/icons";
import type { DiseaseCondition } from "@/data/diseaseTypes";
import {
  PATIENT_STORIES,
  getFeaturedTestimonialForDisease,
  type PatientTestimonial,
} from "@/data/testimonials";
import { cn } from "@/lib/cn";
import { PrivacyAvatar } from "./PrivacyAvatar";
import styles from "./ProofNearCta.module.scss";

export interface ProofNearCtaProps {
  /** Pre-resolved patient testimonial (e.g. from server-side Sanity/fallback lookup). */
  story?: PatientTestimonial;
  /** Optional disease metadata to dynamically match a relevant category story. */
  disease?: Pick<
    DiseaseCondition,
    "slug" | "pillar" | "category" | "testimonialCategory"
  >;
  /** Optional concise quote override. */
  quote?: string;
  /** Compact density for drawer footers and sticky sidebars. */
  compact?: boolean;
  className?: string;
}

function resolveStory(
  story?: PatientTestimonial,
  disease?: ProofNearCtaProps["disease"],
): PatientTestimonial {
  if (story) return story;
  if (disease) return getFeaturedTestimonialForDisease(disease);
  return (
    PATIENT_STORIES.find((item) => item.featuredSpotlight) ?? PATIENT_STORIES[0]
  );
}

export function ProofNearCta({
  story,
  disease,
  quote,
  compact = false,
  className,
}: ProofNearCtaProps) {
  const resolvedStory = resolveStory(story, disease);
  const resolvedQuote = quote?.trim() || resolvedStory.story;

  return (
    <aside
      aria-label="Verified patient recovery proof"
      className={cn(styles.card, compact && styles.compact, className)}
    >
      <div className={styles.topRow}>
        <div className={styles.identityCluster}>
          <PrivacyAvatar
            src={resolvedStory.avatarSrc}
            alt={resolvedStory.avatarAlt}
            initials={resolvedStory.initials}
            blurred
            size="sm"
            showPrivacyBadge={false}
          />
          <div className={styles.patientBadge}>
            <span className={styles.initialsChip}>{resolvedStory.initials}</span>
            <span className={styles.patientLabel}>
              {resolvedStory.patientLabel}
            </span>
          </div>
        </div>

        <span className={styles.ratingPill}>
          <span className={styles.ratingIcon} aria-hidden="true">
            <ShieldCheckIcon size={12} />
          </span>
          <span>4.9★ Verified Patient Reviews</span>
        </span>
      </div>

      <blockquote className={styles.quote} title={resolvedQuote}>
        &ldquo;{resolvedQuote}&rdquo;
      </blockquote>

      {!compact ? (
        <div className={styles.outcomeRow}>
          <CheckCircleIcon size={12} />
          <span>{resolvedStory.outcomeSummary}</span>
        </div>
      ) : null}
    </aside>
  );
}

export default ProofNearCta;
