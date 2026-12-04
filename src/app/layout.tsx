/**
 * Homeokriti Root Layout & Global Clinic Shell
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { ClinicShell } from "@/components/sections";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { MEDIA_ASSETS } from "@/data/mediaAssets";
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
    default: `${CLINIC_CONFIG.brandName} — Classical Constitutional Homeopathy Clinic`,
    template: `%s | ${CLINIC_CONFIG.brandName}`,
  },
  description:
    "Classical constitutional homeopathy led by Dr. Aditi Sharma, MD (Hom.). Gentle, steroid-free, root-cause care for chronic skin, hormonal, respiratory, digestive, and joint conditions—in-clinic and online video consultations.",
  keywords: [
    "Homeokriti",
    "classical homeopathy",
    "constitutional homeopathy clinic",
    "Dr. Aditi Sharma",
    "steroid-free psoriasis care",
    "PCOD homeopathy",
    "online video homeopathy consultation",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: CLINIC_CONFIG.siteUrl,
    siteName: CLINIC_CONFIG.brandName,
    title: `${CLINIC_CONFIG.brandName} — Classical Constitutional Homeopathy Clinic`,
    description:
      "Gentle, non-habit-forming constitutional homeopathy restoring root-cause balance naturally without steroidal side effects.",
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
    title: `${CLINIC_CONFIG.brandName} — Classical Constitutional Homeopathy`,
    description:
      "Individualized steroid-free homeopathic care in-clinic and via encrypted video consultation.",
    images: [MEDIA_ASSETS.holisticConsultation.src],
  },
};

const themeInitScript = `(function(){try{var k="homeokriti-theme";var t=localStorage.getItem(k);if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);}else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

const medicalClinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC_CONFIG.clinicLegalName,
  alternateName: CLINIC_CONFIG.brandName,
  url: CLINIC_CONFIG.siteUrl,
  description:
    "Classical constitutional homeopathy clinic offering gentle, steroid-free, individualized care in-clinic and via worldwide video consultations.",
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
    "@type": "Physician",
    name: CLINIC_CONFIG.leadPhysician.name,
    jobTitle: CLINIC_CONFIG.leadPhysician.role,
    medicalSpecialty: "Homeopathy",
  },
  availableService: [
    {
      "@type": "MedicalTherapy",
      name: "In-Clinic Constitutional Homeopathy Consultation",
    },
    {
      "@type": "MedicalTherapy",
      name: "Online Video Homeopathy Teleconsultation",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalClinicJsonLd),
          }}
        />
      </head>
      <body>
        <ClinicShell>{children}</ClinicShell>
      </body>
    </html>
  );
}
