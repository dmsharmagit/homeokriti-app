/**
 * Homeokriti Clinic Platform — Public Homepage
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  ClockIcon,
  SparklesIcon,
} from "@/components/icons";
import {
  AboutDoctorSection,
  ConversionCTASection,
  DiseaseTestimonialsSection,
  HealingStorySection,
  HeroSection,
  HomeokritiMethodSection,
  SupportiveCareShowcaseSection,
} from "@/components/sections";
import {
  Accordion,
  Badge,
  BotanicalBackdrop,
  ButtonLink,
  Card,
  Reveal,
  type AccordionItem,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  ALPHABET_LETTERS,
  DISEASES,
  getDiseaseBySlug,
  getLetterCounts,
} from "@/data/diseases";
import { cn } from "@/lib/cn";
import styles from "./page.module.scss";

const FEATURED_SLUGS = [
  "psoriasis",
  "pcod-pcos",
  "migraine",
  "hair-fall-alopecia",
  "allergic-rhinitis",
  "ibs",
] as const;

const MYTHS_VS_FACTS_ITEMS: readonly AccordionItem[] = [
  {
    id: "onion-garlic-coffee",
    title:
      "Myth vs. Fact: Must I stop eating onions, garlic, tea, or coffee completely?",
    subtitle: "Dietary timing & sublingual absorption",
    badge: (
      <Badge variant="brand" size="sm">
        Common Myth
      </Badge>
    ),
    content:
      "Myth: You must permanently give up onions, garlic, or coffee. Fact: You do not need lifelong dietary bans. Simply avoid strong flavors like raw onion, mint toothpaste, camphor, or coffee for 20 minutes before and after dissolving sweet globules under your tongue so sublingual absorption stays clear.",
  },
  {
    id: "healing-timeline",
    title:
      "Myth vs. Fact: Does classical homeopathy always take years to show results?",
    subtitle: "Acute vs. chronic constitutional recovery timelines",
    badge: (
      <Badge variant="info" size="sm">
        Timeline Clarity
      </Badge>
    ),
    content:
      "Acute flares such as acute sinusitis, acidity, or seasonal cough often begin easing within days. Longstanding chronic conditions like psoriasis, PCOD, or migraines typically show steady symptom calming within 4–8 weeks while deeper constitutional resilience consolidates across 3–9 months depending on chronicity.",
  },
  {
    id: "safety-kids-elderly",
    title:
      "Is constitutional homeopathy safe for infants, pregnant women, and seniors?",
    subtitle: "Non-habit-forming micro-doses",
    badge: (
      <Badge variant="success" size="sm">
        Family Safe
      </Badge>
    ),
    content:
      "Yes. Properly prescribed classical homeopathic dilutions are gentle, non-sedating, steroid-free, and do not burden liver or renal clearance—making them suitable across infants, expectant mothers (under supervision), working adults, and senior citizens.",
  },
  {
    id: "alongside-conventional",
    title:
      "Can I take homeopathic remedies alongside thyroid, blood pressure, or asthma medicines?",
    subtitle: "Safe clinical co-management",
    badge: (
      <Badge variant="accent" size="sm">
        Co-Management
      </Badge>
    ),
    content:
      "Yes. Never stop essential prescribed thyroid hormones, inhalers, blood pressure, or diabetes medicines abruptly. Homeopathic remedies work cleanly alongside ongoing conventional treatment without chemical interactions; any dose review is guided objectively by lab reports and your treating physician.",
  },
  {
    id: "diabetes-globules",
    title:
      "Are sweet homeopathic globules harmful for patients managing diabetes?",
    subtitle: "Negligible glycemic load & liquid drop option",
    badge: (
      <Badge variant="info" size="sm">
        Glycemic Fact
      </Badge>
    ),
    content:
      "Four tiny #30 globules weigh approximately 0.05 grams—less than a fraction of a grain of sugar—making their glycemic impact negligible. Even so, patients preferring zero sugar can request pure liquid-dilution drops at Homeokriti.",
  },
  {
    id: "steroid-free-guarantee",
    title:
      "Do homeopathic medicines contain hidden steroids or fast-acting painkillers?",
    subtitle: "Transparent sealed pharmacy standards",
    badge: (
      <Badge variant="success" size="sm">
        100% Steroid-Free
      </Badge>
    ),
    content:
      "Ethical classical homeopathy never uses steroids or crushed analgesics. Homeokriti dispenses exclusively sealed, GMP-certified German and Indian dilutions with complete remedy transparency recorded on your digital prescription.",
  },
];

export default function Home() {
  const featuredConditions = FEATURED_SLUGS.map((slug) =>
    getDiseaseBySlug(slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const letterCounts = getLetterCounts();

  return (
    <main className={styles.main}>
      {/* 1. Bespoke Asymmetric Hero Mesh & Floating Trust Card */}
      <div className={styles.bandHero}>
        <div className={styles.bandInner}>
          <HeroSection />
        </div>
      </div>

      {/* 2. Interactive Healing Storytelling (Warm Cream Band) */}
      <div className={styles.bandCream}>
        <div className={styles.bandInner}>
          <section id="healing-approach" className={styles.anchorSection}>
            <HealingStorySection />
          </section>
        </div>
      </div>

      {/* 3. Signature Inverse Forest-Emerald Band: The Homeokriti Method */}
      <section id="homeokriti-method" className={styles.anchorSection}>
        <HomeokritiMethodSection fullBleed />
      </section>

      {/* 4. Featured Chronic Conditions + A–Z Quick Bar (Botanical Cream Band) */}
      <div className={cn(styles.bandCream, styles.bandWithBackdrop)}>
        <BotanicalBackdrop variant="botanical-watermark" intensity="subtle" />
        <div className={styles.bandInner}>
          <Reveal>
            <section
              aria-labelledby="featured-conditions-heading"
              className={styles.sectionBlock}
            >
              <div className={styles.sectionHeaderRow}>
                <div className={styles.sectionHeaderText}>
                  <div className={styles.eyebrowRow}>
                    <Badge variant="brand" icon={<BookOpenIcon size={14} />}>
                      A&ndash;Z Clinical Guides
                    </Badge>
                    <Badge variant="accent" size="sm">
                      {DISEASES.length} Conditions Covered
                    </Badge>
                  </div>
                  <h2
                    id="featured-conditions-heading"
                    className={styles.sectionTitle}
                  >
                    Focused Constitutional Care Across Chronic Specialties
                  </h2>
                  <p className={styles.sectionSubtitle}>
                    Explore evidence-guided homeopathic perspectives, symptom
                    patterns, realistic healing timelines, and lifestyle regimens.
                  </p>
                </div>

                <ButtonLink
                  href="/treatments"
                  variant="outline"
                  size="md"
                  trailingIcon={<ArrowRightIcon size={16} />}
                >
                  View All {DISEASES.length} Conditions
                </ButtonLink>
              </div>

              <div className={styles.conditionsGrid}>
                {featuredConditions.map((disease, index) => (
                  <Reveal key={disease.slug} delay={index * 60}>
                    <Link
                      href={`/treatments/${disease.slug}`}
                      className={styles.conditionCardLink}
                    >
                      <Card
                        hoverable
                        elevation="sm"
                        image={{
                          src: disease.imageUrl,
                          alt: disease.imageAlt,
                          aspectRatio: "16/9",
                          overlayBadge: (
                            <Badge
                              variant={
                                disease.careType ===
                                "Integrative Supportive Care"
                                  ? "gold"
                                  : disease.careType ===
                                      "Metabolic & Performance Program"
                                    ? "accent"
                                    : "brand"
                              }
                              size="sm"
                            >
                              {disease.careType}
                            </Badge>
                          ),
                        }}
                        eyebrow={disease.pillar}
                        title={disease.name}
                        badge={
                          <Badge variant="brand" size="sm">
                            {disease.letter}
                          </Badge>
                        }
                        footer={
                          <div className={styles.conditionFooter}>
                            <span className={styles.conditionTimeline}>
                              <ClockIcon size={14} />
                              <span>Read clinical guide</span>
                            </span>
                            <ArrowRightIcon size={16} />
                          </div>
                        }
                        className={styles.conditionCard}
                      >
                        <p className={styles.conditionSummary}>
                          {disease.shortSummary}
                        </p>
                      </Card>
                    </Link>
                  </Reveal>
                ))}
              </div>

              <div className={styles.azQuickBarCard}>
                <div className={styles.azQuickHeader}>
                  <div>
                    <h3 className={styles.azQuickTitle}>
                      Browse Conditions Alphabetically (A&ndash;Z)
                    </h3>
                    <p className={styles.sectionSubtitle}>
                      Jump straight to any letter in our complete{" "}
                      {DISEASES.length}-condition homeopathy reference directory.
                    </p>
                  </div>
                  <Badge variant="info" size="sm">
                    All 26 Letters Active
                  </Badge>
                </div>

                <nav
                  aria-label="Quick A to Z Condition Links"
                  className={styles.azQuickList}
                >
                  <Link
                    href="/treatments"
                    className={cn(styles.azLinkChip, styles.azAllChip)}
                  >
                    All A&ndash;Z
                  </Link>
                  {ALPHABET_LETTERS.map((letter) => (
                    <Link
                      key={letter}
                      href={`/treatments?letter=${letter}`}
                      title={`Browse ${letterCounts[letter]} condition guide${letterCounts[letter] === 1 ? "" : "s"} starting with ${letter}`}
                      aria-label={`Browse conditions starting with ${letter} (${letterCounts[letter]})`}
                      className={styles.azLinkChip}
                    >
                      {letter}
                    </Link>
                  ))}
                </nav>
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      {/* 5. Deep Forest-Emerald Inverse Band: Critical, Growth & Sports Care */}
      <section id="supportive-care" className={styles.anchorSection}>
        <SupportiveCareShowcaseSection fullBleed />
      </section>

      {/* 6. Single-Doctor Personal Branding (Soft Surface Band) */}
      <div className={styles.bandSubtleSurface}>
        <div className={styles.bandInner}>
          <section id="about-doctor" className={styles.anchorSection}>
            <AboutDoctorSection />
          </section>
        </div>
      </div>

      {/* 6. Deep Forest-Emerald Inverse Band: Privacy-First Patient Stories */}
      <section id="patient-stories" className={styles.anchorSection}>
        <DiseaseTestimonialsSection surface="inverse" fullBleed />
      </section>

      {/* 7. Homeopathy Myths vs Facts FAQ (Warm Cream Band) */}
      <div className={styles.bandCream}>
        <div className={styles.bandInner}>
          <Reveal>
            <section
              id="myths-facts"
              aria-labelledby="myths-facts-heading"
              className={cn(styles.faqSurface, styles.anchorSection)}
            >
              <BotanicalBackdrop
                variant="botanical-watermark"
                intensity="subtle"
              />

              <div className={styles.faqInner}>
                <div className={styles.sectionHeaderText}>
                  <div className={styles.eyebrowRow}>
                    <Badge variant="brand" icon={<SparklesIcon size={14} />}>
                      Evidence &amp; Clarity
                    </Badge>
                  </div>
                  <h2 id="myths-facts-heading" className={styles.sectionTitle}>
                    Homeopathy Myths vs. Facts
                  </h2>
                  <p className={styles.sectionSubtitle}>
                    Clear, honest clinical answers on dietary rules, timelines,
                    safety across age groups, and co-management alongside
                    regular medicines.
                  </p>
                </div>

                <Accordion
                  items={MYTHS_VS_FACTS_ITEMS}
                  defaultOpenIds={["onion-garlic-coffee"]}
                />
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      {/* 8. Rich Inverse Conversion CTA Banner */}
      <div className={styles.bandFinalCta}>
        <div className={styles.bandInner}>
          <ConversionCTASection whatsAppHref={CLINIC_CONFIG.whatsAppHref} />
        </div>
      </div>
    </main>
  );
}
