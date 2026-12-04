/**
 * Homeokriti Sections — Animated Healing Storytelling Organism
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ActivityIcon,
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  LeafIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StethoscopeIcon,
} from "@/components/icons";
import { Badge, BotanicalBackdrop, Button, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import styles from "./HealingStorySection.module.scss";

export type HealingComparisonMode = "constitutional" | "suppression";

interface StoryStage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  outcomeBadge: string;
  icon: ReactNode;
  point: { x: number; y: number };
}

const CONSTITUTIONAL_STAGES: readonly StoryStage[] = [
  {
    id: "deep-analysis",
    title: "Deep Case Analysis",
    subtitle: "Understanding physical, emotional & genetic triggers",
    description:
      "Your physician maps symptom modalities, thermal reactivity, sleep quality, stress patterns, and hereditary tendencies so treatment targets the true constitutional origin.",
    outcomeBadge: "45-Min Root Mapping",
    icon: <StethoscopeIcon size={18} />,
    point: { x: 40, y: 120 },
  },
  {
    id: "bio-stimulation",
    title: "Gentle Bio-Energetic Stimulation",
    subtitle: "Zero steroids, zero chemical dependency",
    description:
      "Ultra-diluted individualized remedies signal the body's self-regulatory mechanisms without suppressing surface signals or introducing steroidal toxicity.",
    outcomeBadge: "100% Steroid-Free",
    icon: <LeafIcon size={18} />,
    point: { x: 146, y: 92 },
  },
  {
    id: "root-balance",
    title: "Root-Cause Balance",
    subtitle: "Immunity & internal harmony restored naturally",
    description:
      "Flare frequency, intensity, and hypersensitivity progressively recede as immune, endocrine, and inflammatory responses stabilize from within.",
    outcomeBadge: "Cellular Equilibrium",
    icon: <ActivityIcon size={18} />,
    point: { x: 253, y: 58 },
  },
  {
    id: "long-term-freedom",
    title: "Long-Term Freedom",
    subtitle: "Sustained relief without rebound flare-ups",
    description:
      "Remedies taper cleanly as resilience holds steady across seasonal shifts and daily stressors—supporting enduring wellness without lifelong pill dependence.",
    outcomeBadge: "Sustained Recovery",
    icon: <ShieldCheckIcon size={18} />,
    point: { x: 360, y: 28 },
  },
];

const SUPPRESSION_STAGES: readonly StoryStage[] = [
  {
    id: "surface-mask",
    title: "Surface Symptom Masking",
    subtitle: "Temporary silencing of outward inflammatory alerts",
    description:
      "Topical steroids, painkillers, or antihistamines mute visible redness or discomfort quickly while leaving the underlying root trigger unexamined.",
    outcomeBadge: "Short-Term Masking",
    icon: <AlertCircleIcon size={18} />,
    point: { x: 40, y: 118 },
  },
  {
    id: "dose-dependency",
    title: "Escalating Dependency",
    subtitle: "Repeated dosing required as relief fades",
    description:
      "Once the chemical half-life wears off, suppressed signals return—often prompting higher potencies or continuous maintenance prescriptions.",
    outcomeBadge: "Recurring Cycles",
    icon: <ActivityIcon size={18} />,
    point: { x: 146, y: 74 },
  },
  {
    id: "sensitivity-build",
    title: "Immune Hyper-Reactivity",
    subtitle: "Heightened sensitivity between medication pauses",
    description:
      "Chronic external suppression masks diagnostic feedback, making skin, airway, or digestive linings more reactive when triggers accumulate.",
    outcomeBadge: "Heightened Sensitivity",
    icon: <AlertCircleIcon size={18} />,
    point: { x: 253, y: 108 },
  },
  {
    id: "rebound-flares",
    title: "Rebound Flare-Ups",
    subtitle: "Symptoms return sharply upon stopping treatment",
    description:
      "Discontinuing suppressive drugs frequently triggers sudden rebound flare-ups, trapping patients in an exhausting stop-and-start relief cycle.",
    outcomeBadge: "Relapse Risk",
    icon: <AlertCircleIcon size={18} />,
    point: { x: 360, y: 126 },
  },
];

const CONSTITUTIONAL_PATH =
  "M 40 120 C 90 112, 110 100, 146 92 C 190 80, 215 70, 253 58 C 295 44, 325 34, 360 28";
const SUPPRESSION_PATH =
  "M 40 118 C 75 62, 110 68, 146 74 C 185 82, 215 114, 253 108 C 295 102, 325 130, 360 126";

const TOTAL_PATH_LENGTH = 380;

export interface HealingStorySectionProps {
  className?: string;
}

export function HealingStorySection({ className }: HealingStorySectionProps) {
  const [mode, setMode] = useState<HealingComparisonMode>("constitutional");
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const stages =
    mode === "constitutional" ? CONSTITUTIONAL_STAGES : SUPPRESSION_STAGES;
  const currentStage = stages[activeStage] ?? stages[0];
  const isConstitutional = mode === "constitutional";

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, stages.length]);

  const progressRatio = (activeStage + 1) / stages.length;
  const dashOffset = TOTAL_PATH_LENGTH * (1 - progressRatio);

  const handleModeSwitch = (nextMode: HealingComparisonMode) => {
    setMode(nextMode);
    setActiveStage(0);
  };

  return (
    <Reveal>
      <section
        aria-labelledby="healing-story-heading"
        className={cn(styles.section, className)}
      >
        <BotanicalBackdrop variant="globule-orbit" intensity="subtle" />
        <div className={styles.sectionInner}>
        <header className={styles.header}>
          <div className={styles.headerText}>
            <div className={styles.eyebrowRow}>
              <Badge variant="brand" icon={<SparklesIcon size={14} />}>
                Interactive Clinical Storytelling
              </Badge>
              <Badge variant="success" dot>
                Zero Steroids
              </Badge>
            </div>
            <h2 id="healing-story-heading" className={styles.title}>
              How Gentle Root-Cause Healing Works &mdash; Without Side Effects
            </h2>
            <p className={styles.subtitle}>
              Compare temporary symptom suppression with Homeokriti&apos;s
              4-stage constitutional restoration pathway.
            </p>
          </div>

          <div
            role="group"
            aria-label="Compare healing approaches"
            className={styles.modeBar}
          >
            <button
              type="button"
              aria-pressed={isConstitutional}
              onClick={() => handleModeSwitch("constitutional")}
              className={cn(
                styles.modeButton,
                isConstitutional && styles.modeActiveBrand,
              )}
            >
              <CheckCircleIcon size={16} />
              <span>Homeokriti Constitutional Healing</span>
            </button>

            <button
              type="button"
              aria-pressed={!isConstitutional}
              onClick={() => handleModeSwitch("suppression")}
              className={cn(
                styles.modeButton,
                !isConstitutional && styles.modeActiveSuppression,
              )}
            >
              <AlertCircleIcon size={16} />
              <span>Symptom Suppression</span>
            </button>
          </div>
        </header>

        <div className={styles.visualArena}>
          {/* Animated Trajectory Diagram */}
          <div className={styles.curveCard}>
            <div className={styles.curveHeader}>
              <span className={styles.curveLabel}>
                {isConstitutional
                  ? "Long-Term Root Recovery Curve"
                  : "Suppressive Relapse Pattern"}
              </span>
              <Badge
                variant={isConstitutional ? "success" : "warning"}
                size="sm"
              >
                {isConstitutional
                  ? "Root-Cause Restoration"
                  : "Temporary Relief Only"}
              </Badge>
            </div>

            <div className={styles.svgWrap}>
              <svg
                viewBox="0 0 400 150"
                className={styles.trajectorySvg}
                role="img"
                aria-label={
                  isConstitutional
                    ? "Rising recovery curve showing progressive constitutional healing from Stage 1 to Stage 4"
                    : "Fluctuating curve showing temporary symptom masking followed by rebound flare-ups"
                }
              >
                <line x1="24" y1="30" x2="376" y2="30" className={styles.gridLine} />
                <line x1="24" y1="75" x2="376" y2="75" className={styles.gridLine} />
                <line x1="24" y1="120" x2="376" y2="120" className={styles.gridLine} />

                <path
                  d={isConstitutional ? SUPPRESSION_PATH : CONSTITUTIONAL_PATH}
                  className={styles.baselinePath}
                />

                <path
                  d={isConstitutional ? CONSTITUTIONAL_PATH : SUPPRESSION_PATH}
                  strokeDasharray={TOTAL_PATH_LENGTH}
                  strokeDashoffset={dashOffset}
                  className={cn(
                    styles.activePath,
                    isConstitutional ? styles.pathBrand : styles.pathSuppression,
                  )}
                />

                <circle
                  cx={currentStage.point.x}
                  cy={currentStage.point.y}
                  r="13"
                  className={cn(
                    styles.waypointRing,
                    isConstitutional ? styles.ringBrand : styles.ringSuppression,
                  )}
                />
                <circle
                  cx={currentStage.point.x}
                  cy={currentStage.point.y}
                  r="6"
                  className={cn(
                    styles.waypointDot,
                    isConstitutional ? styles.dotBrand : styles.dotSuppression,
                  )}
                />
              </svg>
            </div>

            <div className={styles.axisLabels}>
              <span>Stage 1: Intake</span>
              <span>Stage 2: Action</span>
              <span>Stage 3: Balance</span>
              <span>Stage 4: Outcome</span>
            </div>
          </div>

          {/* Active Stage Detail Card */}
          <div
            key={`${mode}-${currentStage.id}`}
            className={cn(
              styles.spotlightCard,
              !isConstitutional && styles.spotlightSuppression,
            )}
          >
            <div>
              <div className={styles.spotlightMeta}>
                <span className={styles.stageCounter}>
                  Stage {activeStage + 1} of {stages.length}
                </span>
                <Badge
                  variant={isConstitutional ? "brand" : "warning"}
                  size="sm"
                >
                  {currentStage.outcomeBadge}
                </Badge>
              </div>

              <h3 className={styles.spotlightTitle}>{currentStage.title}</h3>
              <p className={styles.spotlightSubtitle}>
                {currentStage.subtitle}
              </p>
            </div>

            <p className={styles.spotlightBody}>{currentStage.description}</p>

            <div className={styles.playerControls}>
              <div className={styles.navButtonGroup}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStage(
                      (prev) => (prev - 1 + stages.length) % stages.length,
                    );
                  }}
                >
                  Previous
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  trailingIcon={<ArrowRightIcon size={14} />}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStage((prev) => (prev + 1) % stages.length);
                  }}
                >
                  Next Stage
                </Button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPlaying((prev) => !prev)}
              >
                {isPlaying ? "Pause Auto-Play" : "Auto-Play"}
              </Button>
            </div>
          </div>
        </div>

        {/* 4-Stage Interactive Selector */}
        <div
          role="tablist"
          aria-label="Healing journey stages"
          className={styles.stageRail}
        >
          {stages.map((stage, index) => {
            const isActive = index === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStage(index);
                }}
                className={cn(
                  styles.stageButton,
                  isActive &&
                    (isConstitutional
                      ? styles.stageButtonActive
                      : styles.stageButtonActiveSuppression),
                )}
              >
                <div className={styles.stageTop}>
                  <span
                    className={cn(
                      styles.stageIndex,
                      isActive &&
                        (isConstitutional
                          ? styles.stageIndexActive
                          : styles.stageIndexActiveSuppression),
                    )}
                  >
                    0{index + 1}
                  </span>
                  <span className={styles.stageIcon} aria-hidden="true">
                    {stage.icon}
                  </span>
                </div>
                <p className={styles.stageTitle}>{stage.title}</p>
                <p className={styles.stageSnippet}>{stage.subtitle}</p>
              </button>
            );
          })}
        </div>
        </div>
      </section>
    </Reveal>
  );
}

export default HealingStorySection;
