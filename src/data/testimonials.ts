/**
 * Homeokriti Clinical Platform — Privacy-First Patient Testimonials Dataset
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Shared across DiseaseTestimonialsSection, DiseaseJourneyView, and individual
 * condition pages so verified outcomes, milestone pills, and frosted privacy
 * portraits remain unified.
 */
import type { DiseaseCondition } from "@/data/diseaseTypes";
import { PATIENT_AVATARS } from "@/data/mediaAssets";

export type TestimonialCategory =
  | "All Stories"
  | "Skin & Psoriasis"
  | "PCOD & Hormonal"
  | "Critical & Metabolic"
  | "Migraine & Neuro"
  | "Hair & Growth"
  | "Migraine"
  | "Hair Fall"
  | "Allergies";

export type ShowcaseTestimonialCategory =
  | "All Stories"
  | "Skin & Psoriasis"
  | "PCOD & Hormonal"
  | "Critical & Metabolic"
  | "Migraine & Neuro"
  | "Hair & Growth";

export interface PatientTestimonial {
  id: string;
  category: Exclude<TestimonialCategory, "All Stories">;
  showcaseCategory: Exclude<ShowcaseTestimonialCategory, "All Stories">;
  initials: string;
  patientLabel: string;
  durationPill: string;
  milestonePill: string;
  avatarSrc: string;
  avatarAlt: string;
  rating: number;
  story: string;
  outcomeSummary: string;
  featuredSpotlight?: boolean;
}

export const TESTIMONIAL_CATEGORIES: readonly ShowcaseTestimonialCategory[] = [
  "All Stories",
  "Skin & Psoriasis",
  "PCOD & Hormonal",
  "Critical & Metabolic",
  "Migraine & Neuro",
  "Hair & Growth",
];

