/**
 * Homeokriti Clinical Platform — Privacy-First Patient Testimonials Dataset
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Shared across DiseaseTestimonialsSection and individual condition pages
 * so verified outcomes and frosted privacy portraits remain unified.
 */
import { PATIENT_AVATARS } from "@/data/mediaAssets";

export type TestimonialCategory =
  | "All Stories"
  | "Skin & Psoriasis"
  | "PCOD & Hormonal"
  | "Migraine"
  | "Hair Fall"
  | "Allergies";

export interface PatientTestimonial {
  id: string;
  category: Exclude<TestimonialCategory, "All Stories">;
  initials: string;
  patientLabel: string;
  durationPill: string;
  avatarSrc: string;
  avatarAlt: string;
  rating: number;
  story: string;
  outcomeSummary: string;
}

export const TESTIMONIAL_CATEGORIES: readonly TestimonialCategory[] = [
  "All Stories",
  "Skin & Psoriasis",
  "PCOD & Hormonal",
  "Migraine",
  "Hair Fall",
  "Allergies",
];

export const PATIENT_STORIES: readonly PatientTestimonial[] = [
  {
    id: "pcod-sk",
    category: "PCOD & Hormonal",
    initials: "SK",
    patientLabel: "S.K., 29 • PCOD Care",
    durationPill: "4 Months Constitutional Care",
    avatarSrc: PATIENT_AVATARS.femaleYoung.src,
    avatarAlt: PATIENT_AVATARS.femaleYoung.alt,
    rating: 5,
    story:
      "After years of irregular cycles and feeling sluggish on synthetic hormonal pills, Dr. Sharma spent nearly an hour mapping my sleep, stress, and food cravings. Within four months my cycles stabilized naturally without bloating or mood crashes.",
    outcomeSummary: "Natural 29-day cycle regularity restored",
  },
  {
    id: "psoriasis-rm",
    category: "Skin & Psoriasis",
    initials: "RM",
    patientLabel: "R.M., 36 • Psoriasis Care",
    durationPill: "6 Months Constitutional Care",
    avatarSrc: PATIENT_AVATARS.maleAdult.src,
    avatarAlt: PATIENT_AVATARS.maleAdult.alt,
    rating: 5,
    story:
      "Every time I stopped steroid creams, my elbow and scalp plaques flared up twice as badly. With Homeokriti's gentle oral drops and patient follow-ups, itching calmed in week four and my skin cleared steadily with zero rebound flares.",
    outcomeSummary: "Steroid-free skin clearance sustained",
  },
  {
    id: "migraine-ad",
    category: "Migraine",
    initials: "AD",
    patientLabel: "A.D., 34 • Migraine Relief",
    durationPill: "3 Months Constitutional Care",
    avatarSrc: PATIENT_AVATARS.femaleProfessional.src,
    avatarAlt: PATIENT_AVATARS.femaleProfessional.alt,
    rating: 5,
    story:
      "Screen glare and summer heat triggered blinding migraines every fortnight, forcing me to miss workdays. Constitutional treatment addressed my photophobia and gastric triggers—I have had zero emergency painkiller days in four months.",
    outcomeSummary: "90% reduction in migraine frequency",
  },
  {
    id: "hairfall-pn",
    category: "Hair Fall",
    initials: "PN",
    patientLabel: "P.N., 27 • Hair Regrowth",
    durationPill: "5 Months Constitutional Care",
    avatarSrc: PATIENT_AVATARS.maleYoung.src,
    avatarAlt: PATIENT_AVATARS.maleYoung.alt,
    rating: 5,
    story:
      "Patchy shedding started after severe work burnout. Rather than selling harsh serums, the clinic balanced my scalp sensitivity and stress fatigue. Shedding halted by month two and baby hair density returned across my crown.",
    outcomeSummary: "Healthy scalp density & zero shedding",
  },
  {
    id: "allergy-vt",
    category: "Allergies",
    initials: "VT",
    patientLabel: "V.T., 41 • Allergy Relief",
    durationPill: "3.5 Months Constitutional Care",
    avatarSrc: PATIENT_AVATARS.maleSenior.src,
    avatarAlt: PATIENT_AVATARS.maleSenior.alt,
    rating: 5,
    story:
      "Morning dust sneezing and seasonal sinus congestion kept me dependent on drowsy antihistamines. Video consultations and sweet globules delivered to home gradually built real resilience—this entire pollen season passed comfortably.",
    outcomeSummary: "Antihistamine-free breathing year-round",
  },
  {
    id: "eczema-mk",
    category: "Skin & Psoriasis",
    initials: "MK",
    patientLabel: "M.K., 32 • Eczema Care",
    durationPill: "4 Months Constitutional Care",
    avatarSrc: PATIENT_AVATARS.femaleYoung.src,
    avatarAlt: PATIENT_AVATARS.femaleYoung.alt,
    rating: 5,
    story:
      "Winter dryness left cracked eczema patches on both hands that stung whenever I washed dishes. The individualized protocol healed my skin barrier from within and kept my hands soft even through December cold.",
    outcomeSummary: "Barrier healed without topical steroids",
  },
];

export function getFeaturedTestimonialForCategory(
  category: Exclude<TestimonialCategory, "All Stories">,
): PatientTestimonial {
  return (
    PATIENT_STORIES.find((story) => story.category === category) ??
    PATIENT_STORIES[0]
  );
}
