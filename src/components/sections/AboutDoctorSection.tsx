/**
 * Homeokriti Sections — About Doctor & "Why Homeokriti" Authority Organism
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Combines Dr. Kritika Sharma's (BHMS, Panjab University, Chandigarh) clinical
 * authority with 5 genuine "Why Patients Choose Homeokriti" differentiators
 * and direct conversion actions into the global 4-step consultation drawer.
 */
"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  ActivityIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  GlobeIcon,
  LeafIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StethoscopeIcon,
  VideoIcon,
} from "@/components/icons";
import {
  AlertBanner,
  Badge,
  BotanicalBackdrop,
  Button,
  ButtonLink,
  ClinicalImage,
  Reveal,
} from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";
import { DOCTORS, type DoctorProfile as RegistryDoctor } from "@/data/doctors";
import {
  DEFAULT_HOME_PAGE,
  type HomePageData,
  type SiteSettingsData,
} from "@/data/siteContent";
import { cn } from "@/lib/cn";
import {
  CONSULTATION_ONLY_DISCLAIMER,
  getOnlineConsultationFee,
} from "@/lib/slots";
import styles from "./AboutDoctorSection.module.scss";

export interface DoctorPillar {
  index: string;
  title: string;
  tag: string;
  description: string;
  icon: ReactNode;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  credentialBadge: string;
  locationLabel: string;
  languages: readonly string[];
  portraitSrc: string;
  portraitAlt: string;
  credentials: readonly string[];
  philosophyQuote: string;
  bio: string;
  pillars: readonly DoctorPillar[];
}

export const WHY_HOMEOKRITI_DIFFERENTIATORS: readonly DoctorPillar[] = [
  {
    index: "01",
    title: "45–60 Min Deep Constitutional Profiling",
    tag: "Unhurried Case-Taking",
    description:
      "Uncovering physical, emotional, genetic (miasmatic), and lifestyle root causes—never rushed 2-minute prescriptions.",
    icon: <ClockIcon size={20} />,
  },
  {
    index: "02",
    title: "100% Classical, Steroid-Free & Non-Habit Forming",
    tag: "Single-Remedy Precision",
    description:
      "Individualized single-remedy dilutions tailored to your unique constitution rather than generic patent mixtures.",
    icon: <LeafIcon size={20} />,
  },
  {
    index: "03",
    title: "Safe Integrative Support Alongside Ongoing Care",
    tag: "Zero Chemical Interaction",
    description:
      "Complements conventional and life-saving treatments in diabetes, hypertension, thyroid, and oncology recovery without chemical interactions.",
    icon: <ShieldCheckIcon size={20} />,
  },
  {
    index: "04",
    title: "Honest Prognosis & Realistic Timelines",
    tag: "Transparent Guidance",
    description:
      "Transparent clinical guidance on acute vs. chronic recovery stages, diet synergy, and lifestyle alignment.",
    icon: <ActivityIcon size={20} />,
  },
  {
    index: "05",
    title: "Seamless Faridabad In-Clinic & Pan-India Video Care",
    tag: "Clinic & Doorstep Courier",
    description:
      "Unified booking at Jawahar Colony, NIT, Faridabad or ₹100 online video consultation (consultation charges only) with doorstep courier support.",
    icon: <VideoIcon size={20} />,
  },
];

function mapRegistryDoctor(doc: RegistryDoctor): DoctorProfile {
  return {
    id: doc.id,
    name: doc.name,
    role: `${doc.role} • ${doc.clinicName}`,
    credentialBadge: doc.credential,
    locationLabel: doc.location,
    languages: doc.languages,
    portraitSrc: doc.portrait.src,
    portraitAlt: `${doc.name}, ${doc.credential}`,
    credentials: [doc.credential, ...doc.clinicalFocus],
    philosophyQuote: doc.philosophyQuote,
    bio: doc.bio,
    pillars: WHY_HOMEOKRITI_DIFFERENTIATORS,
  };
}

export interface AboutDoctorSectionProps {
  /** Single or multi-specialty practitioner list (defaults to DOCTORS registry). */
  doctors?: readonly DoctorProfile[];
  /** Optional A–Z condition count from Sanity/fallback contentService. */
  diseaseCount?: number;
  /** Optional Homepage CMS content from Sanity/fallback. */
  homePage?: HomePageData;
  /** Optional global clinic settings from Sanity/fallback. */
  siteSettings?: SiteSettingsData;
  /** Optional click handler override for standalone previews. */
  onBookConsultation?: () => void;
  className?: string;
}

