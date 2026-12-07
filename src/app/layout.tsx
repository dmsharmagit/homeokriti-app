/**
 * Homeokriti Root Layout & Global Clinic Shell
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { ClinicShell } from "@/components/sections";
import { BookingProvider } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
import { resolveBrandLogoSrc, resolveSchemaLogoUrl } from "@/lib/brandLogo";
import { getAllDiseases } from "@/lib/contentService";
import "@/styles/globals.scss";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC_CONFIG.siteUrl),
  title: {
    default: `${CLINIC_CONFIG.clinicLegalName} — ${CLINIC_CONFIG.leadPhysician.displayTitle}`,
    template: `%s | Homeokriti — Dr. Kritika Sharma (BHMS)`,
  },
  description:
    "Homeokriti — Classical & Integrative Homoeopathy Clinic in Jawahar Colony, NIT, Faridabad, led by Dr. Kritika Sharma (BHMS — Panjab University, Chandigarh). Constitutional case-taking for chronic & autoimmune disorders, integrative oncology/diabetes/BP supportive care, women's hormonal health, pediatric growth, and dope-free sports recovery.",
  keywords: [
    "Homeokriti",
    "Dr. Kritika Sharma",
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
    siteName: CLINIC_CONFIG.clinicLegalName,
    title: `${CLINIC_CONFIG.clinicLegalName} — ${CLINIC_CONFIG.leadPhysician.displayTitle}`,
    description:
      "Individualized classical and integrative homeopathic care led by Dr. Kritika Sharma (BHMS, PU Chandigarh) in NIT, Faridabad & global video consultations.",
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
    title: `${CLINIC_CONFIG.clinicLegalName} — Dr. Kritika Sharma (BHMS)`,
    description:
      "Classical constitutional & integrative homeopathy in Jawahar Colony, NIT, Faridabad and worldwide telehealth.",
    images: [MEDIA_ASSETS.holisticConsultation.src],
  },
};

const themeInitScript = `(function(){try{var k="homeokriti-theme";var t=localStorage.getItem(k);if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);}else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

function buildClinicAndPhysicianJsonLd(schemaLogoUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${CLINIC_CONFIG.siteUrl}/#clinic`,
        name: CLINIC_CONFIG.clinicLegalName,
        alternateName: CLINIC_CONFIG.brandName,
        url: CLINIC_CONFIG.siteUrl,
        logo: {
          "@type": "ImageObject",
          "@id": `${CLINIC_CONFIG.siteUrl}/#logo`,
          url: schemaLogoUrl,
          contentUrl: schemaLogoUrl,
          caption: CLINIC_CONFIG.clinicLegalName,
        },
        description:
          "Classical & Integrative Homoeopathy Clinic offering constitutional case-taking, chronic & autoimmune support, women's hormonal balance, pediatric growth, dope-free sports recovery, and respectful supportive care in NIT, Faridabad & telehealth.",
        telephone: CLINIC_CONFIG.phoneE164,
        email: CLINIC_CONFIG.email,
        image: MEDIA_ASSETS.clinicInterior.src,
        medicalSpecialty: "Homeopathy",
        isAcceptingNewPatients: true,
        address: {
          "@type": "PostalAddress",
          streetAddress: CLINIC_CONFIG.address.streetAddress,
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
        name: CLINIC_CONFIG.leadPhysician.name,
        honorificSuffix: "BHMS",
        jobTitle: CLINIC_CONFIG.leadPhysician.role,
        medicalSpecialty: "Homeopathy",
        hasCredential: CLINIC_CONFIG.leadPhysician.credential,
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
            streetAddress: CLINIC_CONFIG.address.streetAddress,
            addressLocality: CLINIC_CONFIG.address.addressLocality,
            addressRegion: CLINIC_CONFIG.address.addressRegion,
            addressCountry: CLINIC_CONFIG.address.addressCountry,
          },
        },
        image: MEDIA_ASSETS.doctorPortrait.src,
      },
    ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const logoSrc = resolveBrandLogoSrc();
  const schemaLogoUrl = resolveSchemaLogoUrl(logoSrc);
  const clinicAndPhysicianJsonLd = buildClinicAndPhysicianJsonLd(schemaLogoUrl);
  const diseases = await getAllDiseases();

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
        <BookingProvider diseases={diseases}>
          <ClinicShell logoSrc={logoSrc}>{children}</ClinicShell>
        </BookingProvider>
      </body>
    </html>
  );
}
