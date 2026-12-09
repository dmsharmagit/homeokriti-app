/**
 * Homeokriti Root Layout & Global Clinic Shell
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
import { ClinicShell } from "@/components/sections";
import { BookingProvider } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import type { SiteSettingsData } from "@/data/siteContent";
import { resolveAbsoluteSiteUrl, resolveSchemaLogoUrl } from "@/lib/brandLogo";
import { getAllDiseases, getSiteSettings } from "@/lib/contentService";
import "@/styles/globals.scss";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const siteSettings = await getSiteSettings();
  const doctorDisplayTitle = `${siteSettings.doctorName} (${siteSettings.doctorQualification})`;

  return {
    metadataBase: new URL(CLINIC_CONFIG.siteUrl),
    title: {
      default: `${siteSettings.clinicLegalName} — ${doctorDisplayTitle}`,
      template: `%s | ${siteSettings.clinicName} — ${siteSettings.doctorName} (BHMS)`,
    },
    description:
      `${siteSettings.clinicName} — Classical & Integrative Homoeopathy Clinic in ${siteSettings.clinicAddressShort}, led by ${doctorDisplayTitle}. Constitutional case-taking for chronic & autoimmune disorders, integrative oncology/diabetes/BP supportive care, women's hormonal health, pediatric growth, and dope-free sports recovery.`,
    keywords: [
      siteSettings.clinicName,
      siteSettings.doctorName,
      "BHMS Panjab University Chandigarh",
      "classical homeopathy clinic Faridabad",
      "Jawahar Colony NIT Faridabad homeopathy",
      "constitutional homeopathy",
      "integrative oncology supportive care homeopathy",
      "PCOD thyroid homeopathy",
      "psoriasis eczema steroid-free treatment",
      "dope-free sports recovery homeopathy",
    ],
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: CLINIC_CONFIG.siteUrl,
      siteName: siteSettings.clinicLegalName,
      title: `${siteSettings.clinicLegalName} — ${doctorDisplayTitle}`,
      description:
        `Individualized classical and integrative homeopathic care led by ${doctorDisplayTitle} in ${siteSettings.clinicAddressShort} & global video consultations.`,
      images: [
        {
          url: MEDIA_ASSETS.holisticConsultation.src,
          width: MEDIA_ASSETS.holisticConsultation.width,
          height: MEDIA_ASSETS.holisticConsultation.height,
          alt: MEDIA_ASSETS.holisticConsultation.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteSettings.clinicLegalName} — ${siteSettings.doctorName} (BHMS)`,
      description:
        `Classical constitutional & integrative homeopathy in ${siteSettings.clinicAddressShort} and worldwide telehealth.`,
      images: [MEDIA_ASSETS.holisticConsultation.src],
    },
  };
}

const themeInitScript = `(function(){try{var k="homeokriti-theme";var t=localStorage.getItem(k);if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);}else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

function buildClinicAndPhysicianJsonLd(
  schemaLogoUrl: string,
  siteSettings: SiteSettingsData,
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${CLINIC_CONFIG.siteUrl}/#clinic`,
        name: siteSettings.clinicLegalName,
        alternateName: siteSettings.clinicName,
        url: CLINIC_CONFIG.siteUrl,
        logo: {
          "@type": "ImageObject",
          "@id": `${CLINIC_CONFIG.siteUrl}/#logo`,
          url: schemaLogoUrl,
          contentUrl: schemaLogoUrl,
          caption: siteSettings.clinicLegalName,
        },
        description:
          "Classical & Integrative Homoeopathy Clinic offering constitutional case-taking, chronic & autoimmune support, women's hormonal balance, pediatric growth, dope-free sports recovery, and respectful supportive care in NIT, Faridabad & telehealth.",
        telephone: `+${siteSettings.whatsappNumber}`,
        email: CLINIC_CONFIG.email,
        image: MEDIA_ASSETS.clinicInterior.src,
        medicalSpecialty: "Homeopathy",
        isAcceptingNewPatients: true,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteSettings.clinicAddress,
          addressLocality: CLINIC_CONFIG.address.addressLocality,
          addressRegion: CLINIC_CONFIG.address.addressRegion,
          postalCode: CLINIC_CONFIG.address.postalCode,
          addressCountry: CLINIC_CONFIG.address.addressCountry,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "14:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "16:30",
            closes: "19:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday"],
            opens: "10:00",
            closes: "14:00",
          },
        ],
        physician: {
          "@id": `${CLINIC_CONFIG.siteUrl}/#lead-physician`,
        },
        availableService: [
          {
            "@type": "MedicalTherapy",
            name: "Classical Constitutional Case-Taking",
          },
          {
            "@type": "MedicalTherapy",
            name: "Integrative Supportive Care (Oncology, Diabetes, Hypertension)",
          },
          {
            "@type": "MedicalTherapy",
            name: "Women's Hormonal Health & Pediatric Wellness",
          },
          {
            "@type": "MedicalTherapy",
            name: "Dope-Free Sports Recovery & Growth Support",
          },
        ],
      },
      {
        "@type": "Physician",
        "@id": `${CLINIC_CONFIG.siteUrl}/#lead-physician`,
        name: siteSettings.doctorName,
        honorificSuffix: "BHMS",
        jobTitle: CLINIC_CONFIG.leadPhysician.role,
        medicalSpecialty: "Homeopathy",
        hasCredential: siteSettings.doctorQualification,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: CLINIC_CONFIG.leadPhysician.university,
        },
        knowsAbout: [...CLINIC_CONFIG.leadPhysician.clinicalFocus],
        worksFor: {
          "@id": `${CLINIC_CONFIG.siteUrl}/#clinic`,
        },
        workLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            streetAddress: siteSettings.clinicAddress,
            addressLocality: CLINIC_CONFIG.address.addressLocality,
            addressRegion: CLINIC_CONFIG.address.addressRegion,
            addressCountry: CLINIC_CONFIG.address.addressCountry,
          },
        },
        image: resolveAbsoluteSiteUrl(siteSettings.doctorPortraitUrl),
      },
    ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [diseases, siteSettings] = await Promise.all([
    getAllDiseases(),
    getSiteSettings(),
  ]);
  const logoSrc = siteSettings.logoUrl;
  const schemaLogoUrl = resolveSchemaLogoUrl(logoSrc);
  const clinicAndPhysicianJsonLd = buildClinicAndPhysicianJsonLd(
    schemaLogoUrl,
    siteSettings,
  );
  const gaMeasurementId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";

  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(clinicAndPhysicianJsonLd),
          }}
        />
      </head>
      <body>
        <BookingProvider diseases={diseases} siteSettings={siteSettings}>
          <ClinicShell logoSrc={logoSrc} siteSettings={siteSettings}>
            {children}
          </ClinicShell>
        </BookingProvider>

        {gaMeasurementId ? (
          <>
            <Script
              id="ga4-gtag-src"
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaMeasurementId)});`}
            </Script>
          </>
        ) : null}

        {metaPixelId ? (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(metaPixelId)});
fbq('track', 'PageView');`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
