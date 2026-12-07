/**
 * Homeokriti Disease Detail — Graceful Not Found View
 * Author: Mohit Sharma
 * Date: 2026-12-04
 */
import { ArrowRightIcon, SearchIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import { getAllDiseases } from "@/lib/contentService";

export default async function TreatmentNotFound() {
  const diseases = await getAllDiseases();

  return (
    <main className="hk-page-padded">
      <div className="hk-page-stack-compact">
        <section className="hk-section-card">
          <h1 className="hk-page-title">Condition Guide Not Found</h1>
          <p className="hk-prose-body">
            We could not find a treatment guide matching that URL. Explore our
            complete A&ndash;Z classical &amp; integrative homeopathy directory
            to browse all {diseases.length} condition guides.
          </p>
          <div className="hk-eyebrow-row">
            <ButtonLink
              href="/treatments"
              variant="primary"
              leadingIcon={<SearchIcon size={16} />}
              trailingIcon={<ArrowRightIcon size={16} />}
            >
              Browse A&ndash;Z Treatments
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              Return Home
            </ButtonLink>
          </div>
        </section>
      </div>
    </main>
  );
}