export const PATIENT_STORIES: readonly PatientTestimonial[] = [
  {
    id: "pcod-sk",
    category: "PCOD & Hormonal",
    showcaseCategory: "PCOD & Hormonal",
    initials: "SK",
    patientLabel: "S.K., 29 • PCOD Care",
    durationPill: "4 Months Constitutional Care",
    milestonePill: "4 Months Constitutional Care • Steroid-Free",
    avatarSrc: PATIENT_AVATARS.femaleYoung.src,
    avatarAlt: PATIENT_AVATARS.femaleYoung.alt,
    rating: 5,
    story:
      "After years of irregular cycles and feeling sluggish on synthetic hormonal pills, Dr. Kritika Sharma spent nearly an hour mapping my sleep, stress, and food cravings. Within four months my cycles stabilized naturally without bloating or mood crashes.",
    outcomeSummary: "Natural 29-day cycle regularity restored",
    featuredSpotlight: true,
  },
  {
    id: "psoriasis-rm",
    category: "Skin & Psoriasis",
    showcaseCategory: "Skin & Psoriasis",
    initials: "RM",
    patientLabel: "R.M., 36 • Psoriasis Care",
    durationPill: "6 Months Constitutional Care",
    milestonePill: "6 Months Constitutional Care • Zero Rebound",
    avatarSrc: PATIENT_AVATARS.maleAdult.src,
    avatarAlt: PATIENT_AVATARS.maleAdult.alt,
    rating: 5,
    story:
      "Every time I stopped steroid creams, my elbow and scalp plaques flared up twice as badly. With Homeokriti's gentle oral drops and patient follow-ups, itching calmed in week four and my skin cleared steadily with zero rebound flares.",
    outcomeSummary: "Steroid-free skin clearance sustained",
    featuredSpotlight: true,
  },
  {
    id: "metabolic-rk",
    category: "Critical & Metabolic",
    showcaseCategory: "Critical & Metabolic",
    initials: "RK",
    patientLabel: "R.K., 54 • Diabetes & Nerve Support",
    durationPill: "5 Months Integrative Care",
    milestonePill: "5 Months Integrative Care • Alongside Specialist",
    avatarSrc: PATIENT_AVATARS.maleSenior.src,
    avatarAlt: PATIENT_AVATARS.maleSenior.alt,
    rating: 5,
    story:
      "Dr. Kritika never asked me to touch my prescribed diabetic tablets. Alongside my endocrinologist's routine, constitutional support eased the burning tingling in my feet and afternoon energy dips so my daily walks feel steady again.",
    outcomeSummary: "Lower neuropathic tingling & steadier stamina",
    featuredSpotlight: true,
  },
  {
    id: "migraine-ad",
    category: "Migraine",
    showcaseCategory: "Migraine & Neuro",
    initials: "AD",
    patientLabel: "A.D., 34 • Migraine Relief",
    durationPill: "3 Months Constitutional Care",
    milestonePill: "3 Months Constitutional Care • Steroid-Free",
    avatarSrc: PATIENT_AVATARS.femaleProfessional.src,
    avatarAlt: PATIENT_AVATARS.femaleProfessional.alt,
    rating: 5,
    story:
      "Screen glare and summer heat triggered blinding migraines every fortnight, forcing me to miss workdays. Constitutional treatment addressed my photophobia and gastric triggers—I have had zero emergency painkiller days in four months.",
    outcomeSummary: "90% reduction in migraine frequency",
    featuredSpotlight: true,
  },
  {
    id: "hairfall-pn",
    category: "Hair Fall",
    showcaseCategory: "Hair & Growth",
    initials: "PN",
    patientLabel: "P.N., 27 • Hair Regrowth",
    durationPill: "5 Months Constitutional Care",
    milestonePill: "5 Months Constitutional Care • Hormone-Free",
    avatarSrc: PATIENT_AVATARS.maleYoung.src,
    avatarAlt: PATIENT_AVATARS.maleYoung.alt,
    rating: 5,
    story:
      "Patchy shedding started after severe work burnout. Rather than selling harsh serums, the clinic balanced my scalp sensitivity and stress fatigue. Shedding halted by month two and baby hair density returned across my crown.",
    outcomeSummary: "Healthy scalp density & zero shedding",
    featuredSpotlight: true,
  },
  {
    id: "eczema-mk",
    category: "Skin & Psoriasis",
    showcaseCategory: "Skin & Psoriasis",
    initials: "MK",
    patientLabel: "M.K., 32 • Eczema Care",
    durationPill: "4 Months Constitutional Care",
    milestonePill: "4 Months Constitutional Care • Barrier Healed",
    avatarSrc: PATIENT_AVATARS.femaleYoung.src,
    avatarAlt: PATIENT_AVATARS.femaleYoung.alt,
    rating: 5,
    story:
      "Winter dryness left cracked eczema patches on both hands that stung whenever I washed dishes. The individualized protocol healed my skin barrier from within and kept my hands soft even through December cold.",
    outcomeSummary: "Barrier healed without topical steroids",
  },
  {
    id: "thyroid-rg",
    category: "PCOD & Hormonal",
    showcaseCategory: "PCOD & Hormonal",
    initials: "RG",
    patientLabel: "R.G., 33 • Hypothyroid & Energy",
    durationPill: "5 Months Constitutional Care",
    milestonePill: "5 Months Integrative Care • Co-Managed",
    avatarSrc: PATIENT_AVATARS.femaleProfessional.src,
    avatarAlt: PATIENT_AVATARS.femaleProfessional.alt,
    rating: 5,
    story:
      "Even with normal lab reports, winter fatigue and brain fog made mornings exhausting. Homeokriti coordinated cleanly alongside my morning thyroid tablet, gradually restoring thermal warmth, sleep depth, and steady daytime focus.",
    outcomeSummary: "Restored morning vitality & metabolic warmth",
  },
  {
    id: "oncology-mp",
    category: "Critical & Metabolic",
    showcaseCategory: "Critical & Metabolic",
    initials: "MP",
    patientLabel: "M.P., 48 • Oncology Supportive Care",
    durationPill: "3 Months Supportive Care",
    milestonePill: "3 Months Supportive Care • Co-Managed",
    avatarSrc: PATIENT_AVATARS.femaleProfessional.src,
    avatarAlt: PATIENT_AVATARS.femaleProfessional.alt,
    rating: 5,
    story:
      "During recovery cycles under my oncologist, post-chemo mouth soreness and nausea wore me down. Dr. Kritika's gentle, non-interfering dilutions eased digestive tenderness and sleep anxiety while keeping my primary hospital protocol intact.",
    outcomeSummary: "Improved appetite, comfort & treatment resilience",
  },
  {
    id: "neuro-ns",
    category: "Migraine & Neuro",
    showcaseCategory: "Migraine & Neuro",
    initials: "NS",
    patientLabel: "N.S., 39 • Vertigo & Nerve Calm",
    durationPill: "4 Months Constitutional Care",
    milestonePill: "4 Months Constitutional Care • Non-Sedating",
    avatarSrc: PATIENT_AVATARS.maleAdult.src,
    avatarAlt: PATIENT_AVATARS.maleAdult.alt,
    rating: 5,
    story:
      "Sudden morning dizziness and cervical tension kept me anxious while commuting. Instead of sedating vestibular suppressants, constitutional care settled my neck stiffness and inner-ear sensitivity so I drive comfortably again.",
    outcomeSummary: "Steady balance & workday clarity restored",
  },
  {
    id: "growth-ak",
    category: "Hair & Growth",
    showcaseCategory: "Hair & Growth",
    initials: "AK",
    patientLabel: "A.K., 15 • Growth & Stamina",
    durationPill: "6 Months Constitutional Care",
    milestonePill: "6 Months Constitutional Care • Dope-Free",
    avatarSrc: PATIENT_AVATARS.maleYoung.src,
    avatarAlt: PATIENT_AVATARS.maleYoung.alt,
    rating: 5,
    story:
      "Our son struggled with poor appetite, recurrent tonsils, and slow athletic recovery. Six months of gentle constitutional care alongside school-sport nutrition steadied his digestion, energy, and natural growth percentile.",
    outcomeSummary: "Stronger digestion, posture & athletic stamina",
  },
  {
    id: "allergy-vt",
    category: "Allergies",
    showcaseCategory: "Critical & Metabolic",
    initials: "VT",
    patientLabel: "V.T., 41 • Allergy Relief",
    durationPill: "3.5 Months Constitutional Care",
    milestonePill: "3.5 Months Constitutional Care • Non-Drowsy",
    avatarSrc: PATIENT_AVATARS.maleSenior.src,
    avatarAlt: PATIENT_AVATARS.maleSenior.alt,
    rating: 5,
    story:
      "Morning dust sneezing and seasonal sinus congestion kept me dependent on drowsy antihistamines. Video consultations and sweet globules delivered to home gradually built real resilience—this entire pollen season passed comfortably.",
    outcomeSummary: "Antihistamine-free breathing year-round",
  },
];

