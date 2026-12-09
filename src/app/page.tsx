/**
 * Homeokriti Clinic Platform — Public Homepage
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { Metadata } from "next";
import { ArrowRightIcon, BookOpenIcon, SparklesIcon } from "@/components/icons";
import {
  AboutDoctorSection,
  AzQuickBar,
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
  ConditionCard,
  Reveal,
  type AccordionItem,
} from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  getAllDiseases,
  getAllTestimonials,
  getHomePage,
  getSiteSettings,
} from "@/lib/contentService";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  alternates: {
    canonical: CLINIC_CONFIG.siteUrl,
  },
};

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

export default async function Home() {
  const [allDiseases, allStories, siteSettings, homePage] = await Promise.all([
    getAllDiseases(),
    getAllTestimonials(),
    getSiteSettings(),
    getHomePage(),
  ]);
  const diseaseBySlug = new Map(
    allDiseases.map((disease) => [disease.slug, disease]),
  );
  const featuredConditions = FEATURED_SLUGS.map((slug) =>
    diseaseBySlug.get(slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const topRecoveryStory =
    allStories.find((story) => story.featuredSpotlight) ?? allStories[0];

  return (
    <main className="hk-page-main">
      {/* 1. Bespoke Asymmetric Hero Mesh & Floating Trust Card */}
      <div className="hk-band-hero">
        <div className="hk-band-inner">
          <HeroSection
            diseaseCount={allDiseases.length}
            homePage={homePage}
            siteSettings={siteSettings}
            featuredStory={topRecoveryStory}
          />
        </div>
      </div>

      {/* 2. Interactive Healing Storytelling (Warm Cream Band) */}
      <div className="hk-band-cream">
        <div className="hk-band-inner">
          <section id="healing-approach" className="hk-anchor-section">
            <HealingStorySection />
          </section>
        </div>
      </div>

      {/* 3. Signature Inverse Forest-Emerald Band: The Homeokriti Method */}
      <section id="homeokriti-method" className="hk-anchor-section">
        <HomeokritiMethodSection fullBleed />
      </section>

      {/* 4. Featured Chronic Conditions + A–Z Quick Bar (Botanical Cream Band) */}
      <div className={cn("hk-band-cream", "hk-band-with-backdrop")}>
        <BotanicalBackdrop variant="botanical-watermark" intensity="subtle" />
        <div className="hk-band-inner">
          <Reveal>
            <section
              aria-labelledby="featured-conditions-heading"
              className="hk-section-block"
            >
              <div className="hk-section-header-row">
                <div className="hk-section-header-text">
                  <div className="hk-eyebrow-row">
                    <Badge variant="brand" icon={<BookOpenIcon size={14} />}>
                      A&ndash;Z Clinical Guides
                    </Badge>
                    <Badge variant="accent" size="sm">
                      {allDiseases.length} Conditions Covered
                    </Badge>
                  </div>
                  <h2
                    id="featured-conditions-heading"
                    className="hk-section-title"
                  >
                    Focused Constitutional Care Across Chronic Specialties
                  </h2>
                  <p className="hk-section-subtitle">
                    Explore individualized homeopathic perspectives, symptom
                    patterns, realistic healing timelines, and lifestyle regimens.
                  </p>
                </div>

                <ButtonLink
                  href="/treatments"
                  variant="outline"
                  size="md"
                  trailingIcon={<ArrowRightIcon size={16} />}
                >
                  View All {allDiseases.length} Conditions
                </ButtonLink>
              </div>

              <div className="hk-conditions-grid">
                {featuredConditions.map((disease, index) => (
                  <Reveal key={disease.slug} delay={index * 60}>
                    <ConditionCard disease={disease} />
                  </Reveal>
                ))}
              </div>

              <AzQuickBar diseaseCount={allDiseases.length} />
            </section>
          </Reveal>
        </div>
      </div>

      {/* 5. Deep Forest-Emerald Inverse Band: Critical, Growth & Sports Care */}
      <section id="supportive-care" className="hk-anchor-section">
        <SupportiveCareShowcaseSection fullBleed diseases={allDiseases} />
      </section>

      {/* 6. Personal Lead Physician Branding & Why Homeokriti (Soft Surface Band) */}
      <div className="hk-band-subtle">
        <div className="hk-band-inner">
          <section id="why-homeokriti" className="hk-anchor-section">
            <div id="about-doctor" className="hk-anchor-section">
              <AboutDoctorSection
                diseaseCount={allDiseases.length}
                homePage={homePage}
                siteSettings={siteSettings}
              />
            </div>
          </section>
        </div>
      </div>

      {/* 7. Deep Forest-Emerald Inverse Band: Privacy-First Patient Stories */}
      <section id="patient-stories" className="hk-anchor-section">
        <DiseaseTestimonialsSection
          surface="inverse"
          fullBleed
          stories={allStories}
        />
      </section>

      {/* 8. Homeopathy Myths vs Facts FAQ (Warm Cream Band) */}
      <div className="hk-band-cream">
        <div className="hk-band-inner">
          <Reveal>
            <section
              id="myths-facts"
              aria-labelledby="myths-facts-heading"
              className={cn("hk-faq-surface", "hk-anchor-section")}
            >
              <BotanicalBackdrop
                variant="botanical-watermark"
                intensity="subtle"
              />

              <div className="hk-faq-inner">
                <div className="hk-section-header-text">
                  <div className="hk-eyebrow-row">
                    <Badge variant="brand" icon={<SparklesIcon size={14} />}>
                      Evidence &amp; Clarity
                    </Badge>
                  </div>
                  <h2 id="myths-facts-heading" className="hk-section-title">
                    Homeopathy Myths vs. Facts
                  </h2>
                  <p className="hk-section-subtitle">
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

      {/* 9. Rich Inverse Conversion CTA Banner */}
      <div className="hk-band-final-cta">
        <div className="hk-band-inner">
          <ConversionCTASection
            homePage={homePage}
            siteSettings={siteSettings}
            whatsAppHref={siteSettings.whatsAppHref}
          />
        </div>
      </div>
    </main>
  );
}
