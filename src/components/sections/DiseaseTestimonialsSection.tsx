/**
 * Homeokriti Sections — Privacy-First Disease Testimonials Organism
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useMemo, useState } from "react";
import { ClockIcon, LockIcon, ShieldCheckIcon } from "@/components/icons";
import {
  AlertBanner,
  Badge,
  BotanicalBackdrop,
  PrivacyAvatar,
  RatingStars,
  Reveal,
  Tabs,
  type TabItem,
} from "@/components/ui";
import {
  PATIENT_STORIES,
  TESTIMONIAL_CATEGORIES,
  type TestimonialCategory,
} from "@/data/testimonials";
import { cn } from "@/lib/cn";
import styles from "./DiseaseTestimonialsSection.module.scss";

export type { TestimonialCategory };

export type TestimonialsSurfaceMode = "default" | "inverse";

export interface DiseaseTestimonialsSectionProps {
  /** Renders on a deep forest-emerald inverse canvas when set to "inverse". */
  surface?: TestimonialsSurfaceMode;
  /** Renders full-width inverse band with inner container when true. */
  fullBleed?: boolean;
  className?: string;
}

export function DiseaseTestimonialsSection({
  surface = "default",
  fullBleed = false,
  className,
}: DiseaseTestimonialsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<TestimonialCategory>("All Stories");
  const isInverse = surface === "inverse";

  const tabItems: readonly TabItem[] = useMemo(
    () =>
      TESTIMONIAL_CATEGORIES.map((category) => {
        const count =
          category === "All Stories"
            ? PATIENT_STORIES.length
            : PATIENT_STORIES.filter((s) => s.category === category).length;
        return {
          id: category,
          label: category,
          badge: (
            <Badge
              variant={selectedCategory === category ? "brand" : "info"}
              size="sm"
            >
              {count}
            </Badge>
          ),
        };
      }),
    [selectedCategory],
  );

  const visibleStories = useMemo(() => {
    if (selectedCategory === "All Stories") return PATIENT_STORIES;
    return PATIENT_STORIES.filter(
      (story) => story.category === selectedCategory,
    );
  }, [selectedCategory]);

  return (
    <Reveal>
      <section
        aria-labelledby="testimonials-heading"
        className={cn(
          styles.section,
          isInverse && styles.sectionInverse,
          isInverse && (fullBleed ? styles.fullBleed : styles.containedInverse),
          className,
        )}
      >
        {isInverse ? <BotanicalBackdrop variant="inverse-filigree" /> : null}

        <div className={cn(styles.inner, fullBleed && styles.fullBleedInner)}>
          <header className={styles.header}>
            <div className={styles.eyebrowRow}>
              <Badge variant="brand" icon={<ShieldCheckIcon size={14} />}>
                Privacy-First Clinical Outcomes
              </Badge>
              <Badge variant="success" icon={<LockIcon size={14} />}>
                Patient Identity Protected
              </Badge>
            </div>
            <h2 id="testimonials-heading" className={styles.title}>
              Verified Patient Recovery Stories
            </h2>
            <p className={styles.subtitle}>
              Authentic constitutional care journeys filtered by condition.
              Every patient portrait is frosted behind multi-layer blur and
              names are abbreviated to protect medical confidentiality.
            </p>
          </header>

          <Tabs
            items={tabItems}
            variant="pill"
            activeId={selectedCategory}
            onChange={(id) => setSelectedCategory(id as TestimonialCategory)}
            ariaLabel="Filter recovery stories by condition"
          />

          <div className={styles.grid}>
            {visibleStories.map((story, index) => (
              <Reveal key={story.id} delay={index * 80}>
                <article className={styles.storyCard}>
                  <div className={styles.cardTop}>
                    <PrivacyAvatar
                      src={story.avatarSrc}
                      alt={story.avatarAlt}
                      initials={story.initials}
                      blurred
                      size="lg"
                    />

                    <div className={styles.patientInfo}>
                      <h3 className={styles.patientLabel}>
                        {story.patientLabel}
                      </h3>
                      <div className={styles.badgeRow}>
                        <Badge
                          variant="info"
                          size="sm"
                          icon={<LockIcon size={12} />}
                        >
                          Patient Identity Protected
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className={styles.quote}>&ldquo;{story.story}&rdquo;</p>

                  <div className={styles.cardFooter}>
                    <RatingStars rating={story.rating} verified />

                    <div className={styles.outcomeRow}>
                      <span className={styles.outcomeText}>
                        {story.outcomeSummary}
                      </span>
                      <Badge
                        variant="accent"
                        size="sm"
                        icon={<ClockIcon size={12} />}
                      >
                        {story.durationPill}
                      </Badge>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <AlertBanner
            variant="info"
            title="Medical Confidentiality Standard"
          >
            Patient photos are automatically blurred using frosted glass
            protection and clinical details are shared with explicit consent.
            Individual healing timelines vary based on chronicity and lifestyle.
          </AlertBanner>
        </div>
      </section>
    </Reveal>
  );
}

export default DiseaseTestimonialsSection;
