/**
 * Homeokriti A–Z Treatments Directory Route (/treatments)
 * Author: Mohit Sharma
 * Date: 2026-12-04
 */
import type { Metadata } from "next";
import { Suspense } from "react";
import { BookOpenIcon, LeafIcon } from "@/components/icons";
import { ConversionCTASection } from "@/components/sections";
import { Badge, Breadcrumbs, Skeleton } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASE_PILLARS } from "@/data/diseases";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import { getAllDiseases, getSiteSettings } from "@/lib/contentService";
import { TreatmentsDirectory } from "./TreatmentsDirectory";

export async function generateMetadata(): Promise<Metadata> {
  const diseases = await getAllDiseases();
  const canonicalUrl = `${CLINIC_CONFIG.siteUrl}/treatments`;
  const title = `A–Z Homeopathy Treatments Directory (${diseases.length} Conditions)`;
  const description = `Explore ${diseases.length} classical and integrative homeopathy treatment guides across A–Z by ${CLINIC_CONFIG.leadPhysician.displayTitle} in ${CLINIC_CONFIG.address.shortDisplay}—covering ${DISEASE_PILLARS.join(", ")}.`;

  return {
    title,
    description,
    keywords: [
      "A to Z homeopathy treatments",
      CLINIC_CONFIG.leadPhysician.name,
      "constitutional homeopathy directory",
      ...DISEASE_PILLARS,
      "Faridabad homeopathy clinic",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${title} | ${CLINIC_CONFIG.clinicLegalName}`,
      description,
      images: [
        {
          url: MEDIA_ASSETS.botanicalRemedies.src,
          width: MEDIA_ASSETS.botanicalRemedies.width,
          height: MEDIA_ASSETS.botanicalRemedies.height,
          alt: MEDIA_ASSETS.botanicalRemedies.alt,
        },
      ],
    },
  };
}

function DirectoryFallback() {
  return (
    <div className="hk-skeleton-fallback" aria-label="Loading treatments">
      <Skeleton variant="card" />
      <Skeleton variant="card" />
      <Skeleton variant="card" />
    </div>
  );
}

export default async function TreatmentsPage() {
  const [diseases, siteSettings] = await Promise.all([
    getAllDiseases(),
    getSiteSettings(),
  ]);

  return (
    <main className="hk-page-padded">
      <div className="hk-page-stack">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "A–Z Treatments" },
          ]}
        />

        <section aria-labelledby="treatments-heading" className="hk-hero-card">
          <div className="hk-eyebrow-row">
            <Badge variant="brand" icon={<BookOpenIcon size={14} />}>
              A&ndash;Z Condition Reference
            </Badge>
            <Badge variant="gold" icon={<LeafIcon size={14} />}>
              {diseases.length} Integrative &amp; Constitutional Guides
            </Badge>
          </div>

          <h1 id="treatments-heading" className="hk-page-title">
            A&ndash;Z Classical &amp; Integrative Homeopathy Treatments
          </h1>

          <p className="hk-page-lead">
            Filter all {diseases.length} conditions led by{" "}
            <strong>{CLINIC_CONFIG.leadPhysician.displayTitle}</strong>{" "}
            alphabetically from A to Z, by Clinical Care Pillar, specialty, or
            live symptom search—instantaneously without page reloads.
          </p>
        </section>

        <Suspense fallback={<DirectoryFallback />}>
          <TreatmentsDirectory diseases={diseases} />
        </Suspense>

        <ConversionCTASection
          siteSettings={siteSettings}
          whatsAppHref={siteSettings.whatsAppHref}
        />
      </div>
    </main>
  );
}