export function AboutDoctorSection({
  doctors,
  diseaseCount = DISEASES.length,
  homePage = DEFAULT_HOME_PAGE,
  siteSettings,
  onBookConsultation,
  className,
}: AboutDoctorSectionProps) {
  const booking = useOptionalBooking();
  const onlineFeeInr =
    siteSettings?.onlineConsultationFee ?? getOnlineConsultationFee();
  const clinicAddressShort =
    siteSettings?.clinicAddressShort ?? CLINIC_CONFIG.address.shortDisplay;
  const clinicLegalName =
    siteSettings?.clinicLegalName ?? CLINIC_CONFIG.clinicLegalName;

  const resolvedDoctors: readonly DoctorProfile[] = doctors
    ? doctors
    : DOCTORS.map((doc, idx) => {
        const mapped = mapRegistryDoctor(doc);
        if (idx !== 0) return mapped;
        const doctorName = siteSettings?.doctorName ?? mapped.name;
        const doctorQualification =
          siteSettings?.doctorQualification ?? mapped.credentialBadge;
        return {
          ...mapped,
          name: doctorName,
          role: `${doc.role} • ${clinicLegalName}`,
          credentialBadge: doctorQualification,
          locationLabel: siteSettings?.clinicAddress ?? mapped.locationLabel,
          portraitSrc: siteSettings?.doctorPortraitUrl ?? mapped.portraitSrc,
          portraitAlt:
            siteSettings?.doctorPortraitAlt ??
            `${doctorName}, ${doctorQualification}`,
          credentials: [doctorQualification, ...doc.clinicalFocus],
          bio: homePage.aboutStory || mapped.bio,
        };
      });

  const differentiators =
    resolvedDoctors[0]?.pillars ?? WHY_HOMEOKRITI_DIFFERENTIATORS;
  const leadDoctor = resolvedDoctors[0];
  const leadDoctorDisplayTitle = leadDoctor
    ? `${leadDoctor.name} (${leadDoctor.credentialBadge})`
    : CLINIC_CONFIG.leadPhysician.displayTitle;
  const whySectionTitle = homePage.aboutTitle || "Why Patients Choose Homeokriti";

  const handleBookClick = () => {
    if (onBookConsultation) {
      onBookConsultation();
      return;
    }
    booking?.openBookingModal();
  };

  return (
    <Reveal>
      <section
        aria-labelledby="about-doctor-heading"
        className={cn(styles.section, className)}
      >
        <BotanicalBackdrop variant="botanical-watermark" intensity="subtle" />

        <div className={styles.innerStack}>
          {/* Part A: Lead Physician Clinical Authority */}
          <div className={styles.multiList}>
            {resolvedDoctors.map((doctor, index) => (
              <div key={doctor.id} className={styles.layoutGrid}>
                <div className={styles.portraitStage}>
                  <div className={styles.portraitWrap}>
                    <div className={styles.portraitFrame}>
                      <ClinicalImage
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
                          {doctor.credentialBadge}
                        </p>
                        <p className={styles.floatingSub}>
                          {doctor.locationLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={styles.authorityMetaRow}>
                    <span className={styles.authorityChip}>
                      <GlobeIcon size={14} />
                      <span>{doctor.languages.join(" • ")}</span>
                    </span>
                    <span className={styles.authorityChip}>
                      <MapPinIcon size={14} />
                      <span>{clinicAddressShort}</span>
                    </span>
                  </div>
                </div>

                <div className={styles.contentColumn}>
                  <div className={styles.eyebrowRow}>
                    <Badge variant="brand" icon={<SparklesIcon size={14} />}>
                      Meet Lead Physician
                    </Badge>
                    <Badge variant="info" size="sm">
                      {doctor.credentialBadge}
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

                  <div className={styles.ctaActionRow}>
                    <Button
                      variant="primary"
                      size="md"
                      leadingIcon={<CalendarIcon size={16} />}
                      onClick={handleBookClick}
                    >
                      Book Consultation with {doctor.name}
                    </Button>
                    <ButtonLink
                      href="/treatments"
                      variant="outline"
                      size="md"
                      trailingIcon={<ArrowRightIcon size={16} />}
                    >
                      Explore {diseaseCount} A&ndash;Z Conditions
                    </ButtonLink>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Part B: Why Patients Choose Homeokriti (5 Genuine Differentiators) */}
          <div className={styles.whySection}>
            <header className={styles.whyHeader}>
              <div className={styles.whyHeaderText}>
                <div className={styles.eyebrowRow}>
                  <Badge variant="brand" icon={<CheckCircleIcon size={14} />}>
                    Why Homeokriti
                  </Badge>
                  <Badge variant="info" size="sm">
                    5 Clinical Standards
                  </Badge>
                </div>
                <h3 className={styles.whyTitle}>{whySectionTitle}</h3>
                <p className={styles.whySubtitle}>
                  Every case at Homeokriti combines classical Hahnemannian depth
                  with transparent prognosis, steroid-free safety, and seamless
                  in-clinic or pan-India video access.
                </p>
              </div>
            </header>

            <div className={styles.whyGrid}>
              {differentiators.map((item, idx) => (
                <article
                  key={item.title}
                  style={{ "--card-order": idx } as CSSProperties}
                  className={cn(
                    styles.diffCard,
                    idx < 3 ? styles.diffCardTop : styles.diffCardBottom,
                    idx === 4 && styles.diffCardHighlight,
                  )}
                >
                  <div className={styles.diffCardTopRow}>
                    <div className={styles.diffIconGroup}>
                      <span className={styles.diffIcon} aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className={styles.diffIndex}>{item.index}</span>
                    </div>
                    <Badge
                      variant={idx === 2 ? "info" : "brand"}
                      size="sm"
                    >
                      {item.tag}
                    </Badge>
                  </div>

                  <div className={styles.diffCardBody}>
                    <h4 className={styles.diffTitle}>{item.title}</h4>
                    <p className={styles.diffText}>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className={styles.whyFooterBar}>
              <AlertBanner
                variant="info"
                title={`Faridabad In-Clinic Visits & ₹${onlineFeeInr} Pan-India Video Consultations`}
                className={styles.whyAlert}
              >
                In-Clinic visits at <strong>{clinicAddressShort}</strong> and ₹
                {onlineFeeInr} online video consultations with{" "}
                <strong>{leadDoctorDisplayTitle}</strong>.{" "}
                {CONSULTATION_ONLY_DISCLAIMER}
              </AlertBanner>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default AboutDoctorSection;
