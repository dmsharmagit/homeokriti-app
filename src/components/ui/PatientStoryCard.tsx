/**
 * Homeokriti UI — Reusable Privacy-First Patient Story Card
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * Shared across DiseaseTestimonialsSection, /treatments/[slug], and
 * /design-system to keep confidentiality badges, frosted PrivacyAvatar,
 * outcomes, and duration indicators consistent everywhere.
 */
import { ClockIcon, LockIcon } from "@/components/icons";
import { Badge, PrivacyAvatar, RatingStars } from "@/components/ui";
import type { PatientTestimonial } from "@/data/testimonials";
import { cn } from "@/lib/cn";

export interface PatientStoryCardProps {
  story: PatientTestimonial;
  /** Displays secondary protective badge beneath patient label. */
  showIdentityBadge?: boolean;
  className?: string;
}

export function PatientStoryCard({
  story,
  showIdentityBadge = true,
  className,
}: PatientStoryCardProps) {
  return (
    <article className={cn("hk-patient-story-card", className)}>
      <div className="hk-patient-story-top">
        <PrivacyAvatar
          src={story.avatarSrc}
          alt={story.avatarAlt}
          initials={story.initials}
          blurred
          size="lg"
        />

        <div className="hk-patient-story-meta">
          <h3 className="hk-patient-story-label">{story.patientLabel}</h3>
          {showIdentityBadge ? (
            <div className="hk-eyebrow-row">
              <Badge variant="info" size="sm" icon={<LockIcon size={12} />}>
                Patient Identity Protected
              </Badge>
            </div>
          ) : (
            <RatingStars rating={story.rating} verified size="sm" />
          )}
        </div>
      </div>

      <p className="hk-patient-story-quote">&ldquo;{story.story}&rdquo;</p>

      <div className="hk-patient-story-footer">
        {showIdentityBadge ? <RatingStars rating={story.rating} verified /> : null}
        <span className="hk-patient-story-outcome">{story.outcomeSummary}</span>
        <Badge variant="accent" size="sm" icon={<ClockIcon size={12} />}>
          {story.durationPill}
        </Badge>
      </div>
    </article>
  );
}

export default PatientStoryCard;
