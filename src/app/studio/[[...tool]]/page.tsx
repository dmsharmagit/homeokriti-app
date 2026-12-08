/**
 * Homeokriti Embedded Sanity Studio Route (/studio)
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Full-screen visual CMS editor mounted via `next-sanity/studio` (`<NextStudio />`).
 * Global layout chrome (Navbar, Footer, MobileStickyBar) is automatically suppressed
 * by `ClinicShell` when `pathname.startsWith('/studio')`.
 */
import type { Metadata, Viewport } from "next";
import { metadata as studioMetadata, viewport as studioViewport } from "next-sanity/studio";
import { ArrowRightIcon, ShieldCheckIcon } from "@/components/icons";
import { AlertBanner, Badge, BrandLogo, ButtonLink } from "@/components/ui";
import { isSanityConfigured } from "@/lib/sanity";
import { StudioClient } from "./StudioClient";
import styles from "./StudioPage.module.scss";

export const metadata: Metadata = {
  ...studioMetadata,
  title: "Homeokriti Clinical CMS Studio",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  ...studioViewport,
};

export function generateStaticParams() {
  return [{ tool: [""] }];
}

export default function StudioPage() {
  if (!isSanityConfigured()) {
    return (
      <main className={styles.setupViewport}>
        <section
          aria-labelledby="studio-setup-heading"
          className={styles.setupCard}
        >
          <div className={styles.setupHeader}>
            <BrandLogo size="md" tagline="Clinical CMS Studio" />

            <div className={styles.badgeRow}>
              <Badge variant="brand" icon={<ShieldCheckIcon size={14} />}>
                Sanity Studio Ready
              </Badge>
              <Badge variant="info" size="sm">
                Automatic Static Fallback Active
              </Badge>
            </div>

            <h1 id="studio-setup-heading" className={styles.title}>
              Connect Sanity Project ID to Open Visual CMS
            </h1>
            <p className={styles.lead}>
              All public clinic pages are currently running safely on built-in
              static defaults. Add your Sanity project credentials to{" "}
              <code>.env.local</code> and restart the Next.js server to launch
              the embedded visual editor at <code>/studio</code>.
            </p>
          </div>

          <AlertBanner variant="info" title="Required Environment Variables">
            Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> in <code>.env.local</code>{" "}
            and whitelist your app origin inside Sanity Manage &rarr; API &rarr;
            CORS Origins.
          </AlertBanner>

          <pre className={styles.envBlock}>
            {`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id\nNEXT_PUBLIC_SANITY_DATASET=production\nSANITY_API_READ_TOKEN=your_read_token\nSANITY_REVALIDATE_SECRET=your_webhook_secret`}
          </pre>

          <div className={styles.actionsRow}>
            <ButtonLink
              href="/"
              variant="primary"
              size="md"
              trailingIcon={<ArrowRightIcon size={16} />}
            >
              Return to Clinic Homepage
            </ButtonLink>
            <ButtonLink href="/treatments" variant="outline" size="md">
              Browse A&ndash;Z Treatments
            </ButtonLink>
          </div>
        </section>
      </main>
    );
  }

  return <StudioClient />;
}
