/**
 * Homeokriti Sections — Interactive Animated Condition Journey Organism
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Delivers a sticky chapter-guided storytelling flow across:
 *   01. What & Why (Root Causes)
 *   02. Why Homeopathy Works
 *   03. Homeokriti's Unique Solution (3-Phase Roadmap)
 *   04. Patient Stories & FAQs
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
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  ActivityIcon,
  AlertCircleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  LayersIcon,
  LeafIcon,
  LockIcon,
  QuoteIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StethoscopeIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  Accordion,
  AlertBanner,
  Badge,
  BotanicalBackdrop,
  Button,
  ButtonLink,
  ClinicalImage,
  PrivacyAvatar,
  ProofNearCta,
  RatingStars,
  Reveal,
  type AccordionItem,
} from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import {
  badgeVariantForCareType,
  type DiseaseCondition,
  type DiseasePillar,
} from "@/data/diseaseTypes";
import type { PatientTestimonial } from "@/data/testimonials";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { buildConditionWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./DiseaseJourneyView.module.scss";

type ChapterId =
  | "what-why"
  | "why-homeopathy"
  | "homeokriti-solution"
  | "stories-faqs";

interface ChapterMeta {
  id: ChapterId;
  shortLabel: string;
  label: string;
}

const CHAPTERS: readonly ChapterMeta[] = [
  {
    id: "what-why",
    shortLabel: "01. What & Why",
    label: "01. What & Why (Root Causes)",
  },
  {
    id: "why-homeopathy",
    shortLabel: "02. Why Homeopathy",
    label: "02. Why Homeopathy Works",
  },
  {
    id: "homeokriti-solution",
    shortLabel: "03. Unique Solution",
    label: "03. Homeokriti's Unique Solution",
  },
  {
    id: "stories-faqs",
    shortLabel: "04. Stories & FAQs",
    label: "04. Patient Stories & FAQs",
  },
];

interface RootCauseFactor {
  title: string;
  detail: string;
  badge: string;
  icon: ReactNode;
}

function getRootCauseFactors(disease: DiseaseCondition): RootCauseFactor[] {
  const pillarFactors: Record<DiseasePillar, RootCauseFactor[]> = {
    "Critical & Supportive Care": [
      {
        title: "Systemic & Cellular Load",
        detail: `Maps how ${disease.name.toLowerCase()} affects daily energy, circulation, and organ resilience alongside existing lab trends.`,
        badge: "Core Terrain",
        icon: <ActivityIcon size={18} />,
      },
      {
        title: "Medication & Co-Management Safety",
        detail:
          "Reviews every ongoing specialist tablet or infusion so gentle dilutions complement without chemical overlap.",
        badge: "Zero Interaction",
        icon: <ShieldCheckIcon size={18} />,
      },
      {
        title: "Autonomic Stress & Sleep Triggers",
        detail:
          "Addresses nervous tension, poor sleep architecture, and cortisol surges that amplify inflammatory discomfort.",
        badge: "Nerve Balance",
        icon: <ClockIcon size={18} />,
      },
      {
        title: "Constitutional Vitality & Assimilation",
        detail:
          "Supports appetite, hydration, and tissue recovery capacity rather than chasing isolated daily fluctuations.",
        badge: "Whole-Person Care",
        icon: <LeafIcon size={18} />,
      },
    ],
    "Growth, Weight & Sports": [
      {
        title: "Digestive Assimilation & Nutrient Signaling",
        detail: `Evaluates gut absorption, enzyme rhythm, and appetite consistency driving ${disease.name.toLowerCase()} outcomes.`,
        badge: "Metabolic Base",
        icon: <ActivityIcon size={18} />,
      },
      {
        title: "Endocrine & Tissue Recovery Rhythm",
        detail:
          "Examines thyroid, insulin, sleep-hormone pulses, and muscular recovery windows without synthetic stimulants.",
        badge: "100% Dope-Free",
        icon: <ShieldCheckIcon size={18} />,
      },
      {
        title: "Training Load & Micro-Strain Patterns",
        detail:
          "Identifies repetitive stress, thermal modalities, and recovery gaps affecting tendons, joints, or stamina.",
        badge: "Biomechanics",
        icon: <ClockIcon size={18} />,
      },
      {
        title: "Hereditary Build & Constitutional Setpoint",
        detail:
          "Tailors dilutions and clean whole-food pacing to your genetic body frame rather than crash routines.",
        badge: "Sustainable Plan",
        icon: <LeafIcon size={18} />,
      },
    ],
    "Skin & Hair": [
      {
        title: "Internal Immune & Inflammatory Terrain",
        detail: `Looks beneath visible lesions in ${disease.name.toLowerCase()} to calm hyper-reactive immune signaling from within.`,
        badge: "Internal Origin",
        icon: <ActivityIcon size={18} />,
      },
      {
        title: "Barrier Sensitivity & Steroid Rebound",
        detail:
          "Addresses skin or scalp thinning and rebound flares triggered by repeated suppressive creams or washes.",
        badge: "Steroid-Free",
        icon: <ShieldCheckIcon size={18} />,
      },
      {
        title: "Gut-Skin & Hormonal Axis",
        detail:
          "Connects digestive sluggishness, cycle shifts, and cortisol stress spikes directly with flare cycles.",
        badge: "Axis Mapping",
        icon: <StethoscopeIcon size={18} />,
      },
      {
        title: "Thermal, Weather & Friction Modalities",
        detail:
          "Matches remedy choice to exact warmth, cold, sweat, or seasonal triggers unique to your flare pattern.",
        badge: "Precision Match",
        icon: <LeafIcon size={18} />,
      },
    ],
    "Women & Child": [
      {
        title: "Neuro-Endocrine & Cycle Rhythm",
        detail: `Maps hormonal feedback, emotional stressors, and developmental stages behind ${disease.name.toLowerCase()}.`,
        badge: "Hormone Harmony",
        icon: <ActivityIcon size={18} />,
      },
      {
        title: "Gentle Family & Pediatric Safety",
        detail:
          "Formulates sweet, non-sedating micro-dilutions gentle enough for children, teens, and sensitive phases.",
        badge: "Non-Habit Forming",
        icon: <ShieldCheckIcon size={18} />,
      },
      {
        title: "Immune Maturation & Nutritional Stores",
        detail:
          "Reviews iron, vitamin D, thyroid panels, and recurrent throat or pelvic sensitivity patterns.",
        badge: "Lab-Informed",
        icon: <BookOpenIcon size={18} />,
      },
      {
        title: "Sleep Quality & Emotional Resilience",
        detail:
          "Integrates mental workload, school/work pressure, and sleep regularity into individualized case selection.",
        badge: "Constitutional Care",
        icon: <LeafIcon size={18} />,
      },
    ],
    "Chronic Care": [
      {
        title: "Deep Miasmatic Predisposition",
        detail: `Investigates why ${disease.name.toLowerCase()} recurs over months or years instead of resolving cleanly after acute episodes.`,
        badge: "Root Susceptibility",
        icon: <StethoscopeIcon size={18} />,
      },
      {
        title: "Thermal & Environmental Modalities",
        detail:
          "Pinpoints exact weather shifts, time-of-day peaks, food triggers, and posture factors driving flares.",
        badge: "Individualized",
        icon: <ActivityIcon size={18} />,
      },
      {
        title: "Stress, Sleep & Gut-Immune Feedback",
        detail:
          "Evaluates how nervous exhaustion and digestive absorption heighten mucosal, joint, or vascular reactivity.",
        badge: "Systemic Link",
        icon: <ClockIcon size={18} />,
      },
      {
        title: "Non-Suppressive Safe Co-Care",
        detail:
          "Supports lasting physiological calm without lifelong dependency on sedating painkillers or steroids.",
        badge: "Zero Dependency",
        icon: <ShieldCheckIcon size={18} />,
      },
    ],
  };

  return pillarFactors[disease.pillar];
}

interface SolutionPhase {
  step: number;
  code: string;
  title: string;
  shortTitle: string;
  windowBadge: string;
  headline: string;
  summary: string;
  deliverables: string[];
}

function buildSolutionPhases(disease: DiseaseCondition): SolutionPhase[] {
  return [
    {
      step: 1,
      code: "Phase 1",
      title: "Phase 1: Constitutional Profiling & Flare-Up Stabilization",
      shortTitle: "Profiling & Stabilization",
      windowBadge: "Weeks 1–4 • 45–60 Min Intake",
      headline: `Mapping your complete ${disease.name} trigger portrait`,
      summary: `Dr. Kritika Sharma conducts an unhurried 45–60 minute constitutional intake—evaluating your active symptoms alongside sleep quality, thermal sensitivity, emotional stressors, family history, and existing lab reports to initiate gentle flare-up stabilization.`,
      deliverables: [
        "Detailed review of medical history, current medications, and diagnostic labs",
        "Individualized single-remedy potency selection with clear sublingual instructions",
        "Calm stabilization of immediate acute flare discomfort without steroids",
      ],
    },
    {
      step: 2,
      code: "Phase 2",
      title: "Phase 2: Deep Miasmatic & Root-Cause Correction",
      shortTitle: "Root-Cause Correction",
      windowBadge: `Clinical Arc • ${disease.pillar}`,
      headline: `Recalibrating internal reactivity (${disease.estimatedTimeline})`,
      summary: `As surface flare intensity recedes, follow-up reviews every 3–4 weeks fine-tune potency and dosing cadence to resolve deep miasmatic and systemic triggers—steadying immune, hormonal, metabolic, or nerve responses from within.`,
      deliverables: [
        "Scheduled potency calibration based on objective symptom & lab improvements",
        `Targeted alignment with ${disease.category.toLowerCase()} diet & lifestyle pacing`,
        "Respectful co-management alongside any ongoing specialist prescriptions",
      ],
    },
    {
      step: 3,
      code: "Phase 3",
      title: "Phase 3: Long-Term Immunity & Relapse Prevention",
      shortTitle: "Relapse Prevention",
      windowBadge: "Consolidation • Taper & Sustain",
      headline: `Sustaining ${disease.name} calm across seasons & stress`,
      summary: `Once recovery milestones stabilize reliably, remedies are tapered methodically—leaving your body's self-regulatory balance resilient against weather shifts, travel, and daily stressors with zero habit-forming dependence.`,
      deliverables: [
        "Gradual medicine tapering plan once flare-free stability holds consistently",
        "Seasonal & preventive lifestyle toolkit tailored to your known triggers",
        "Optional periodic wellness check-ins in-clinic or via pan-India video care",
      ],
    },
  ];
}

const SUPPRESSION_POINTS = [
  "Silences surface redness, pain, or alerts temporarily while leaving root triggers active",
  "Often relies on repeated topical steroids, NSAIDs, or sedating antihistamines",
  "Frequently triggers rebound flare-ups or escalating dosage cycles once paused",
  "Treats everyone with identical condition labels using uniform chemical templates",
] as const;

export interface DiseaseJourneyViewProps {
  disease: DiseaseCondition;
  relatedStory: PatientTestimonial;
  /** Optional click handler override for standalone previews. */
  onBookCondition?: (slug: string) => void;
  /** Disables sticky jump-bar positioning when previewed inside /design-system. */
  preview?: boolean;
  className?: string;
}

