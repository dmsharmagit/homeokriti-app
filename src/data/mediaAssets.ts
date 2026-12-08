/**
 * Homeokriti Design System — Curated Copyright-Free Unsplash Media Assets
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * 100% copyright-free, category-matched Unsplash photography URLs configured
 * with images.remotePatterns in next.config.ts, paired with a local botanical
 * SVG fallback so clinical visuals never break offline or on CDN errors.
 */

export type MediaAssetCategory =
  | "Practitioner"
  | "Clinic Space"
  | "Remedies"
  | "Consultation"
  | "Wellness"
  | "Critical & Supportive"
  | "Metabolic & Cardio"
  | "Growth, Weight & Sports"
  | "Skin, Hair & Women"
  | "Mind, Sleep & Family";

export interface MediaAsset {
  id: string;
  title: string;
  category: MediaAssetCategory;
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: "4/3" | "16/9" | "3/2";
  objectPosition?: "center" | "top";
  caption: string;
  sourcePage: string;
}

/** Local zero-dependency botanical SVG fallback served from public/images/. */
export const CLINICAL_IMAGE_FALLBACK = "/images/clinical-fallback.svg";

/** Resolves a safe image source URL with guaranteed local fallback. */
export function resolveClinicalImageSrc(src?: string | null): string {
  if (!src || !src.trim()) {
    return CLINICAL_IMAGE_FALLBACK;
  }
  return src;
}

