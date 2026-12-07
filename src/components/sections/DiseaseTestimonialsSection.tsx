/**
 * Homeokriti Sections — Bespoke Editorial Disease Testimonials Showcase
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  CheckCircleIcon,
  ClockIcon,
  LockIcon,
  QuoteIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "@/components/icons";
import {
  AlertBanner,
  Badge,
  BotanicalBackdrop,
  PrivacyAvatar,
  RatingStars,
  Reveal,
} from "@/components/ui";
import {
  PATIENT_STORIES,
  TESTIMONIAL_CATEGORIES,
  matchesShowcaseCategory,
  type PatientTestimonial,
  type ShowcaseTestimonialCategory,
  type TestimonialCategory,
} from "@/data/testimonials";
import { cn } from "@/lib/cn";
import styles from "./DiseaseTestimonialsSection.module.scss";

export type { ShowcaseTestimonialCategory, TestimonialCategory };

export type TestimonialsSurfaceMode = "default" | "inverse";

export interface DiseaseTestimonialsSectionProps {
  /** Optional verified testimonials list from Sanity/fallback contentService. */
  stories?: readonly PatientTestimonial[];
  /** Renders on a deep forest-emerald inverse canvas when set to "inverse". */
  surface?: TestimonialsSurfaceMode;
  /** Renders full-width inverse band with inner container when true. */
  fullBleed?: boolean;
  className?: string;
}

