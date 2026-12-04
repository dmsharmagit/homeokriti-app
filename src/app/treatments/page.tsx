/**
 * Homeokriti A–Z Treatments Directory Route (/treatments)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { Metadata } from "next";
import { Suspense } from "react";
import { BookOpenIcon, LeafIcon } from "@/components/icons";
import { ConversionCTASection } from "@/components/sections";
import { Badge, Breadcrumbs, Skeleton } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { DISEASES } from "@/data/diseases";
import { TreatmentsDirectory } from "./TreatmentsDirectory";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "A–Z Homeopathy Treatments Directory",
  description: `Explore ${DISEASES.length} authentic classical constitutional homeopathy guides from A to Z—covering skin, respiratory, hormonal, digestive, joint, and sleep conditions.`,
  alternates: {
    canonical: `${CLINIC_CONFIG.siteUrl}/treatments`,
  },
};

function DirectoryFallback() {
  return (
    <div className={styles.skeletonFallback} aria-label="Loading treatments">
      <Skeleton variant="card" />
      <Skeleton variant="card" />
      <Skeleton variant="card" />
    </div>
  );
}

export default function TreatmentsPage() {
  return (
    <main className={styles.main}>
      <div className={styles.pageStack}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "A–Z Treatments" },
          ]}
        />

        <section aria-labelledby="treatments-heading" className={styles.heroCard}>
          <div className={styles.heroBadgeRow}>
            <Badge variant="brand" icon={<BookOpenIcon size={14} />}>
              A&ndash;Z Condition Reference
            </Badge>
            <Badge variant="gold" icon={<LeafIcon size={14} />}>
              {DISEASES.length} Integrative &amp; Constitutional Guides
            </Badge>
          </div>

          <h1 id="treatments-heading" className={styles.pageTitle}>
            A&ndash;Z Classical &amp; Integrative Homeopathy Treatments
          </h1>

          <p className={styles.pageLead}>
            Browse {DISEASES.length} conditions alphabetically from A to Z, filter
            by clinical care pillar (including Critical Supportive Care and Growth,
            Weight &amp; Sports), or search by symptom.
          </p>
        </section>

        <Suspense fallback={<DirectoryFallback />}>
          <TreatmentsDirectory />
        </Suspense>

        <ConversionCTASection whatsAppHref={CLINIC_CONFIG.whatsAppHref} />
      </div>
    </main>
  );
}
