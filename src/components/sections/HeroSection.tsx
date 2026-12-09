/**
 * Homeokriti Sections — Bespoke Editorial HeroSection Organism
 * Author: Mohit Sharma
 * Date: 2026-12-08
 */
import { HomeHeroActions } from "@/app/HomeHeroActions";
import {
  CheckCircleIcon,
  LeafIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  VideoIcon,
} from "@/components/icons";
import {
  Badge,
  BotanicalBackdrop,
  ClinicalImage,
  ProofNearCta,
  RatingStars,
  Reveal,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";
import {
  DEFAULT_HERO_HEADLINE,
  DEFAULT_HERO_SUBHEADLINE,
  DEFAULT_HOME_PAGE,
  type HomePageData,
  type SiteSettingsData,
} from "@/data/siteContent";
import type { PatientTestimonial } from "@/data/testimonials";
import { cn } from "@/lib/cn";
import styles from "./HeroSection.module.scss";

export interface HeroSectionProps {
  /** Optional A–Z condition count from Sanity/fallback contentService. */
  diseaseCount?: number;
  /** Optional Homepage CMS content from Sanity/fallback. */
  homePage?: HomePageData;
  /** Optional global clinic settings from Sanity/fallback. */
  siteSettings?: SiteSettingsData;
  /** Optional top recovery story rendered in ProofNearCta. */
  featuredStory?: PatientTestimonial;
  /** Optional booking click override for standalone previews. */
  onBookConsultation?: () => void;
  className?: string;
}

export function HeroSection({
  diseaseCount = DISEASES.length,
  homePage = DEFAULT_HOME_PAGE,
  siteSettings,
  featuredStory,
  onBookConsultation,
  className,
}: HeroSectionProps) {
  const heroBadge = homePage.heroBadge || CLINIC_CONFIG.tagline;
  const heroHeadline = homePage.heroHeadline || DEFAULT_HERO_HEADLINE;
  const heroSubheadline =
    homePage.heroSubheadline || DEFAULT_HERO_SUBHEADLINE;
  const isDefaultHeadline = heroHeadline === DEFAULT_HERO_HEADLINE;
  const isDefaultSubheadline = heroSubheadline === DEFAULT_HERO_SUBHEADLINE;

  const doctorName =
    siteSettings?.doctorName ?? CLINIC_CONFIG.leadPhysician.name;
  const doctorQualification =
    siteSettings?.doctorQualification ?? CLINIC_CONFIG.leadPhysician.credential;
  const clinicAddressShort =
    siteSettings?.clinicAddressShort ?? CLINIC_CONFIG.address.shortDisplay;
  const clinicAddressFull =
    siteSettings?.clinicAddress ?? CLINIC_CONFIG.address.fullDisplay;

  return (
    <Reveal>
      <section
        aria-labelledby="hero-heading"
        className={cn(styles.heroSurface, className)}
      >
        <BotanicalBackdrop variant="hero-aura" />

        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrowBar}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              <Badge variant="brand" icon={<ShieldCheckIcon size={14} />}>
                {heroBadge}
              </Badge>
              <Badge variant="accent" size="sm">
                {doctorQualification}
              </Badge>
            </div>

            <h1 id="hero-heading" className={styles.heroTitle}>
              {isDefaultHeadline ? (
                <>
                  Restore{" "}
                  <span className={styles.heroTitleStrong}>
                    Root-Cause Balance
                  </span>{" "}
                  <span className={styles.heroTitleAccent}>
                    Naturally &amp; Gently
                  </span>
                </>
              ) : (
                heroHeadline
              )}
            </h1>

            <p className={styles.heroLead}>
              {isDefaultSubheadline ? (
                <>
                  Unhurried constitutional case-taking led by{" "}
                  <strong>{doctorName}</strong> (
                  {siteSettings?.doctorQualification ??
                    CLINIC_CONFIG.leadPhysician.shortCredential}
                  ). From autoimmune and hormonal health to integrative supportive
                  care and dope-free sports recovery&mdash;gentle medicine
                  grounded in individualized care.
                </>
              ) : (
                heroSubheadline
              )}
            </p>

            <div className={styles.valueProps}>
              <div className={styles.valuePropItem}>
                <span className={styles.valuePropIcon} aria-hidden="true">
                  <ShieldCheckIcon size={18} />
                </span>
                <div>
                  <p className={styles.valuePropTitle}>Zero Side Effects</p>
                  <p className={styles.valuePropSub}>
                    100% steroid-free &amp; non-habit-forming
                  </p>
                </div>
              </div>

              <div className={styles.valuePropItem}>
                <span className={styles.valuePropIcon} aria-hidden="true">
                  <LeafIcon size={18} />
                </span>
                <div>
                  <p className={styles.valuePropTitle}>
                    Classical &amp; Integrative
                  </p>
                  <p className={styles.valuePropSub}>
                    Miasmatic insight + safe specialist coordination
                  </p>
                </div>
              </div>

              <div className={styles.valuePropItem}>
                <span className={styles.valuePropIcon} aria-hidden="true">
                  <VideoIcon size={18} />
                </span>
                <div>
                  <p className={styles.valuePropTitle}>
                    Clinic &amp; Video Care
                  </p>
                  <p className={styles.valuePropSub}>
                    {clinicAddressShort} &amp; global telehealth
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.heroCtaCluster}>
              <HomeHeroActions
                onBookConsultation={onBookConsultation}
                className={styles.heroActions}
              />

              <ProofNearCta story={featuredStory} />
            </div>

            <div className={styles.heroMetaStrip}>
              <span className={styles.heroMetaItem}>
                <CheckCircleIcon size={14} />
                <span>{diseaseCount} A&ndash;Z Condition Guides</span>
              </span>
              <span className={styles.heroMetaItem}>
                <StethoscopeIcon size={14} />
                <span>{clinicAddressFull}</span>
              </span>
            </div>
          </div>

          <div className={styles.heroMediaStage}>
            <div className={styles.editorialMat}>
              <div className={styles.editorialBackdropPlate} aria-hidden="true" />
              <div className={styles.heroImageFrame}>
                <span className={styles.stageCornerBadge}>
                  <LeafIcon size={12} />
                  <span>NIT Faridabad &bull; Worldwide Video</span>
                </span>

                <ClinicalImage
                  src={homePage.heroImageUrl}
                  alt={homePage.heroImageAlt}
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className={styles.heroImage}
                />
              </div>
            </div>

            <div className={styles.heroFloatingCard}>
              <div className={styles.floatingTrustBanner}>
                <span className={styles.floatingTrustPill}>
                  <ShieldCheckIcon size={14} />
                  <span>Classical &bull; Constitutional &bull; Integrative Care</span>
                </span>
                <Badge variant="success" size="sm" dot>
                  In-Clinic &amp; Video Open
                </Badge>
              </div>

              <div className={styles.floatingTopRow}>
                <RatingStars
                  rating={5}
                  showValue
                  verified
                  verifiedLabel="Constitutional Standards"
                />
              </div>

              <div className={styles.floatingStatsRow}>
                <div>
                  <p className={styles.floatingStatValue}>45 Minutes</p>
                  <p className={styles.floatingStatLabel}>
                    Deep Constitutional Intake
                  </p>
                </div>
                <div>
                  <p className={styles.floatingStatValue}>
                    {diseaseCount} Guides
                  </p>
                  <p className={styles.floatingStatLabel}>
                    A&ndash;Z Clinical Coverage
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default HeroSection;
