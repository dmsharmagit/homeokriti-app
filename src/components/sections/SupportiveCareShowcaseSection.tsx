/**
 * Homeokriti Sections — Critical & Integrative Supportive Care + Growth & Sports Wellness
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Inverse forest-emerald showcase highlighting medically responsible integrative
 * care (Oncology Support, Diabetes, Hypertension) alongside Growth, Weight &
 * Dope-Free Sports Recovery programs.
 */
import Link from "next/link";
import {
  ActivityIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "@/components/icons";
import {
  Badge,
  BotanicalBackdrop,
  ClinicalImage,
  Reveal,
} from "@/components/ui";
import { DISEASES, type DiseaseCondition } from "@/data/diseases";
import { cn } from "@/lib/cn";
import styles from "./SupportiveCareShowcaseSection.module.scss";

const CRITICAL_SUPPORT_SLUGS = [
  "cancer-supportive-care",
  "diabetes-metabolic-support",
  "hypertension-blood-pressure",
] as const;

const GROWTH_SPORTS_SLUGS = [
  "obesity-weight-loss-reset",
  "weight-gain-assimilation",
  "height-growth-support",
  "sports-athletes-recovery",
] as const;

export interface SupportiveCareShowcaseSectionProps {
  /** Optional A–Z diseases catalog from Sanity/fallback contentService. */
  diseases?: readonly DiseaseCondition[];
  /** Renders full-width inverse band with inner container when true. */
  fullBleed?: boolean;
  className?: string;
}

function getConditionsFromSlugs(
  slugs: readonly string[],
  diseases: readonly DiseaseCondition[],
): DiseaseCondition[] {
  const bySlug = new Map(diseases.map((item) => [item.slug, item]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((item): item is DiseaseCondition => Boolean(item));
}

function ShowcaseCard({
  disease,
  delay,
}: {
  disease: DiseaseCondition;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <Link href={`/treatments/${disease.slug}`} className={styles.cardLink}>
        <article className={styles.inverseCard}>
          <div className={styles.cardMedia}>
            <ClinicalImage
              src={disease.imageUrl}
              alt={disease.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
              className={styles.cardMediaImg}
            />
            <div className={styles.cardMediaBadge}>
              <Badge variant="gold" size="sm">
                {disease.careType}
              </Badge>
            </div>
          </div>

          <div className={styles.cardBody}>
            <h3 className={styles.cardTitle}>{disease.name}</h3>
            <p className={styles.cardSummary}>{disease.shortSummary}</p>

            <p className={styles.cardProtocolNote}>
              {disease.integrativeSupportNote}
            </p>

            <div className={styles.cardFooter}>
              <span>{disease.pillar}</span>
              <ArrowRightIcon size={16} />
            </div>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}

export function SupportiveCareShowcaseSection({
  diseases = DISEASES,
  fullBleed = false,
  className,
}: SupportiveCareShowcaseSectionProps) {
  const criticalItems = getConditionsFromSlugs(
    CRITICAL_SUPPORT_SLUGS,
    diseases,
  );
  const growthSportsItems = getConditionsFromSlugs(
    GROWTH_SPORTS_SLUGS,
    diseases,
  );

  return (
    <Reveal>
      <section
        aria-labelledby="supportive-growth-heading"
        className={cn(
          styles.section,
          fullBleed ? styles.fullBleed : styles.contained,
          className,
        )}
      >
        <BotanicalBackdrop variant="inverse-filigree" />

        <div className={cn(styles.inner, fullBleed && styles.fullBleedInner)}>
          <header className={styles.headerRow}>
            <div className={styles.headerText}>
              <div className={styles.eyebrowRow}>
                <Badge variant="gold" icon={<ShieldCheckIcon size={14} />}>
                  Critical &amp; Integrative Supportive Care
                </Badge>
                <Badge variant="gold" icon={<SparklesIcon size={14} />}>
                  Growth, Weight &amp; Sports Wellness
                </Badge>
              </div>

              <h2 id="supportive-growth-heading" className={styles.title}>
                Co-Managed{" "}
                <span className={styles.titleAccent}>
                  Critical Care, Metabolic Reset
                </span>{" "}
                &amp; Athletic Resilience
              </h2>

              <p className={styles.subtitle}>
                Medically responsible constitutional protocols supporting
                oncology comfort, blood sugar, and blood pressure alongside your
                specialists—paired with steroid-free weight, growth, and
                dope-free sports recovery programs.
              </p>
            </div>

            <Link
              href="/treatments?pillar=Critical+%26+Supportive+Care"
              className={styles.headerActionLink}
            >
              <span>Browse Supportive Care Hub</span>
              <ArrowRightIcon size={16} />
            </Link>
          </header>

          {/* Group A: Critical & Integrative Supportive Care */}
          <div className={styles.groupBlock}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>
                Critical &amp; Integrative Supportive Care
              </h3>
              <span className={styles.groupCaption}>
                Co-managed transparently alongside oncology, endocrinology &amp;
                cardiology
              </span>
            </div>

            <div className={styles.criticalGrid}>
              {criticalItems.map((disease, index) => (
                <ShowcaseCard
                  key={disease.slug}
                  disease={disease}
                  delay={index * 70}
                />
              ))}
            </div>
          </div>

          {/* Group B: Growth, Weight & Sports Wellness */}
          <div className={styles.groupBlock}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>
                Growth, Weight &amp; Athletes Recovery Programs
              </h3>
              <span className={styles.groupCaption}>
                100% hormone-free, steroid-free &amp; WADA-compliant athletic
                support
              </span>
            </div>

            <div className={styles.growthGrid}>
              {growthSportsItems.map((disease, index) => (
                <ShowcaseCard
                  key={disease.slug}
                  disease={disease}
                  delay={index * 70}
                />
              ))}
            </div>
          </div>

          <aside className={styles.ethicsBanner}>
            <span className={styles.ethicsIcon} aria-hidden="true">
              <ActivityIcon size={18} />
            </span>
            <p>
              <strong>Integrative Clinical Ethics:</strong> Homeokriti never
              advises stopping life-saving oncology protocols, insulin,
              antihypertensives, or emergency care. Supportive constitutional
              dilutions work alongside your specialists to improve comfort,
              energy, and treatment resilience without false cure claims.
            </p>
          </aside>
        </div>
      </section>
    </Reveal>
  );
}

export default SupportiveCareShowcaseSection;
