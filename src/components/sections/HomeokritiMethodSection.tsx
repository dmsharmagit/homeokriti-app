/**
 * Homeokriti Sections — The Homeokriti Method Editorial 4-Pillar Organism
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Signature inverse luxury forest-emerald showcase presenting the four
 * clinical pillars of Homeokriti constitutional homeopathy with bespoke
 * BotanicalBackdrop filigree and heritage olive-gold accents.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ActivityIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  LeafIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StethoscopeIcon,
} from "@/components/icons";
import { BotanicalBackdrop, Reveal } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { cn } from "@/lib/cn";
import styles from "./HomeokritiMethodSection.module.scss";

export interface MethodPillar {
  id: string;
  index: string;
  title: string;
  tag: string;
  description: string;
  clinicalOutcome: string;
  icon: ReactNode;
}

export const HOMEOKRITI_METHOD_PILLARS: readonly MethodPillar[] = [
  {
    id: "miasmatic-constitutional-profiling",
    index: "01",
    title: "1. Deep Miasmatic & Constitutional Profiling",
    tag: "Root-Cause Mapping",
    description:
      "Every evaluation explores hereditary susceptibilities, thermal reactivity, sleep quality, digestive rhythms, and emotional stressors—identifying why chronic flares recur rather than isolating one symptom.",
    clinicalOutcome: "45-minute repertorized intake architecture",
    icon: <StethoscopeIcon size={20} />,
  },
  {
    id: "integrative-supportive-care",
    index: "02",
    title: "2. Integrative Supportive Care Alongside Modern Medicine",
    tag: "Safe Co-Management",
    description:
      "Remedies act cleanly without chemical or cytochrome interactions, supporting patients already prescribed thyroid, blood pressure, asthma, or metabolic therapies while progress is tracked via objective lab reports.",
    clinicalOutcome: "Zero conflict with ongoing essential prescriptions",
    icon: <ActivityIcon size={20} />,
  },
  {
    id: "zero-steroid-bio-stimulation",
    index: "03",
    title: "3. Zero-Steroid Gentle Bio-Stimulation",
    tag: "100% Steroid-Free",
    description:
      "Micro-potentized German and Indian dilutions gently nudge immune and endocrine self-regulation without harsh topical steroids, analgesics, sedation, or rebound dependency cycles.",
    clinicalOutcome: "Sealed GMP-certified transparent prescriptions",
    icon: <LeafIcon size={20} />,
  },
  {
    id: "personalized-regimen-nutrition",
    index: "04",
    title: "4. Personalized Regimen & Nutrition Harmony",
    tag: "Sustained Resilience",
    description:
      "Practical hydration, anti-inflammatory nutrition pacing, sublingual dosing windows, and circadian routines are tailored around your remedy plan so cellular calm holds across seasonal shifts.",
    clinicalOutcome: "Guided lifestyle & dietary harmony protocol",
    icon: <SparklesIcon size={20} />,
  },
];

export interface HomeokritiMethodSectionProps {
  /** Renders full-width inverse band with inner container when true; rounded card otherwise. */
  fullBleed?: boolean;
  className?: string;
}

export function HomeokritiMethodSection({
  fullBleed = false,
  className,
}: HomeokritiMethodSectionProps) {
  return (
    <Reveal>
      <section
        aria-labelledby="homeokriti-method-heading"
        className={cn(
          styles.section,
          fullBleed ? styles.fullBleed : styles.contained,
          className,
        )}
      >
        <BotanicalBackdrop variant="inverse-filigree" />

        <div className={cn(styles.inner, fullBleed && styles.fullBleedInner)}>
          <header className={styles.headerGrid}>
            <div className={styles.headerText}>
              <span className={styles.eyebrowPill}>
                <SparklesIcon size={14} />
                <span>The Homeokriti Method</span>
              </span>

              <h2 id="homeokriti-method-heading" className={styles.title}>
                A Four-Pillar{" "}
                <span className={styles.titleAccent}>
                  Constitutional Architecture
                </span>{" "}
                for Lasting Balance
              </h2>

              <p className={styles.subtitle}>
                Crafted beyond template symptom checklists—our clinical protocol
                unites classical Hahnemannian precision with modern integrative
                safeguards for gentle, verifiable recovery.
              </p>
            </div>

            <div className={styles.signatureCrest}>
              <span className={styles.crestLabel}>
                Clinical Director Protocol
              </span>
              <p className={styles.crestHeadline}>
                {CLINIC_CONFIG.leadPhysician.name}
              </p>
              <p className={styles.crestMeta}>
                {CLINIC_CONFIG.leadPhysician.experience} &bull;{" "}
                {CLINIC_CONFIG.leadPhysician.casesHandled}
              </p>
            </div>
          </header>

          <div className={styles.pillarsGrid}>
            {HOMEOKRITI_METHOD_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 70}>
                <article className={styles.pillarCard}>
                  <div className={styles.pillarTop}>
                    <div className={styles.pillarIconBadge}>
                      <span
                        className={styles.pillarIconCircle}
                        aria-hidden="true"
                      >
                        {pillar.icon}
                      </span>
                      <span className={styles.pillarIndex}>
                        PILLAR {pillar.index}
                      </span>
                    </div>

                    <span className={styles.pillarTag}>{pillar.tag}</span>
                  </div>

                  <div className={styles.pillarBody}>
                    <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                    <p className={styles.pillarDescription}>
                      {pillar.description}
                    </p>
                  </div>

                  <div className={styles.pillarOutcome}>
                    <CheckCircleIcon size={14} />
                    <span>{pillar.clinicalOutcome}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <footer className={styles.footerBar}>
            <p className={styles.footerNote}>
              <ShieldCheckIcon size={16} />
              <span>
                100% steroid-free dilutions with full digital remedy naming on
                every Homeokriti prescription.
              </span>
            </p>

            <Link href="/treatments" className={styles.footerCtaLink}>
              <span>See Conditions Treated</span>
              <ArrowRightIcon size={16} />
            </Link>
          </footer>
        </div>
      </section>
    </Reveal>
  );
}

export default HomeokritiMethodSection;
