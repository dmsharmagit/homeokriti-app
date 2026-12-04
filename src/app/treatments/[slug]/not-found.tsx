/**
 * Homeokriti Disease Detail — Graceful Not Found View
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import { ArrowRightIcon, SearchIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import styles from "./page.module.scss";

export default function TreatmentNotFound() {
  return (
    <main className={styles.main}>
      <div className={styles.pageStack}>
        <section className={styles.sectionCard}>
          <h1 className={styles.conditionTitle}>Condition Guide Not Found</h1>
          <p className={styles.proseBody}>
            We could not find a treatment guide matching that URL. Explore our
            complete A&ndash;Z classical homeopathy directory to browse all 44
            condition pages.
          </p>
          <div className={styles.badgeRow}>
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
