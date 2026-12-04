/**
 * Homeokriti Sections — Upgraded Bespoke Editorial HeroSection Organism
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import Image from "next/image";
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
  RatingStars,
  Reveal,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import { cn } from "@/lib/cn";
import styles from "./HeroSection.module.scss";

export interface HeroSectionProps {
  /** Optional booking click override for standalone design-system previewing. */
  onBookConsultation?: () => void;
  className?: string;
}

export function HeroSection({
  onBookConsultation,
  className,
}: HeroSectionProps) {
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
                Classical Constitutional Homeopathy
              </Badge>
              <Badge variant="accent" size="sm">
                {CLINIC_CONFIG.leadPhysician.experience}
              </Badge>
            </div>

            <h1 id="hero-heading" className={styles.heroTitle}>
              Restore{" "}
              <span className={styles.heroTitleStrong}>Root-Cause Balance</span>{" "}
              <span className={styles.heroTitleAccent}>
                Naturally &amp; Gently
              </span>
            </h1>

            <p className={styles.heroLead}>
              Unhurried 45-minute constitutional case evaluations led by{" "}
              <strong>{CLINIC_CONFIG.leadPhysician.name}</strong>. We look
              beyond surface suppression to help calm chronic skin, hormonal,
              respiratory, digestive, and joint concerns—safely and
              transparently.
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
                    Root-Cause Constitutional Care
                  </p>
                  <p className={styles.valuePropSub}>
                    Matched to triggers, sleep &amp; genetics
                  </p>
                </div>
              </div>

              <div className={styles.valuePropItem}>
                <span className={styles.valuePropIcon} aria-hidden="true">
                  <VideoIcon size={18} />
                </span>
                <div>
                  <p className={styles.valuePropTitle}>
                    In-Clinic &amp; Video Visits
                  </p>
                  <p className={styles.valuePropSub}>
                    New Delhi center &amp; global courier kits
                  </p>
                </div>
              </div>
            </div>

            <HomeHeroActions
              onBookConsultation={onBookConsultation}
              className={styles.heroActions}
            />

            <div className={styles.heroMetaStrip}>
              <span className={styles.heroMetaItem}>
                <CheckCircleIcon size={14} />
                <span>{DISEASES.length} A&ndash;Z Condition Guides</span>
              </span>
              <span className={styles.heroMetaItem}>
                <StethoscopeIcon size={14} />
                <span>{CLINIC_CONFIG.leadPhysician.casesHandled}</span>
              </span>
            </div>
          </div>

          <div className={styles.heroMediaStage}>
            <div className={styles.editorialMat}>
              <div className={styles.editorialBackdropPlate} aria-hidden="true" />
              <div className={styles.heroImageFrame}>
                <span className={styles.stageCornerBadge}>
                  <LeafIcon size={12} />
                  <span>New Delhi &bull; Worldwide Video</span>
                </span>

                <Image
                  src={MEDIA_ASSETS.holisticConsultation.src}
                  alt={MEDIA_ASSETS.holisticConsultation.alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className={styles.heroImage}
                />
              </div>
            </div>

            <div className={styles.heroFloatingCard}>
              <div className={styles.floatingTrustBanner}>
                <span className={styles.floatingTrustPill}>
                  <ShieldCheckIcon size={14} />
                  <span>Holistic &bull; Constitutional &bull; Integrative Care</span>
                </span>
                <Badge variant="success" size="sm" dot>
                  Same-Week Slots Open
                </Badge>
              </div>

              <div className={styles.floatingTopRow}>
                <RatingStars
                  rating={5}
                  showValue
                  verified
                  verifiedLabel="Patient Trust"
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
                  <p className={styles.floatingStatValue}>A&ndash;Z Care</p>
                  <p className={styles.floatingStatLabel}>
                    Sealed Remedy Delivery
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