export function DiseaseJourneyView({
  disease,
  relatedStory,
  onBookCondition,
  preview = false,
  className,
}: DiseaseJourneyViewProps) {
  const booking = useOptionalBooking();
  const baseId = useId();

  const [activeChapter, setActiveChapter] = useState<ChapterId>("what-why");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [activePhase, setActivePhase] = useState<number>(0);

  const jumpRailRef = useRef<HTMLDivElement>(null);
  const jumpIndicatorRef = useRef<HTMLSpanElement>(null);
  const jumpBtnRefs = useRef<Record<ChapterId, HTMLButtonElement | null>>({
    "what-why": null,
    "why-homeopathy": null,
    "homeokriti-solution": null,
    "stories-faqs": null,
  });
  const [jumpIndicatorReady, setJumpIndicatorReady] = useState(false);

  const sectionRefs = useRef<Record<ChapterId, HTMLElement | null>>({
    "what-why": null,
    "why-homeopathy": null,
    "homeokriti-solution": null,
    "stories-faqs": null,
  });

  const rootCauses = useMemo(() => getRootCauseFactors(disease), [disease]);
  const solutionPhases = useMemo(() => buildSolutionPhases(disease), [disease]);

  const faqItems: AccordionItem[] = useMemo(
    () =>
      disease.faqs.map((faq, index) => ({
        id: `${disease.slug}-faq-${index}`,
        title: faq.question,
        badge: (
          <Badge variant="info" size="sm">
            Clinical FAQ
          </Badge>
        ),
        content: faq.answer,
      })),
    [disease.faqs, disease.slug],
  );

  const constitutionalPoints = useMemo(
    () => [
      `45–60 min case-taking tailored specifically to your ${disease.name} modalities`,
      "100% steroid-free, non-habit-forming sealed dilutions with transparent naming",
      "Calms hyper-reactive internal terrain so flare frequency recedes naturally",
      disease.careType === "Integrative Supportive Care"
        ? "Safe co-management alongside prescribed specialist medicines without interactions"
        : "Designed for steady long-term resilience with structured tapering",
    ],
    [disease.careType, disease.name],
  );

  const updateJumpIndicator = useCallback(() => {
    const activeBtn = jumpBtnRefs.current[activeChapter];
    const indicator = jumpIndicatorRef.current;
    if (!activeBtn || !indicator) return;
    indicator.style.setProperty("--jump-width", `${activeBtn.offsetWidth}px`);
    indicator.style.setProperty("--jump-left", `${activeBtn.offsetLeft}px`);
    setJumpIndicatorReady(true);
  }, [activeChapter]);

  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(updateJumpIndicator);
    return () => window.cancelAnimationFrame(raf);
  }, [updateJumpIndicator]);

  useEffect(() => {
    const railNode = jumpRailRef.current;
    if (!railNode || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => updateJumpIndicator());
    observer.observe(railNode);
    return () => observer.disconnect();
  }, [updateJumpIndicator]);

  useEffect(() => {
    if (preview || typeof IntersectionObserver === "undefined") return;
    const entriesMap = new Map<ChapterId, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("data-chapter") as ChapterId | null;
          if (id) {
            entriesMap.set(id, entry);
          }
        }
        const visible = CHAPTERS.find((chapter) => {
          const entry = entriesMap.get(chapter.id);
          return entry?.isIntersecting;
        });
        if (visible) {
          setActiveChapter(visible.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.05,
      },
    );

    for (const chapter of CHAPTERS) {
      const node = sectionRefs.current[chapter.id];
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, [preview]);

  const handleJumpToChapter = (chapterId: ChapterId) => {
    setActiveChapter(chapterId);
    const targetNode = sectionRefs.current[chapterId];
    if (!targetNode) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    targetNode.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleJumpKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % CHAPTERS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + CHAPTERS.length) % CHAPTERS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = CHAPTERS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const target = CHAPTERS[nextIndex];
    if (!target) return;
    handleJumpToChapter(target.id);
    jumpBtnRefs.current[target.id]?.focus();
  };

  const handleToggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom],
    );
  };

  const handleBook = () => {
    if (onBookCondition) {
      onBookCondition(disease.slug);
      return;
    }
    booking?.openBookingModal(disease.slug);
  };

  const currentPhase = solutionPhases[activePhase] ?? solutionPhases[0];
  const progressPercent = (activePhase / (solutionPhases.length - 1)) * 100;
  const conditionWhatsAppHref = buildConditionWhatsAppUrl(disease.name);

  return (
    <article className={cn(styles.article, className)}>
      {/* Condition Hero Overview */}
      <Reveal>
        <header className={styles.heroCard}>
          <BotanicalBackdrop variant="hero-aura" intensity="subtle" />

          <div className={styles.heroContent}>
            <div className="hk-eyebrow-row">
              <Badge variant="brand" size="sm">
                Letter {disease.letter}
              </Badge>
              <Badge variant="accent" size="sm">
                {disease.pillar}
              </Badge>
              <Badge
                variant={badgeVariantForCareType(disease.careType)}
                size="sm"
                icon={
                  disease.careType === "Integrative Supportive Care" ? (
                    <ShieldCheckIcon size={12} />
                  ) : (
                    <LeafIcon size={12} />
                  )
                }
              >
                {disease.careType}
              </Badge>
            </div>

            <h1 className="hk-page-title">{disease.name}</h1>

            <p className="hk-page-lead">{disease.shortSummary}</p>

            <div className={styles.heroCtaCluster}>
              <div className={styles.heroCtaButtons}>
                <Button
                  variant="primary"
                  size="lg"
                  leadingIcon={<CalendarIcon size={18} />}
                  onClick={handleBook}
                >
                  Book Consultation
                </Button>

                <ButtonLink
                  href={conditionWhatsAppHref}
                  external
                  variant="outline"
                  size="lg"
                  leadingIcon={<WhatsAppIcon size={18} />}
                  trailingIcon={<ExternalLinkIcon size={14} />}
                  onClick={() =>
                    trackWhatsAppClick("condition_hero", disease.name)
                  }
                >
                  Consult on WhatsApp
                </ButtonLink>
              </div>

              <ProofNearCta story={relatedStory} />
            </div>

            <div className={styles.heroImageFrame}>
              <ClinicalImage
                src={disease.imageUrl}
                alt={disease.imageAlt}
                fill
                preload
                sizes="(max-width: 1023px) 100vw, 60vw"
                className={styles.heroImage}
              />
              <span className={styles.imageCornerPill}>
                <LeafIcon size={12} />
                <span>{disease.category} &bull; Steroid-Free Care</span>
              </span>
            </div>

            <div className="hk-timeline-strip">
              <span className="hk-timeline-icon" aria-hidden="true">
                <ClockIcon size={18} />
              </span>
              <div>
                <p className="hk-timeline-label">Estimated Clinical Timeline</p>
                <p className="hk-timeline-text">{disease.estimatedTimeline}</p>
              </div>
            </div>
          </div>
        </header>
      </Reveal>

      {/* Sticky Interactive Chapter Jump Bar */}
      <nav
        aria-label="Condition guide chapters"
        className={cn(styles.jumpBar, !preview && styles.jumpBarSticky)}
      >
        <div ref={jumpRailRef} className={styles.jumpRail}>
          <span
            ref={jumpIndicatorRef}
            aria-hidden="true"
            className={cn(
              styles.jumpIndicator,
              jumpIndicatorReady && styles.jumpIndicatorReady,
            )}
          />

          {CHAPTERS.map((chapter, index) => {
            const isActive = activeChapter === chapter.id;
            return (
              <button
                key={chapter.id}
                ref={(el) => {
                  jumpBtnRefs.current[chapter.id] = el;
                }}
                type="button"
                aria-current={isActive ? "location" : undefined}
                onClick={() => handleJumpToChapter(chapter.id)}
                onKeyDown={(event) => handleJumpKeyDown(event, index)}
                className={cn(
                  styles.jumpButton,
                  isActive && styles.jumpButtonActive,
                )}
              >
                <span className={styles.jumpLabelDesktop}>{chapter.label}</span>
                <span className={styles.jumpLabelMobile}>
                  {chapter.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* SECTION 01 — What It Is & Why It Happens */}
      <Reveal>
        <section
          ref={(el) => {
            sectionRefs.current["what-why"] = el;
          }}
          id={`${baseId}-what-why`}
          data-chapter="what-why"
          aria-labelledby={`${baseId}-what-why-heading`}
          className={styles.chapterCard}
        >
          <div className={styles.chapterHeader}>
            <div className={styles.chapterBadgeRow}>
              <Badge variant="brand" size="sm">
                Chapter 01
              </Badge>
              <Badge variant="info" size="sm">
                What &amp; Why
              </Badge>
            </div>

            <div className="hk-section-header-inline">
              <span className="hk-section-icon-box" aria-hidden="true">
                <ActivityIcon size={20} />
              </span>
              <h2
                id={`${baseId}-what-why-heading`}
                className="hk-section-card-title"
              >
                What It Is &amp; Why It Happens
              </h2>
            </div>
          </div>

          {/* Visual Clinical Summary */}
          <div className={styles.clinicalSummaryBox}>
            <div className={styles.summaryMetaCol}>
              <p className={styles.summaryEyebrow}>Clinical Overview</p>
              <p className={styles.summaryLead}>{disease.shortSummary}</p>
            </div>
            <div className={styles.summaryTagsCol}>
              <div className={styles.summaryFactChip}>
                <span className={styles.factLabel}>Specialty</span>
                <span className={styles.factValue}>{disease.category}</span>
              </div>
              <div className={styles.summaryFactChip}>
                <span className={styles.factLabel}>Clinical Pathway</span>
                <span className={styles.factValue}>{disease.careType}</span>
              </div>
            </div>
          </div>

          {/* Interactive Symptom Pattern Cards */}
          <div className={styles.subBlock}>
            <div className={styles.subBlockHeader}>
              <div>
                <h3 className={styles.subBlockTitle}>
                  Symptom Patterns We Evaluate
                </h3>
                <p className={styles.subBlockHint}>
                  Tap any patterns matching your experience to keep them handy
                  for your consultation.
                </p>
              </div>
              {selectedSymptoms.length > 0 ? (
                <Badge variant="info" size="sm" icon={<CheckCircleIcon size={12} />}>
                  {selectedSymptoms.length}{" "}
                  {selectedSymptoms.length === 1 ? "pattern" : "patterns"}{" "}
                  noted
                </Badge>
              ) : null}
            </div>

            <div className={styles.symptomGrid}>
              {disease.commonSymptoms.map((symptom, index) => {
                const isSelected = selectedSymptoms.includes(symptom);
                return (
                  <button
                    key={symptom}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleToggleSymptom(symptom)}
                    className={cn(
                      styles.symptomCard,
                      isSelected && styles.symptomCardActive,
                    )}
                  >
                    <span className={styles.symptomIndex}>0{index + 1}</span>
                    <span className={styles.symptomText}>{symptom}</span>
                    <span
                      className={cn(
                        styles.symptomCheck,
                        isSelected && styles.symptomCheckActive,
                      )}
                      aria-hidden="true"
                    >
                      <CheckCircleIcon size={18} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Root-Cause & Trigger Breakdown */}
          <div className={styles.subBlock}>
            <h3 className={styles.subBlockTitle}>
              Root-Cause &amp; Trigger Breakdown
            </h3>
            <div className={styles.rootCauseGrid}>
              {rootCauses.map((factor) => (
                <article key={factor.title} className={styles.rootCauseCard}>
                  <div className={styles.rootCauseTop}>
                    <span className={styles.rootCauseIcon} aria-hidden="true">
                      {factor.icon}
                    </span>
                    <Badge variant="accent" size="sm">
                      {factor.badge}
                    </Badge>
                  </div>
                  <h4 className={styles.rootCauseTitle}>{factor.title}</h4>
                  <p className={styles.rootCauseDetail}>{factor.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 02 — Why Classical Homeopathy Works Here */}
      <Reveal>
        <section
          ref={(el) => {
            sectionRefs.current["why-homeopathy"] = el;
          }}
          id={`${baseId}-why-homeopathy`}
          data-chapter="why-homeopathy"
          aria-labelledby={`${baseId}-why-homeopathy-heading`}
          className={styles.chapterCard}
        >
          <div className={styles.chapterHeader}>
            <div className={styles.chapterBadgeRow}>
              <Badge variant="brand" size="sm">
                Chapter 02
              </Badge>
              <Badge variant="success" size="sm">
                Constitutional Science
              </Badge>
            </div>

            <div className="hk-section-header-inline">
              <span className="hk-section-icon-box" aria-hidden="true">
                <StethoscopeIcon size={20} />
              </span>
              <h2
                id={`${baseId}-why-homeopathy-heading`}
                className="hk-section-card-title"
              >
                Why Classical Homeopathy Works Here
              </h2>
            </div>
          </div>

          <div className={styles.perspectiveHighlight}>
            <p className={styles.perspectiveEyebrow}>
              Constitutional Clinical Perspective
            </p>
            <p className="hk-prose-body">{disease.homeopathicPerspective}</p>
          </div>

          {/* Side-by-Side Animated Comparison */}
          <div className={styles.comparisonGrid}>
            {/* Left: Temporary Surface Suppression */}
            <article className={cn(styles.compareCard, styles.compareSuppression)}>
              <div className={styles.compareHeader}>
                <Badge
                  variant="warning"
                  size="sm"
                  icon={<AlertCircleIcon size={12} />}
                >
                  Short-Term Relief
                </Badge>
                <h3 className={styles.compareTitle}>
                  Temporary Surface Suppression
                </h3>
              </div>

              <div className={styles.curveMiniBox} aria-hidden="true">
                <svg viewBox="0 0 220 56" className={styles.miniCurveSvg}>
                  <path
                    d="M 8 40 C 38 14, 62 46, 94 20 C 126 48, 152 18, 184 44 L 212 38"
                    className={styles.miniCurveWarning}
                  />
                </svg>
                <span className={styles.miniCurveCaption}>
                  Repeating flare-and-mask cycle
                </span>
              </div>

              <ul className={styles.compareList}>
                {SUPPRESSION_POINTS.map((point) => (
                  <li key={point} className={styles.compareItem}>
                    <span className={styles.compareIconWarn} aria-hidden="true">
                      <AlertCircleIcon size={16} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Right: Homeokriti Constitutional Root-Cause Correction */}
            <article
              className={cn(styles.compareCard, styles.compareConstitutional)}
            >
              <div className={styles.compareHeader}>
                <Badge
                  variant="success"
                  size="sm"
                  icon={<ShieldCheckIcon size={12} />}
                >
                  Lasting Restoration
                </Badge>
                <h3 className={styles.compareTitle}>
                  Homeokriti Constitutional Root-Cause Correction
                </h3>
              </div>

              <div className={styles.curveMiniBox} aria-hidden="true">
                <svg viewBox="0 0 220 56" className={styles.miniCurveSvg}>
                  <path
                    d="M 8 46 C 52 44, 88 32, 134 22 C 166 15, 190 10, 212 8"
                    className={styles.miniCurveBrand}
                  />
                </svg>
                <span className={styles.miniCurveCaption}>
                  Progressive cellular &amp; immune balance
                </span>
              </div>

              <ul className={styles.compareList}>
                {constitutionalPoints.map((point) => (
                  <li key={point} className={styles.compareItem}>
                    <span className={styles.compareIconBrand} aria-hidden="true">
                      <CheckCircleIcon size={16} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </Reveal>

      {/* SECTION 03 — The Homeokriti Unique Solution (Interactive 3-Phase Roadmap) */}
      <Reveal>
        <section
          ref={(el) => {
            sectionRefs.current["homeokriti-solution"] = el;
          }}
          id={`${baseId}-homeokriti-solution`}
          data-chapter="homeokriti-solution"
          aria-labelledby={`${baseId}-solution-heading`}
          className={styles.chapterCard}
        >
          <div className={styles.chapterHeader}>
            <div className={styles.chapterBadgeRow}>
              <Badge variant="brand" size="sm">
                Chapter 03
              </Badge>
              <Badge variant="info" size="sm">
                3-Phase Clinical Roadmap
              </Badge>
            </div>

            <div className="hk-section-header-inline">
              <span className="hk-section-icon-box" aria-hidden="true">
                <LayersIcon size={20} />
              </span>
              <h2
                id={`${baseId}-solution-heading`}
                className="hk-section-card-title"
              >
                The Homeokriti Unique Solution
              </h2>
            </div>
          </div>

          {/* Interactive 3-Phase Stepper */}
          <div className={styles.roadmapContainer}>
            <div className={styles.phaseRailWrap}>
              <div className={styles.phaseTrack} aria-hidden="true">
                <span
                  className={styles.phaseTrackFill}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div
                role="tablist"
                aria-label="Homeokriti 3-phase care roadmap"
                className={styles.phaseTabGrid}
              >
                {solutionPhases.map((phase, idx) => {
                  const isActive = idx === activePhase;
                  const isCompleted = idx < activePhase;
                  return (
                    <button
                      key={phase.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePhase(idx)}
                      className={cn(
                        styles.phaseTabButton,
                        isActive && styles.phaseTabActive,
                        isCompleted && styles.phaseTabDone,
                      )}
                    >
                      <span
                        className={cn(
                          styles.phaseNode,
                          isActive && styles.phaseNodeActive,
                          isCompleted && styles.phaseNodeDone,
                        )}
                      >
                        0{phase.step}
                      </span>
                      <div className={styles.phaseTabMeta}>
                        <span className={styles.phaseTabCode}>{phase.code}</span>
                        <span className={styles.phaseTabTitle}>
                          {phase.shortTitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={currentPhase.code}
              role="tabpanel"
              className={styles.phaseSpotlight}
            >
              <div className={styles.phaseSpotlightTop}>
                <Badge variant="brand" size="sm">
                  {currentPhase.title}
                </Badge>
                <Badge variant="info" size="sm">
                  {currentPhase.windowBadge}
                </Badge>
              </div>

              <h3 className={styles.phaseHeadline}>{currentPhase.headline}</h3>
              <p className={styles.phaseSummary}>{currentPhase.summary}</p>

              <ul className={styles.phaseDeliverables}>
                {currentPhase.deliverables.map((item) => (
                  <li key={item} className={styles.phaseDeliverableItem}>
                    <span className="hk-check-icon" aria-hidden="true">
                      <CheckCircleIcon size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.phaseControls}>
                <div className={styles.phaseNavBtns}>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={activePhase === 0}
                    onClick={() => setActivePhase((prev) => Math.max(0, prev - 1))}
                  >
                    Previous Phase
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={activePhase === solutionPhases.length - 1}
                    trailingIcon={<ArrowRightIcon size={14} />}
                    onClick={() =>
                      setActivePhase((prev) =>
                        Math.min(solutionPhases.length - 1, prev + 1),
                      )
                    }
                  >
                    Next Phase
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  leadingIcon={<CalendarIcon size={14} />}
                  onClick={handleBook}
                >
                  Start Phase 1 Intake
                </Button>
              </div>
            </div>
          </div>

          {/* Integrative Supportive Protocol (Botanical Teal Info AlertBanner) */}
          <AlertBanner
            variant="info"
            title="Integrative Supportive Protocol"
          >
            {disease.integrativeSupportNote}
          </AlertBanner>

          {/* Personalized Diet & Regimen Grid */}
          <div className={styles.subBlock}>
            <div className={styles.subBlockHeader}>
              <div>
                <h3 className={styles.subBlockTitle}>
                  Personalized Diet &amp; Lifestyle Regimen
                </h3>
                <p className={styles.subBlockHint}>
                  Daily practical habits calibrated alongside your remedies for{" "}
                  {disease.name}.
                </p>
              </div>
              <Badge variant="accent" size="sm" icon={<LeafIcon size={12} />}>
                Daily Synergy
              </Badge>
            </div>

            <div className={styles.regimenGrid}>
              {disease.lifestyleAndNutrition.map((step, index) => (
                <article key={step} className={styles.regimenCard}>
                  <span className={styles.regimenNum}>0{index + 1}</span>
                  <p className={styles.regimenText}>{step}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 04 — Condition-Matched Blurred Patient Story + Smooth Animated FAQ Accordion */}
      <Reveal>
        <section
          ref={(el) => {
            sectionRefs.current["stories-faqs"] = el;
          }}
          id={`${baseId}-stories-faqs`}
          data-chapter="stories-faqs"
          aria-labelledby={`${baseId}-stories-faqs-heading`}
          className={styles.chapterCard}
        >
          <div className={styles.chapterHeader}>
            <div className={styles.chapterBadgeRow}>
              <Badge variant="brand" size="sm">
                Chapter 04
              </Badge>
              <Badge variant="info" size="sm" icon={<LockIcon size={12} />}>
                Verified Story &amp; FAQs
              </Badge>
            </div>

            <div className="hk-section-header-inline">
              <span className="hk-section-icon-box" aria-hidden="true">
                <SparklesIcon size={20} />
              </span>
              <h2
                id={`${baseId}-stories-faqs-heading`}
                className="hk-section-card-title"
              >
                Patient Story &amp; Frequently Asked Questions
              </h2>
            </div>
          </div>

          {/* Condition-Matched Blurred Patient Story Spotlight */}
          <article className={styles.matchedStoryCard}>
            <BotanicalBackdrop variant="botanical-watermark" intensity="subtle" />

            <div className={styles.matchedStoryTop}>
              <div className={styles.matchedIdentity}>
                <PrivacyAvatar
                  src={relatedStory.avatarSrc}
                  alt={relatedStory.avatarAlt}
                  initials={relatedStory.initials}
                  blurred
                  size="lg"
                />
                <div className={styles.matchedIdentityMeta}>
                  <p className={styles.matchedStoryLabel}>
                    {relatedStory.patientLabel}
                  </p>
                  <div className="hk-eyebrow-row">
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
                      {relatedStory.milestonePill}
                    </Badge>
                  </div>
                </div>
              </div>

              <span className={styles.matchedQuoteIcon} aria-hidden="true">
                <QuoteIcon size={24} />
              </span>
            </div>

            <blockquote className={styles.matchedStoryQuote}>
              &ldquo;{relatedStory.story}&rdquo;
            </blockquote>

            <div className={styles.matchedStoryFooter}>
              <RatingStars rating={relatedStory.rating} verified size="sm" />
              <span className={styles.matchedOutcome}>
                <CheckCircleIcon size={14} />
                <span>{relatedStory.outcomeSummary}</span>
              </span>
            </div>
          </article>

          {/* Smooth Animated FAQ Accordion */}
          <div className={styles.subBlock}>
            <h3 className={styles.subBlockTitle}>
              Frequently Asked Questions About {disease.name}
            </h3>
            <Accordion
              items={faqItems}
              defaultOpenIds={faqItems[0] ? [faqItems[0].id] : []}
            />
          </div>
        </section>
      </Reveal>
    </article>
  );
}

export default DiseaseJourneyView;
