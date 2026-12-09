/**
 * Homeokriti Dynamic SEO Disease Detail Page (/treatments/[slug])
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ConditionBookingCard,
  ConversionCTASection,
  DEFAULT_DOCTOR_QUALIFICATION_BADGE,
  DiseaseJourneyView,
  DoctorAuthorityBar,
  StickyConditionCta,
} from "@/components/sections";
import { Breadcrumbs, ConditionCard, Reveal } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  getAllDiseaseSlugs,
  getDiseaseBySlug,
  getFeaturedTestimonialForDisease,
  getRelatedDiseases,
  getSiteSettings,
} from "@/lib/contentService";

interface TreatmentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllDiseaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TreatmentDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const disease = await getDiseaseBySlug(slug);

  if (!disease) {
    return {
      title: "Condition Not Found",
      description:
        "Browse the Homeokriti A–Z classical homeopathy directory led by Dr. Kritika Sharma (BHMS).",
    };
  }

  const pageUrl = `${CLINIC_CONFIG.siteUrl}/treatments/${disease.slug}`;
  const title = `${disease.name} — Homeopathy Care`;
  const description = `${disease.shortSummary} Individualized constitutional consultation with ${CLINIC_CONFIG.leadPhysician.displayTitle} at ${CLINIC_CONFIG.address.shortDisplay}.`;

  return {
    title,
    description,
    keywords: [
      disease.name,
      `${disease.name} homeopathy`,
      `${disease.name} classical homeopathy`,
      disease.category,
      disease.pillar,
      disease.careType,
      CLINIC_CONFIG.leadPhysician.name,
      "Homeokriti Faridabad",
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${disease.name} | ${CLINIC_CONFIG.clinicLegalName}`,
      description,
      images: [
        {
          url: disease.imageUrl,
          alt: disease.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${disease.name} | Homeokriti — Dr. Kritika Sharma (BHMS)`,
      description,
      images: [disease.imageUrl],
    },
  };
}

export default async function TreatmentDetailPage({
  params,
}: TreatmentDetailPageProps) {
  const { slug } = await params;
  const disease = await getDiseaseBySlug(slug);

  if (!disease) {
    notFound();
  }

  const [relatedStory, relatedDiseases, siteSettings] = await Promise.all([
    getFeaturedTestimonialForDisease(disease),
    getRelatedDiseases(disease, 3),
    getSiteSettings(),
  ]);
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
      honorificSuffix: "BHMS",
      hasCredential: CLINIC_CONFIG.leadPhysician.credential,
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: CLINIC_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "A–Z Treatments",
        item: `${CLINIC_CONFIG.siteUrl}/treatments`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${disease.letter} Conditions`,
        item: `${CLINIC_CONFIG.siteUrl}/treatments?letter=${disease.letter}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: disease.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <main className="hk-page-padded">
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      <div className="hk-page-stack-compact">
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

        <DoctorAuthorityBar
          conditionName={disease.name}
          doctorName={siteSettings.doctorName}
          doctorQualification={
            siteSettings.doctorQualification ===
            CLINIC_CONFIG.leadPhysician.credential
              ? DEFAULT_DOCTOR_QUALIFICATION_BADGE
              : siteSettings.doctorQualification
          }
          portraitSrc={siteSettings.doctorPortraitUrl}
          portraitAlt={siteSettings.doctorPortraitAlt}
        />

        <div className="hk-detail-layout">
          {/* Interactive Animated What -> Why -> Homeokriti Solution Journey */}
          <DiseaseJourneyView disease={disease} relatedStory={relatedStory} />

          {/* Sticky Booking Card Sidebar */}
          <ConditionBookingCard
            conditionSlug={disease.slug}
            conditionName={disease.name}
            category={disease.pillar}
            careType={disease.careType}
            relatedStory={relatedStory}
            whatsAppDigits={siteSettings.whatsappNumber}
            phoneDisplay={siteSettings.phoneDisplay}
          />
        </div>

        {/* Related Conditions */}
        <Reveal>
          <section
            aria-labelledby="related-conditions-heading"
            className="hk-section-card"
          >
            <h2
              id="related-conditions-heading"
              className="hk-section-card-title"
            >
              Explore Related A&ndash;Z Guides
            </h2>
            <div className="hk-conditions-grid-compact">
              {relatedDiseases.map((related, index) => (
                <ConditionCard
                  key={related.slug}
                  disease={related}
                  showTimeline={false}
                  staggerIndex={index}
                />
              ))}
            </div>
          </section>
        </Reveal>

        <ConversionCTASection
          siteSettings={siteSettings}
          conditionName={disease.name}
        />
      </div>

      <StickyConditionCta
        conditionSlug={disease.slug}
        conditionName={disease.name}
        whatsAppDigits={siteSettings.whatsappNumber}
        phoneDisplay={siteSettings.phoneDisplay}
      />
    </main>
  );
}