export function matchesShowcaseCategory(
  story: PatientTestimonial,
  filter: ShowcaseTestimonialCategory,
): boolean {
  if (filter === "All Stories") return true;
  return story.showcaseCategory === filter;
}

export function computeFeaturedTestimonialForCategory(
  stories: readonly PatientTestimonial[],
  category: Exclude<TestimonialCategory, "All Stories">,
): PatientTestimonial {
  return (
    stories.find((story) => story.category === category) ??
    stories.find((story) => story.showcaseCategory === category) ??
    stories[0] ??
    PATIENT_STORIES[0]
  );
}

export function getFeaturedTestimonialForCategory(
  category: Exclude<TestimonialCategory, "All Stories">,
): PatientTestimonial {
  return computeFeaturedTestimonialForCategory(PATIENT_STORIES, category);
}

export function computeFeaturedTestimonialForDisease(
  stories: readonly PatientTestimonial[],
  disease: Pick<
    DiseaseCondition,
    "slug" | "pillar" | "category" | "testimonialCategory"
  >,
): PatientTestimonial {
  const slug = disease.slug.toLowerCase();

  if (disease.pillar === "Critical & Supportive Care") {
    if (slug.includes("cancer") || slug.includes("palliative")) {
      return (
        stories.find((s) => s.id === "oncology-mp") ??
        stories.find((s) => s.showcaseCategory === "Critical & Metabolic") ??
        stories[0] ??
        PATIENT_STORIES[0]
      );
    }
    return (
      stories.find((s) => s.id === "metabolic-rk") ??
      stories.find((s) => s.showcaseCategory === "Critical & Metabolic") ??
      stories[0] ??
      PATIENT_STORIES[0]
    );
  }

  if (disease.pillar === "Growth, Weight & Sports") {
    if (
      slug.includes("height") ||
      slug.includes("growth") ||
      slug.includes("sports") ||
      slug.includes("weight") ||
      slug.includes("muscle")
    ) {
      return (
        stories.find((s) => s.id === "growth-ak") ??
        stories.find((s) => s.showcaseCategory === "Hair & Growth") ??
        stories[0] ??
        PATIENT_STORIES[0]
      );
    }
  }

  if (slug.includes("thyroid")) {
    return (
      stories.find((s) => s.id === "thyroid-rg") ??
      stories.find((s) => s.showcaseCategory === "PCOD & Hormonal") ??
      stories[0] ??
      PATIENT_STORIES[0]
    );
  }

  if (slug.includes("eczema") || slug.includes("dermatitis")) {
    return (
      stories.find((s) => s.id === "eczema-mk") ??
      stories.find((s) => s.showcaseCategory === "Skin & Psoriasis") ??
      stories[0] ??
      PATIENT_STORIES[0]
    );
  }

  if (
    slug.includes("vertigo") ||
    slug.includes("tinnitus") ||
    slug.includes("sciatica") ||
    slug.includes("epilepsy") ||
    slug.includes("insomnia")
  ) {
    return (
      stories.find((s) => s.id === "neuro-ns") ??
      stories.find((s) => s.showcaseCategory === "Migraine & Neuro") ??
      stories[0] ??
      PATIENT_STORIES[0]
    );
  }

  return computeFeaturedTestimonialForCategory(
    stories,
    disease.testimonialCategory,
  );
}

export function getFeaturedTestimonialForDisease(
  disease: Pick<
    DiseaseCondition,
    "slug" | "pillar" | "category" | "testimonialCategory"
  >,
): PatientTestimonial {
  return computeFeaturedTestimonialForDisease(PATIENT_STORIES, disease);
}