export function DiseaseTestimonialsSection({
  stories = PATIENT_STORIES,
  surface = "default",
  fullBleed = false,
  className,
}: DiseaseTestimonialsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ShowcaseTestimonialCategory>("All Stories");
  const isInverse = surface === "inverse";
  const baseId = useId();
  const railRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorReady, setIndicatorReady] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ShowcaseTestimonialCategory, number>;
    for (const category of TESTIMONIAL_CATEGORIES) {
      counts[category] = stories.filter((story) =>
        matchesShowcaseCategory(story, category),
      ).length;
    }
    return counts;
  }, [stories]);

  const { spotlightStory, gridStories } = useMemo(() => {
    const matching = stories.filter((story) =>
      matchesShowcaseCategory(story, selectedCategory),
    );
    const featured =
      matching.find((story) => story.featuredSpotlight) ??
      matching[0] ??
      stories[0] ??
      PATIENT_STORIES[0];
    const remaining = matching.filter((story) => story.id !== featured.id);
    return {
      spotlightStory: featured,
      gridStories: remaining,
    };
  }, [selectedCategory, stories]);

  const updatePillIndicator = useCallback(() => {
    const activeButton = pillRefs.current[selectedCategory];
    const indicator = indicatorRef.current;
    if (!activeButton || !indicator) return;
    indicator.style.setProperty(
      "--pill-width",
      `${activeButton.offsetWidth}px`,
    );
    indicator.style.setProperty("--pill-left", `${activeButton.offsetLeft}px`);
    setIndicatorReady(true);
  }, [selectedCategory]);

  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(updatePillIndicator);
    return () => window.cancelAnimationFrame(raf);
  }, [updatePillIndicator]);

  useEffect(() => {
    const railNode = railRef.current;
    if (!railNode || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => updatePillIndicator());
    observer.observe(railNode);
    return () => observer.disconnect();
  }, [updatePillIndicator]);

  const handlePillKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const total = TESTIMONIAL_CATEGORIES.length;
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % total;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + total) % total;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const targetCategory = TESTIMONIAL_CATEGORIES[nextIndex];
    if (!targetCategory) return;
    setSelectedCategory(targetCategory);
    pillRefs.current[targetCategory]?.focus();
  };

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
            <div className={styles.headerText}>
              <div className={styles.eyebrowRow}>
                <Badge
                  variant={isInverse ? "gold" : "brand"}
                  icon={<ShieldCheckIcon size={14} />}
                >
                  Privacy-First Clinical Outcomes
                </Badge>
                <Badge variant="info" icon={<LockIcon size={14} />}>
                  Identity Protected
                </Badge>
              </div>
              <h2 id="testimonials-heading" className={styles.title}>
                Verified Patient Recovery Stories
              </h2>
              <p className={styles.subtitle}>
                Authentic constitutional care journeys organized by clinical
                focus. Every patient portrait is frosted behind multi-layer blur
                and initials are abbreviated to uphold medical confidentiality.
              </p>
            </div>
          </header>

          {/* Animated Spring Filter Pills */}
          <div
            className={cn(
              styles.pillBarWrap,
              isInverse && styles.pillBarWrapInverse,
            )}
          >
            <div
              ref={railRef}
              role="tablist"
              aria-label="Filter patient recovery stories by clinical specialty"
              className={styles.pillRail}
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className={cn(
                  styles.pillIndicator,
                  isInverse && styles.pillIndicatorInverse,
                  indicatorReady && styles.pillIndicatorReady,
                )}
              />

              {TESTIMONIAL_CATEGORIES.map((category, index) => {
                const isSelected = category === selectedCategory;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      pillRefs.current[category] = el;
                    }}
                    id={`${baseId}-pill-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`${baseId}-stories-panel`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedCategory(category)}
                    onKeyDown={(event) => handlePillKeyDown(event, index)}
                    className={cn(
                      styles.pillButton,
                      isInverse && styles.pillButtonInverse,
                      isSelected && styles.pillButtonActive,
                      isSelected && isInverse && styles.pillButtonActiveInverse,
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        styles.pillCount,
                        isSelected && styles.pillCountActive,
                        isInverse && styles.pillCountInverse,
                      )}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`${baseId}-stories-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-pill-${TESTIMONIAL_CATEGORIES.indexOf(
              selectedCategory,
            )}`}
            key={selectedCategory}
            className={styles.showcasePanel}
          >
            {/* Highlighted Recovery Spotlight Card */}
            <article className={styles.spotlightCard}>
              <BotanicalBackdrop
                variant="botanical-watermark"
                intensity="subtle"
              />
              <span className={styles.spotlightQuoteBackdrop} aria-hidden="true">
                <QuoteIcon size={88} />
              </span>

              <div className={styles.spotlightGrid}>
                <div className={styles.spotlightIdentityCol}>
                  <div className={styles.spotlightIdentityTop}>
                    <PrivacyAvatar
                      src={spotlightStory.avatarSrc}
                      alt={spotlightStory.avatarAlt}
                      initials={spotlightStory.initials}
                      blurred
                      size="xl"
                    />
                    <div className={styles.spotlightMeta}>
                      <span className={styles.spotlightEyebrow}>
                        <SparklesIcon size={14} />
                        <span>Highlighted Recovery Spotlight</span>
                      </span>
                      <h3 className={styles.spotlightPatientLabel}>
                        {spotlightStory.patientLabel}
                      </h3>
                      <div className={styles.badgeRow}>
                        <Badge
                          variant="info"
                          size="sm"
                          icon={<ShieldCheckIcon size={12} />}
                        >
                          Identity Protected
                        </Badge>
                        <Badge variant="accent" size="sm">
                          {spotlightStory.showcaseCategory}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className={styles.milestoneStrip}>
                    <span className={styles.milestoneIcon} aria-hidden="true">
                      <ClockIcon size={16} />
                    </span>
                    <span className={styles.milestoneText}>
                      {spotlightStory.milestonePill}
                    </span>
                  </div>

                  <div className={styles.spotlightRatingRow}>
                    <RatingStars
                      rating={spotlightStory.rating}
                      size="md"
                      showValue
                      verified
                      verifiedLabel="Verified Clinical Outcome"
                    />
                  </div>
                </div>

                <div className={styles.spotlightQuoteCol}>
                  <span className={styles.editorialQuoteMark} aria-hidden="true">
                    <QuoteIcon size={28} />
                  </span>

                  <blockquote className={styles.spotlightQuote}>
                    &ldquo;{spotlightStory.story}&rdquo;
                  </blockquote>

                  <div className={styles.spotlightOutcomeBar}>
                    <span className={styles.outcomeCheckIcon} aria-hidden="true">
                      <CheckCircleIcon size={18} />
                    </span>
                    <div>
                      <p className={styles.outcomeCaption}>
                        Verified Clinical Milestone
                      </p>
                      <p className={styles.spotlightOutcomeText}>
                        {spotlightStory.outcomeSummary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Staggered 2-Column Verified Stories Grid */}
            {gridStories.length > 0 ? (
              <div className={styles.staggeredGrid}>
                {gridStories.map((story, index) => (
                  <article
                    key={story.id}
                    style={{ "--stagger-index": index } as CSSProperties}
                    className={cn(
                      styles.storyCard,
                      index % 2 === 1 && styles.storyCardStaggered,
                    )}
                  >
                    <div className={styles.storyCardTop}>
                      <PrivacyAvatar
                        src={story.avatarSrc}
                        alt={story.avatarAlt}
                        initials={story.initials}
                        blurred
                        size="lg"
                      />

                      <div className={styles.patientInfo}>
                        <div className={styles.storyHeaderLine}>
                          <h3 className={styles.patientLabel}>
                            {story.patientLabel}
                          </h3>
                          <span
                            className={styles.cardQuoteGlyph}
                            aria-hidden="true"
                          >
                            <QuoteIcon size={18} />
                          </span>
                        </div>

                        <div className={styles.badgeRow}>
                          <Badge
                            variant="info"
                            size="sm"
                            icon={<ShieldCheckIcon size={12} />}
                          >
                            Identity Protected
                          </Badge>
                          <Badge
                            variant="brand"
                            size="sm"
                            icon={<ClockIcon size={12} />}
                          >
                            {story.milestonePill}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <p className={styles.quote}>&ldquo;{story.story}&rdquo;</p>

                    <div className={styles.cardFooter}>
                      <RatingStars rating={story.rating} verified size="sm" />
                      <div className={styles.outcomeRow}>
                        <span className={styles.outcomeText}>
                          <CheckCircleIcon size={14} />
                          <span>{story.outcomeSummary}</span>
                        </span>
                        <Badge variant="accent" size="sm">
                          {story.showcaseCategory}
                        </Badge>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : null}
          </div>

          <AlertBanner variant="info" title="Medical Confidentiality Standard">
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
