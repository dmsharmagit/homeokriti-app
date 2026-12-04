/**
 * Homeokriti Sections — About Doctor Personal Branding Organism
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Structured to showcase a primary lead physician while cleanly scaling
 * via `doctors` array when additional multi-specialty practitioners join.
 */
import Image from "next/image";
import type { ReactNode } from "react";
import {
  CheckCircleIcon,
  LeafIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StethoscopeIcon,
} from "@/components/icons";
import { Badge, BotanicalBackdrop, Reveal } from "@/components/ui";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import { cn } from "@/lib/cn";
import styles from "./AboutDoctorSection.module.scss";

export interface DoctorPillar {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  experienceBadge: string;
  experienceSubtext: string;
  portraitSrc: string;
  portraitAlt: string;
  credentials: readonly string[];
  philosophyQuote: string;
  bio: string;
  pillars: readonly DoctorPillar[];
}

const DEFAULT_DOCTORS: readonly DoctorProfile[] = [
  {
    id: "lead-physician",
    name: "Dr. Aditi Sharma, MD (Hom.)",
    role: "Lead Constitutional Homeopath & Clinical Director",
    experienceBadge: "15+ Years Clinical Practice",
    experienceSubtext: "12,000+ constitutional case evaluations completed",
    portraitSrc: MEDIA_ASSETS.doctorPortrait.src,
    portraitAlt: MEDIA_ASSETS.doctorPortrait.alt,
    credentials: [
      "BHMS (Gold Medalist)",
      "MD (Homeopathy)",
      "Classical Constitutional Care",
      "Reg. Medical Practitioner",
    ],
    philosophyQuote:
      "True healing never rushes to silence a symptom; it listens deeply to the whole individual so balance returns gently and stays.",
    bio: "Combining classical Hahnemannian repertorization with modern clinical diagnostics, Dr. Sharma partners with patients across dermatology, hormonal wellness, respiratory allergies, and pediatric immunity—crafting safe, steroid-free care plans with clear milestones.",
    pillars: [
      {
        title: "Individualized Dosing",
        description:
          "Every remedy potency and schedule is matched uniquely to your constitution, modalities, and sensitivity.",
        icon: <LeafIcon size={18} />,
      },
      {
        title: "Safe for All Ages",
        description:
          "Gentle, non-habit-forming globules suitable for infants, expectant mothers, adults, and seniors.",
        icon: <ShieldCheckIcon size={18} />,
      },
      {
        title: "Transparent Prognosis",
        description:
          "Honest recovery timelines, clear milestone tracking, and collaborative coordination with primary physicians.",
        icon: <CheckCircleIcon size={18} />,
      },
    ],
  },
];

export interface AboutDoctorSectionProps {
  /** Single or multi-specialty practitioner list (defaults to primary physician). */
  doctors?: readonly DoctorProfile[];
  className?: string;
}

export function AboutDoctorSection({
  doctors = DEFAULT_DOCTORS,
  className,
}: AboutDoctorSectionProps) {
  return (
    <Reveal>
      <section
        aria-labelledby="about-doctor-heading"
        className={cn(styles.section, className)}
      >
        <BotanicalBackdrop variant="botanical-watermark" intensity="subtle" />
        <div className={styles.multiList}>
          {doctors.map((doctor, index) => (
            <div key={doctor.id} className={styles.layoutGrid}>
              <div className={styles.portraitStage}>
                <div className={styles.portraitFrame}>
                  <Image
                    src={doctor.portraitSrc}
                    alt={doctor.portraitAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className={styles.portraitImage}
                  />
                </div>

                <div className={styles.floatingBadgeCard}>
                  <span className={styles.floatingIcon} aria-hidden="true">
                    <StethoscopeIcon size={20} />
                  </span>
                  <div>
                    <p className={styles.floatingTitle}>
                      {doctor.experienceBadge}
                    </p>
                    <p className={styles.floatingSub}>
                      {doctor.experienceSubtext}
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.contentColumn}>
                <div className={styles.eyebrowRow}>
                  <Badge variant="brand" icon={<SparklesIcon size={14} />}>
                    Meet Your Physician
                  </Badge>
                </div>

                <div>
                  <h2
                    id={index === 0 ? "about-doctor-heading" : undefined}
                    className={styles.nameHeading}
                  >
                    {doctor.name}
                  </h2>
                  <p className={styles.roleLine}>{doctor.role}</p>
                </div>

                <div className={styles.credentialsRow}>
                  {doctor.credentials.map((credential) => (
                    <Badge key={credential} variant="accent" size="sm">
                      {credential}
                    </Badge>
                  ))}
                </div>

                <blockquote className={styles.quoteBlock}>
                  &ldquo;{doctor.philosophyQuote}&rdquo;
                </blockquote>

                <p className={styles.bio}>{doctor.bio}</p>

                <div className={styles.pillarsGrid}>
                  {doctor.pillars.map((pillar) => (
                    <article key={pillar.title} className={styles.pillarCard}>
                      <span className={styles.pillarIcon} aria-hidden="true">
                        {pillar.icon}
                      </span>
                      <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                      <p className={styles.pillarText}>{pillar.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export default AboutDoctorSection;