export const MEDIA_ASSETS = {
  doctorPortrait: {
    id: "doctor-portrait",
    title: "Dr. Kritika Sharma — Lead Constitutional Physician",
    category: "Practitioner",
    src: "/images/dr-kritika-sharma.webp",
    alt: "Dr. Kritika Sharma, Lead Classical & Integrative Homoeopathic Physician at Homeokriti, in emerald clinical scrubs",
    width: 683,
    height: 1024,
    aspectRatio: "4/3",
    objectPosition: "top",
    caption: "Official practitioner portrait of Dr. Kritika Sharma (BHMS, PU Chandigarh).",
    sourcePage: "/images/dr-kritika-sharma.webp",
  },
  clinicInterior: {
    id: "clinic-interior",
    title: "Calm Sunlit Clinic Interior",
    category: "Clinic Space",
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    alt: "Clean sunlit modern medical clinic interior with calm serene atmosphere",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "Clean clinical reception and consultation suite ambiance.",
    sourcePage: "https://unsplash.com/s/photos/medical-clinic",
  },
  botanicalRemedies: {
    id: "botanical-remedies",
    title: "Botanical & Herbal Homeopathic Remedies",
    category: "Remedies",
    src: "https://images.unsplash.com/photo-1492552181161-62217fc3076d?auto=format&fit=crop&w=1200&q=80",
    alt: "Pouring natural herbal tincture from a glass bottle into a classic mortar and pestle",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "Traditional mother tinctures, botanical extracts, and remedy preparation.",
    sourcePage: "https://unsplash.com/s/photos/apothecary",
  },
  holisticConsultation: {
    id: "holistic-consultation",
    title: "Holistic Case Consultation",
    category: "Consultation",
    src: "/images/dr-kritika-consultation.webp",
    alt: "Dr. Kritika Sharma in a Homeokriti white clinical coat conducting a warm one-on-one constitutional consultation with a patient",
    width: 1024,
    height: 667,
    aspectRatio: "4/3",
    caption: "In-clinic and video constitutional case-taking sessions led by Dr. Kritika Sharma.",
    sourcePage: "/images/dr-kritika-consultation.webp",
  },
  wellnessCare: {
    id: "wellness-care",
    title: "Therapeutic Bodywork & Pain Relief",
    category: "Wellness",
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    alt: "Gentle soothing spinal and musculoskeletal therapeutic relief session",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "Back pain, lumbar relief, vascular comfort, and gentle musculoskeletal care.",
    sourcePage: "https://unsplash.com/s/photos/wellness",
  },
  oncologySupport: {
    id: "oncology-support",
    title: "Integrative Oncology & Palliative Support",
    category: "Critical & Supportive",
    src: "https://images.unsplash.com/photo-1653370205143-d07cbf28d668?auto=format&fit=crop&w=1200&q=80",
    alt: "Compassionately holding a patient's hand to symbolize integrative oncology supportive care",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Non-interfering comfort alongside primary oncology, chemotherapy, or radiotherapy.",
    sourcePage: "https://unsplash.com/s/photos/oncology",
  },
  oncologyCompassion: {
    id: "oncology-compassion",
    title: "Gentle Co-Managed Critical Support",
    category: "Critical & Supportive",
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    alt: "Clinician reviewing supportive medical care protocols in a calm setting",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Transparent constitutional co-management alongside specialist physicians.",
    sourcePage: "https://unsplash.com/s/photos/medical-care",
  },
  diabetesMetabolic: {
    id: "diabetes-metabolic",
    title: "Glycemic Monitoring & Diabetes Support",
    category: "Metabolic & Cardio",
    src: "https://images.unsplash.com/photo-1684157007022-846d2fe6d5ef?auto=format&fit=crop&w=1200&q=80",
    alt: "Checking blood glucose readings carefully using a digital glucometer",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Adjunctive metabolic support paired with prescribed glycemic regimens.",
    sourcePage: "https://unsplash.com/s/photos/glucose-meter",
  },
  diabetesKit: {
    id: "diabetes-kit",
    title: "Diabetic Care & Nerve Wellness Tracking",
    category: "Metabolic & Cardio",
    src: "https://images.unsplash.com/photo-1683027611367-055941a0380d?auto=format&fit=crop&w=1200&q=80",
    alt: "Daily diabetes metabolic care pen and blood sugar management device",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Coordinated supportive care for glycemic variability and peripheral nerve comfort.",
    sourcePage: "https://unsplash.com/s/photos/diabetes",
  },
  hypertensionHeart: {
    id: "hypertension-heart",
    title: "Blood Pressure & Vascular Equilibrium",
    category: "Metabolic & Cardio",
    src: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=1200&q=80",
    alt: "Individual checking blood pressure calmly using a digital arm cuff monitor",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Stress-reactive BP balance and safe coordination alongside antihypertensives.",
    sourcePage: "https://unsplash.com/s/photos/blood-pressure",
  },
  cardioStethoscope: {
    id: "cardio-stethoscope",
    title: "Cardiovascular Clinical Assessment",
    category: "Metabolic & Cardio",
    src: "https://images.unsplash.com/photo-1666886573590-5815157da865?auto=format&fit=crop&w=1200&q=80",
    alt: "Physician holding a stethoscope during cardiovascular and chest assessment",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Heart vitality, lipid support, and medical coordination clarity.",
    sourcePage: "https://unsplash.com/s/photos/cardiology",
  },
  weightManagement: {
    id: "weight-management",
    title: "Whole-Food Metabolic Reset",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    alt: "Vibrant fresh greens, avocado, and wholesome plant-based nourishment bowl",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Constitutional weight loss support via gut and metabolic efficiency.",
    sourcePage: "https://unsplash.com/s/photos/healthy-food",
  },
  weightNutrition: {
    id: "weight-nutrition",
    title: "Nutrient Assimilation & Healthy Mass",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=1200&q=80",
    alt: "Wholesome nutrient-dense breakfast bowl supporting healthy assimilation",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Appetite rhythm, gut absorption, and healthy mass recovery.",
    sourcePage: "https://unsplash.com/s/photos/healthy-breakfast",
  },
  heightGrowth: {
    id: "height-growth",
    title: "Adolescent Growth & Posture Support",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1758274535230-3641d0632878?auto=format&fit=crop&w=1200&q=80",
    alt: "Youthful outdoor stretching and upright spinal posture alignment in daylight",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Natural mineral assimilation and endocrine vitality for growing adolescents.",
    sourcePage: "https://unsplash.com/s/photos/stretching",
  },
  sportsAthletes: {
    id: "sports-athletes",
    title: "Dope-Free Athletic Recovery",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1627483298606-cf54c61779a9?auto=format&fit=crop&w=1200&q=80",
    alt: "Athletic person performing strength and mobility conditioning",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "WADA-clean ligament, tendon, and post-exertion recovery support.",
    sourcePage: "https://unsplash.com/s/photos/athlete",
  },
  sportsRunner: {
    id: "sports-runner",
    title: "Endurance Training & Muscle Recovery",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?auto=format&fit=crop&w=1200&q=80",
    alt: "Endurance athletes running steadily during a track race",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Cramp reduction, mitochondrial recovery, and competitive athletic stamina.",
    sourcePage: "https://unsplash.com/s/photos/marathon-runner",
  },
  skinDermatology: {
    id: "skin-dermatology",
    title: "Steroid-Free Skin Barrier Care",
    category: "Skin, Hair & Women",
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    alt: "Calm soothing facial skincare ritual representing gentle dermatological healing",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Psoriasis, eczema, acne, vitiligo, and urticaria treated from within.",
    sourcePage: "https://unsplash.com/s/photos/skincare",
  },
  hairTrichology: {
    id: "hair-trichology",
    title: "Follicle Health & Trichology Care",
    category: "Skin, Hair & Women",
    src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=80",
    alt: "Healthy lustrous hair and gentle scalp trichology care",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Alopecia areata, hair thinning, and seborrheic dandruff recovery.",
    sourcePage: "https://unsplash.com/s/photos/hair-care",
  },
  hairScalpMassage: {
    id: "hair-scalp-massage",
    title: "Calming Scalp Care & Nourishment",
    category: "Skin, Hair & Women",
    src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=80",
    alt: "Gentle restorative hair and scalp care routine",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Hormone-balanced follicle strength and dandruff relief.",
    sourcePage: "https://unsplash.com/s/photos/hair-care",
  },
  womensHormonal: {
    id: "womens-hormonal",
    title: "Women's Hormonal & Cycle Balance",
    category: "Skin, Hair & Women",
    src: "https://images.unsplash.com/photo-1679500665726-89242cd70392?auto=format&fit=crop&w=1200&q=80",
    alt: "Mindful restorative yoga practice supporting hormonal and pelvic balance",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "PCOD/PCOS, thyroid harmony, menstrual equilibrium, and perimenopause care.",
    sourcePage: "https://unsplash.com/s/photos/yoga-wellness",
  },
  respiratoryAllergy: {
    id: "respiratory-allergy",
    title: "Clear Airway & Respiratory Expansion",
    category: "Wellness",
    src: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80",
    alt: "Deep mindful breathing and chest expansion yoga posture in calm light",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Asthma, allergic rhinitis, bronchitis, and sinus resilience.",
    sourcePage: "https://unsplash.com/s/photos/breathing-yoga",
  },
  neuroMigraine: {
    id: "neuro-migraine",
    title: "Neurological Calm & Nerve Relief",
    category: "Mind, Sleep & Family",
    src: "https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?auto=format&fit=crop&w=1200&q=80",
    alt: "Clinical neurological visualization symbolizing gentle nervous-system support",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Migraine, vertigo, epilepsy supportive care, and neuralgia comfort.",
    sourcePage: "https://unsplash.com/s/photos/neurology",
  },
  eyeCare: {
    id: "eye-care",
    title: "Visual Comfort & Eye Strain Relief",
    category: "Mind, Sleep & Family",
    src: "https://images.unsplash.com/photo-1761864293845-90f7ff41739b?auto=format&fit=crop&w=1200&q=80",
    alt: "Clear eyeglasses resting gently to represent digital eye strain and dry eye relief",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Digital screen eye fatigue, tear film soothing, and ciliary relaxation.",
    sourcePage: "https://unsplash.com/s/photos/eyeglasses",
  },
  digestiveGut: {
    id: "digestive-gut",
    title: "Digestive Ease & Gut Vitality",
    category: "Remedies",
    src: "https://images.unsplash.com/photo-1483137140003-ae073b395549?auto=format&fit=crop&w=1200&q=80",
    alt: "Fresh citrus, soothing botanicals, and natural whole kitchen ingredients",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Gastritis, IBS, ulcerative colitis support, piles, and chronic constipation.",
    sourcePage: "https://unsplash.com/s/photos/healthy-digestion",
  },
  jointOrtho: {
    id: "joint-ortho",
    title: "Joint Mobility & Spine Comfort",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=80",
    alt: "Controlled spine mobility and joint flexibility movement on a mat",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Arthritis, sciatica, cervical/lumbar spondylosis, and gout support.",
    sourcePage: "https://unsplash.com/s/photos/mobility",
  },
  pediatricCare: {
    id: "pediatric-care",
    title: "Gentle Pediatric Care & Child Immunity",
    category: "Mind, Sleep & Family",
    src: "https://images.unsplash.com/photo-1570657891791-e39a9d185540?auto=format&fit=crop&w=1200&q=80",
    alt: "Warm smiling mother and healthy young child representing gentle pediatric care",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Child-safe sweet globules for recurrent infections, tonsils, and focus.",
    sourcePage: "https://unsplash.com/s/photos/mother-child",
  },
  pediatricInfant: {
    id: "pediatric-infant",
    title: "Safe Infant & Childhood Wellness",
    category: "Mind, Sleep & Family",
    src: "https://images.unsplash.com/photo-1570657891791-e39a9d185540?auto=format&fit=crop&w=1200&q=80",
    alt: "Gentle happy mother and child in warm natural daylight",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Family-friendly holistic remedies suited to sensitive young patients.",
    sourcePage: "https://unsplash.com/s/photos/child-health",
  },
  mentalSleep: {
    id: "mental-sleep",
    title: "Restorative Sleep & Mental Serenity",
    category: "Mind, Sleep & Family",
    src: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1200&q=80",
    alt: "Peaceful sunlit linen bedroom evoking deep restorative sleep and mental calm",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Non-sedating support for insomnia, burnout, anxiety, and emotional fatigue.",
    sourcePage: "https://unsplash.com/s/photos/peaceful-bedroom",
  },
  kidneyLiver: {
    id: "kidney-liver",
    title: "Renal & Hepatic Hydration Care",
    category: "Remedies",
    src: "https://images.unsplash.com/photo-1532517287333-fbb66d7e6006?auto=format&fit=crop&w=1200&q=80",
    alt: "Crystal-clear drinking glass of fresh lemon water symbolizing renal and hepatic cleansing",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Kidney stones, recurrent UTIs, fatty liver, cirrhosis, and biliary wellness.",
    sourcePage: "https://unsplash.com/s/photos/hydration",
  },
  telehealthCare: {
    id: "telehealth-care",
    title: "Connected Telehealth & Recovery Tracking",
    category: "Consultation",
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    alt: "Clinical practitioner reviewing digital medical records and diagnostic metrics",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Global HD video case follow-up, lab review, and doorstep remedies.",
    sourcePage: "https://unsplash.com/s/photos/telemedicine",
  },
  immunityVitality: {
    id: "immunity-vitality",
    title: "Botanical Immunity & Cellular Vitality",
    category: "Wellness",
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    alt: "Calm green botanical spa elements representing cellular vitality and natural immunity",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Autoimmune modulation, systemic calm, and immune resilience.",
    sourcePage: "https://unsplash.com/s/photos/natural-skincare",
  },
  herbalRestTea: {
    id: "herbal-rest-tea",
    title: "Warm Herbal Digestive & Evening Calm",
    category: "Remedies",
    src: "https://images.unsplash.com/photo-1495462911434-be47104d70fa?auto=format&fit=crop&w=1200&q=80",
    alt: "Warm soothing herbal beverage evoking quiet restorative evening rhythm",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Menopausal transition comfort, evening calm, and gentle lifestyle routine balance.",
    sourcePage: "https://unsplash.com/s/photos/herbal-tea",
  },
  cleanNutrition: {
    id: "clean-nutrition",
    title: "Balanced Active Fitness & Nutrition",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1497888329096-51c27beff665?auto=format&fit=crop&w=1200&q=80",
    alt: "Fresh whole foods supporting bone mineral assimilation and holistic fitness",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Bone mineral density, calcium assimilation, and sustainable metabolic balance.",
    sourcePage: "https://unsplash.com/s/photos/nutrition",
  },
} as const satisfies Record<string, MediaAsset>;

export const MEDIA_ASSET_LIST: readonly MediaAsset[] = Object.values(MEDIA_ASSETS);

export interface PatientAvatarAsset {
  id: string;
  src: string;
  alt: string;
}

/**
 * Curated copyright-free Unsplash portraits rendered strictly behind
 * PrivacyAvatar's frosted blur so patient identity remains confidential.
 */
export const PATIENT_AVATARS = {
  femaleYoung: {
    id: "patient-female-1",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    alt: "Blurred confidential portrait of a female patient",
  },
  femaleProfessional: {
    id: "patient-female-2",
    src: "https://images.unsplash.com/photo-1573496546038-82f9c39f6365?auto=format&fit=crop&w=400&q=80",
    alt: "Blurred confidential portrait of a female patient",
  },
  maleAdult: {
    id: "patient-male-1",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    alt: "Blurred confidential portrait of a male patient",
  },
  maleYoung: {
    id: "patient-male-2",
    src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80",
    alt: "Blurred confidential portrait of a male patient",
  },
  maleSenior: {
    id: "patient-male-3",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    alt: "Blurred confidential portrait of an adult patient",
  },
} as const satisfies Record<string, PatientAvatarAsset>;
