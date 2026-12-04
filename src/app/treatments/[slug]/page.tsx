/**
 * Homeokriti Dynamic SEO Disease Detail Page (/treatments/[slug])
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ActivityIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  LeafIcon,
  LockIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
} from "@/components/icons";
import { ConversionCTASection } from "@/components/sections";
import {
  Accordion,
  AlertBanner,
  Badge,
  Breadcrumbs,
  Card,
  ClinicalImage,
  PrivacyAvatar,
  RatingStars,
  Reveal,
  type AccordionItem,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  DISEASES,
  getDiseaseBySlug,
  getRelatedDiseases,
} from "@/data/diseases";
import { getFeaturedTestimonialForCategory } from "@/data/testimonials";
import { ConditionBookingCard } from "./ConditionBookingCard";
import styles from "./page.module.scss";

interface TreatmentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DISEASES.map((disease) => ({
    slug: disease.slug,
  }));
}

export async function generateMetadata({
  params,
}: TreatmentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const disease = getDiseaseBySlug(slug);

  if (!disease) {
    return {
      title: "Condition Not Found",
      description:
        "Browse the Homeokriti A–Z homeopathy treatments directory for complete clinical guides.",
    };
  }

  const pageUrl = `${CLINIC_CONFIG.siteUrl}/treatments/${disease.slug}`;

  return {
    title: `${disease.name} — Classical Homeopathy Care`,
    description: disease.shortSummary,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${disease.name} | Homeokriti Homeopathy`,
      description: disease.shortSummary,
      images: [
        {
          url: disease.imageUrl,
          alt: disease.imageAlt,
        },
      ],
    },
  };
}

export default async function TreatmentDetailPage({
  params,
}: TreatmentDetailPageProps) {
  const { slug } = await params;
  const disease = getDiseaseBySlug(slug);

  if (!disease) {
    notFound();
  }

  const faqItems: AccordionItem[] = disease.faqs.map((faq, index) => ({
    id: `${disease.slug}-faq-${index}`,
    title: faq.question,
    content: faq.answer,
  }));

  const relatedStory = getFeaturedTestimonialForCategory(
    disease.testimonialCategory,
  );
  const relatedDiseases = getRelatedDiseases(disease, 3);
  const canonicalUrl = `${CLINIC_CONFIG.siteUrl}/treatments/${disease.slug}`;

  const medicalWebPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: `${disease.name} — Classical Constitutional Homeopathy Guide`,
    description: disease.shortSummary,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    dateModified: CLINIC_CONFIG.lastUpdatedIso,
    about: {
      "@type": "MedicalCondition",
      name: disease.name,
      signOrSymptom: disease.commonSymptoms.map((symptom) => ({
        "@type": "MedicalSymptom",
        name: symptom,
      })),
    },
    author: {
      "@type": "Physician",
      name: CLINIC_CONFIG.leadPhysician.name,
      medicalSpecialty: "Homeopathy",
    },
    publisher: {
      "@type": "MedicalClinic",
      name: CLINIC_CONFIG.clinicLegalName,
      url: CLINIC_CONFIG.siteUrl,
    },
  };

  const faqPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: disease.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalWebPageJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageJsonLd),
        }}
      />

      <div className={styles.pageStack}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "A–Z Treatments", href: "/treatments" },
            {
              label: `${disease.letter} Conditions`,
              href: `/treatments?letter=${disease.letter}`,
            },
            { label: disease.name },
          ]}
        />

        <div className={styles.detailLayout}>
          {/* Main Clinical Guide Content */}
          <article className={styles.articleColumn}>
            <Reveal>
              <header className={styles.heroCard}>
                <div className={styles.badgeRow}>
                  <Badge variant="brand" size="sm">
                    Letter {disease.letter}
                  </Badge>
                  <Badge variant="accent" size="sm">
                    {disease.pillar}
                  </Badge>
                  <Badge
                    variant={
                      disease.careType === "Integrative Supportive Care"
                        ? "gold"
                        : disease.careType === "Metabolic & Performance Program"
                          ? "accent"
                          : "success"
                    }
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

                <h1 className={styles.conditionTitle}>{disease.name}</h1>

                <p className={styles.conditionSummary}>
                  {disease.shortSummary}
                </p>

                <div className={styles.imageFrame}>
                  <ClinicalImage
                    src={disease.imageUrl}
                    alt={disease.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 60vw"
                    className={styles.conditionImage}
                  />
                </div>

                <div className={styles.timelineStrip}>
                  <span className={styles.timelineIcon} aria-hidden="true">
                    <ClockIcon size={18} />
                  </span>
                  <div>
                    <p className={styles.timelineLabel}>
                      Estimated Clinical Timeline
                    </p>
                    <p className={styles.timelineText}>
                      {disease.estimatedTimeline}
                    </p>
                  </div>
                </div>
              </header>
            </Reveal>

            <Reveal>
              <AlertBanner
                variant={
                  disease.careType === "Integrative Supportive Care"
                    ? "info"
                    : "brand"
                }
                title="Integrative & Supportive Care Protocol"
              >
                {disease.integrativeSupportNote}
              </AlertBanner>
            </Reveal>

            {/* Common Symptoms Checklist */}
            <Reveal>
              <section
                aria-labelledby="symptoms-heading"
                className={styles.sectionCard}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon} aria-hidden="true">
                    <ActivityIcon size={20} />
                  </span>
                  <h2 id="symptoms-heading" className={styles.sectionTitle}>
                    Common Symptom Patterns We Evaluate
                  </h2>
                </div>

                <ul className={styles.checklist}>
                  {disease.commonSymptoms.map((symptom) => (
                    <li key={symptom} className={styles.checklistItem}>
                      <span className={styles.checkIcon} aria-hidden="true">
                        <CheckCircleIcon size={18} />
                      </span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {/* Classical Homeopathic Constitutional Approach */}
            <Reveal>
              <section
                aria-labelledby="approach-heading"
                className={styles.sectionCard}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon} aria-hidden="true">
                    <StethoscopeIcon size={20} />
                  </span>
                  <h2 id="approach-heading" className={styles.sectionTitle}>
                    Classical Homeopathic Constitutional Approach
                  </h2>
                </div>

                <p className={styles.proseBody}>
                  {disease.homeopathicPerspective}
                </p>
              </section>
            </Reveal>

            {/* Lifestyle & Diet Regimen */}
            <Reveal>
              <section
                aria-labelledby="regimen-heading"
                className={styles.sectionCard}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon} aria-hidden="true">
                    <BookOpenIcon size={20} />
                  </span>
                  <h2 id="regimen-heading" className={styles.sectionTitle}>
                    Supportive Diet &amp; Lifestyle Regimen
                  </h2>
                </div>

                <ul className={styles.checklist}>
                  {disease.lifestyleAndNutrition.map((step) => (
                    <li key={step} className={styles.checklistItem}>
                      <span className={styles.checkIcon} aria-hidden="true">
                        <LeafIcon size={18} />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {/* Condition-Specific FAQs */}
            <Reveal>
              <section
                aria-labelledby="condition-faq-heading"
                className={styles.sectionCard}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon} aria-hidden="true">
                    <CheckCircleIcon size={20} />
                  </span>
                  <h2
                    id="condition-faq-heading"
                    className={styles.sectionTitle}
                  >
                    Frequently Asked Questions About {disease.name}
                  </h2>
                </div>

                <Accordion
                  items={faqItems}
                  defaultOpenIds={faqItems[0] ? [faqItems[0].id] : []}
                />
              </section>
            </Reveal>

            {/* Related Privacy-Blurred Patient Story */}
            <Reveal>
              <section
                aria-labelledby="patient-experience-heading"
                className={styles.sectionCard}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionIcon} aria-hidden="true">
                    <LockIcon size={20} />
                  </span>
                  <h2
                    id="patient-experience-heading"
                    className={styles.sectionTitle}
                  >
                    Related Privacy-Protected Patient Journey
                  </h2>
                </div>

                <div className={styles.testimonialCard}>
                  <div className={styles.testimonialTop}>
                    <PrivacyAvatar
                      src={relatedStory.avatarSrc}
                      alt={relatedStory.avatarAlt}
                      initials={relatedStory.initials}
                      blurred
                      size="lg"
                    />
                    <div className={styles.testimonialMeta}>
                      <p className={styles.patientLabel}>
                        {relatedStory.patientLabel}
                      </p>
                      <Badge
                        variant="info"
                        size="sm"
                        icon={<LockIcon size={12} />}
                      >
                        Patient Identity Protected
                      </Badge>
                    </div>
                  </div>

                  <p className={styles.testimonialQuote}>
                    &ldquo;{relatedStory.story}&rdquo;
                  </p>

                  <div className={styles.testimonialFooter}>
                    <RatingStars rating={relatedStory.rating} verified />
                    <span className={styles.outcomeLabel}>
                      {relatedStory.outcomeSummary}
                    </span>
                    <Badge
                      variant="accent"
                      size="sm"
                      icon={<ClockIcon size={12} />}
                    >
                      {relatedStory.durationPill}
                    </Badge>
                  </div>
                </div>
              </section>
            </Reveal>
          </article>

          {/* Sticky Booking Card Sidebar */}
          <ConditionBookingCard
            conditionSlug={disease.slug}
            conditionName={disease.name}
            category={disease.pillar}
            careType={disease.careType}
          />
        </div>

        {/* Related Conditions */}
        <Reveal>
          <section
            aria-labelledby="related-conditions-heading"
            className={styles.sectionCard}
          >
            <h2
              id="related-conditions-heading"
              className={styles.sectionTitle}
            >
              Explore Related A&ndash;Z Guides
            </h2>
            <div className={styles.relatedGrid}>
              {relatedDiseases.map((related) => (
                <Link
                  key={related.slug}
                  href={`/treatments/${related.slug}`}
                  className={styles.relatedLink}
                >
                  <Card
                    hoverable
                    elevation="sm"
                    image={{
                      src: related.imageUrl,
                      alt: related.imageAlt,
                      aspectRatio: "16/9",
                      overlayBadge: (
                        <Badge
                          variant={
                            related.careType === "Integrative Supportive Care"
                              ? "gold"
                              : related.careType ===
                                  "Metabolic & Performance Program"
                                ? "accent"
                                : "brand"
                          }
                          size="sm"
                        >
                          {related.careType}
                        </Badge>
                      ),
                    }}
                    eyebrow={related.pillar}
                    title={related.name}
                    badge={
                      <Badge variant="brand" size="sm">
                        {related.letter}
                      </Badge>
                    }
                    footer={
                      <span className={styles.relatedFooter}>
                        <span>Read guide</span>
                        <ArrowRightIcon size={14} />
                      </span>
                    }
                    className={styles.relatedCard}
                  >
                    <p className={styles.proseBody}>{related.shortSummary}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        <ConversionCTASection whatsAppHref={CLINIC_CONFIG.whatsAppHref} />
      </div>
    </main>
  );
}
