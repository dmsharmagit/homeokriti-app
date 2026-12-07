/**
 * Homeokriti Clinical Platform — Medical Practitioners Registry
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * Scalable multi-doctor data architecture led by Dr. Kritika Sharma
 * (BHMS — Panjab University, Chandigarh) in Jawahar Colony, NIT, Faridabad.
 * Additional specialist practitioners can be appended cleanly to DOCTORS.
 */
import { MEDIA_ASSETS, type MediaAsset } from "@/data/mediaAssets";

export interface DoctorProfile {
  id: string;
  name: string;
  credential: string;
  shortCredential: string;
  university: string;
  role: string;
  clinicName: string;
  location: string;
  shortLocation: string;
  philosophyQuote: string;
  bio: string;
  clinicalFocus: readonly string[];
  languages: readonly string[];
  consultationModes: readonly string[];
  portrait: MediaAsset;
  isPrimaryLead: boolean;
}

export const DOCTORS: readonly DoctorProfile[] = [
  {
    id: "dr-kritika-sharma",
    name: "Dr. Kritika Sharma",
    credential: "BHMS — Panjab University (PU), Chandigarh",
    shortCredential: "BHMS, PU Chandigarh",
    university: "Panjab University (PU), Chandigarh",
    role: "Lead Classical & Integrative Homoeopathic Physician",
    clinicName: "Homeokriti — Classical & Integrative Homoeopathy Clinic",
    location: "Jawahar Colony, NIT, Faridabad, Haryana, India",
    shortLocation: "Jawahar Colony, NIT, Faridabad",
    philosophyQuote:
      "Classical homeopathy succeeds when every consultation listens deeply to the patient's whole constitution — uniting root-cause miasmatic analysis with safe, transparent coordination alongside ongoing medical care.",
    bio: "Graduated with a Bachelor of Homoeopathic Medicine & Surgery (BHMS) from Panjab University (PU), Chandigarh, Dr. Kritika Sharma leads clinical practice at Homeokriti in Jawahar Colony, NIT, Faridabad. Her practice centers on classical individualized case-taking for chronic & autoimmune disorders, women's hormonal health, pediatric and adolescent growth, dope-free sports recovery, and respectful integrative supportive care.",
    clinicalFocus: [
      "Constitutional Case-Taking",
      "Chronic & Autoimmune Disorders",
      "Integrative Supportive Care (Oncology, Diabetes, Hypertension)",
      "Women's Hormonal Health (PCOD/Thyroid)",
      "Pediatric & Adolescent Growth",
      "Dope-Free Sports Recovery",
    ],
    languages: ["English", "Hindi", "Punjabi"],
    consultationModes: [
      "In-Clinic Visit — Jawahar Colony, NIT, Faridabad",
      "Online Video Consultation (India)",
      "Phone Follow-Up",
    ],
    portrait: MEDIA_ASSETS.doctorPortrait,
    isPrimaryLead: true,
  },
] as const;

export const LEAD_DOCTOR: DoctorProfile = DOCTORS[0];
