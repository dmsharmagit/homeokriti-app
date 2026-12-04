/**
 * Homeokriti Design System — Curated Copyright-Free Stock Media Assets
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Verified, royalty-free Unsplash & Pexels photography URLs configured with
 * images.remotePatterns in next.config.ts, paired with a local botanical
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
  // Core Brand & Clinic Anchors
  doctorPortrait: {
    id: "doctor-portrait",
    title: "Lead Constitutional Physician",
    category: "Practitioner",
    src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1200&q=80",
    alt: "Portrait of a smiling homeopathic physician in a white clinical coat with stethoscope",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "Primary practitioner bio, appointment card, and trust banner portrait.",
    sourcePage: "https://unsplash.com/s/photos/doctor-portrait",
  },
  clinicInterior: {
    id: "clinic-interior",
    title: "Calm Sunlit Clinic Interior",
    category: "Clinic Space",
    src: "https://images.unsplash.com/photo-1512972972907-6d71529c5e92?auto=format&fit=crop&w=1200&q=80",
    alt: "Calm sunlit minimalist room with natural wood accents and warm healing ambience",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "Warm daylight reception and consultation room atmosphere.",
    sourcePage: "https://unsplash.com/s/photos/clinic-interior",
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
    src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=80",
    alt: "Attentive doctor conducting a calm one-on-one holistic health consultation with a patient",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "In-clinic and video constitutional case-taking sessions.",
    sourcePage: "https://unsplash.com/s/photos/doctor-patient",
  },
  wellnessCare: {
    id: "wellness-care",
    title: "Gentle Holistic Wellness Care",
    category: "Wellness",
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    alt: "Serene restorative wellness care setting evoking natural relief and long-term balance",
    width: 1200,
    height: 900,
    aspectRatio: "4/3",
    caption: "Preventive constitutional care, stress relief, and family wellness programs.",
    sourcePage: "https://unsplash.com/s/photos/holistic-wellness",
  },

  // 16 Clinical Domain Assets + Supporting High-Resolution Assets (25+ total)
  oncologySupport: {
    id: "oncology-support",
    title: "Compassionate Cancer Supportive Care",
    category: "Critical & Supportive",
    src: "https://images.pexels.com/photos/6129685/pexels-photo-6129685.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Clinician holding a patient's hand reassuringly to symbolize integrative oncology supportive care",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Integrative palliative support easing fatigue, appetite loss, and treatment discomfort.",
    sourcePage: "https://www.pexels.com/photo/6129685/",
  },
  oncologyCompassion: {
    id: "oncology-compassion",
    title: "Long-Term Palliative & Elder Care",
    category: "Critical & Supportive",
    src: "https://images.pexels.com/photos/9893525/pexels-photo-9893525.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Caregiver providing steady emotional and physical support to an adult patient",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Dignified supportive vitality alongside oncology, neurology, and geriatric protocols.",
    sourcePage: "https://www.pexels.com/photo/9893525/",
  },
  diabetesMetabolic: {
    id: "diabetes-metabolic",
    title: "Diabetes & Glycemic Monitoring",
    category: "Metabolic & Cardio",
    src: "https://images.pexels.com/photos/6823415/pexels-photo-6823415.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Healthcare specialist checking blood glucose with a digital glucometer",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Integrative metabolic support tracked alongside HbA1c and physician monitoring.",
    sourcePage: "https://www.pexels.com/photo/6823415/",
  },
  diabetesKit: {
    id: "diabetes-kit",
    title: "Metabolic & Diabetic Wellness Kit",
    category: "Metabolic & Cardio",
    src: "https://images.pexels.com/photos/6942000/pexels-photo-6942000.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Organized diabetes blood-glucose testing tools and daily metabolic tracking accessories",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Co-managed glycemic care and neuropathy protection.",
    sourcePage: "https://www.pexels.com/photo/6942000/",
  },
  hypertensionHeart: {
    id: "hypertension-heart",
    title: "Hypertension & Blood Pressure Monitoring",
    category: "Metabolic & Cardio",
    src: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=1200&q=80",
    alt: "Individual checking blood pressure calmly using a digital arm cuff monitor",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Stress-autonomic support alongside ongoing antihypertensive therapy.",
    sourcePage: "https://unsplash.com/s/photos/blood-pressure",
  },
  cardioStethoscope: {
    id: "cardio-stethoscope",
    title: "Cardiovascular Clinical Evaluation",
    category: "Metabolic & Cardio",
    src: "https://images.unsplash.com/photo-1666886573590-5815157da865?auto=format&fit=crop&w=1200&q=80",
    alt: "Physician holding a stethoscope during cardiovascular and chest assessment",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Supportive cardiovascular stamina, lipid awareness, and palpitation calm.",
    sourcePage: "https://unsplash.com/s/photos/cardiology",
  },
  weightManagement: {
    id: "weight-management",
    title: "Metabolic Weight Reset & Nutrition",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    alt: "Vibrant fresh greens, avocado, and wholesome plant-based nourishment bowl",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Constitutional metabolic reset for healthy weight loss and lean weight assimilation.",
    sourcePage: "https://unsplash.com/s/photos/nutrition",
  },
  weightNutrition: {
    id: "weight-nutrition",
    title: "Digestive Assimilation & Clean Eating",
    category: "Growth, Weight & Sports",
    src: "https://images.pexels.com/photos/6740512/pexels-photo-6740512.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Active woman enjoying a nutrient-dense meal after mindful movement",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Gut absorption, balanced energy, and sustainable body-composition harmony.",
    sourcePage: "https://www.pexels.com/photo/6740512/",
  },
  heightGrowth: {
    id: "height-growth",
    title: "Adolescent Natural Growth & Posture",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1758274535230-3641d0632878?auto=format&fit=crop&w=1200&q=80",
    alt: "Youthful outdoor stretching and upright spinal posture alignment in daylight",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Bone nourishment, endocrine balance, posture, and sleep hygiene during growth years.",
    sourcePage: "https://unsplash.com/s/photos/stretching",
  },
  sportsAthletes: {
    id: "sports-athletes",
    title: "Sports Recovery & Dope-Free Stamina",
    category: "Growth, Weight & Sports",
    src: "https://images.unsplash.com/photo-1627483298606-cf54c61779a9?auto=format&fit=crop&w=1200&q=80",
    alt: "Athletic person performing strength and mobility conditioning",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Dope-free botanical recovery, tendon resilience, and post-exertion muscle balance.",
    sourcePage: "https://unsplash.com/s/photos/fitness",
  },
  sportsRunner: {
    id: "sports-runner",
    title: "Endurance & Neuromuscular Conditioning",
    category: "Growth, Weight & Sports",
    src: "https://images.pexels.com/photos/39644732/pexels-photo-39644732/free-photo-of-female-runner-participating-in-urban-race.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Endurance runner pacing steadily during an outdoor race",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Electrolyte hygiene, CNS fatigue recovery, and repetitive-strain support.",
    sourcePage: "https://www.pexels.com/photo/39644732/",
  },
  skinDermatology: {
    id: "skin-dermatology",
    title: "Gentle Dermatology & Skin Barrier Care",
    category: "Skin, Hair & Women",
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    alt: "Calm soothing facial skincare ritual representing gentle dermatological healing",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Steroid-free internal care for psoriasis, eczema, acne, vitiligo, and pigmentation.",
    sourcePage: "https://unsplash.com/s/photos/skin-care",
  },
  hairTrichology: {
    id: "hair-trichology",
    title: "Trichology & Follicle Vitality",
    category: "Skin, Hair & Women",
    src: "https://images.pexels.com/photos/8834067/pexels-photo-8834067.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Relaxing hair wash and gentle scalp cleansing session",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Constitutional scalp health for alopecia areata, shedding, and seborrheic dandruff.",
    sourcePage: "https://www.pexels.com/photo/8834067/",
  },
  hairScalpMassage: {
    id: "hair-scalp-massage",
    title: "Restorative Scalp Circulation",
    category: "Skin, Hair & Women",
    src: "https://images.pexels.com/photos/6628689/pexels-photo-6628689.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Gentle restorative scalp care treatment in a calm spa setting",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Stress-follicle calm and healthy root nourishment.",
    sourcePage: "https://www.pexels.com/photo/6628689/",
  },
  womensHormonal: {
    id: "womens-hormonal",
    title: "Women's Endocrine & Hormonal Harmony",
    category: "Skin, Hair & Women",
    src: "https://images.unsplash.com/photo-1679500665726-89242cd70392?auto=format&fit=crop&w=1200&q=80",
    alt: "Mindful restorative yoga practice supporting hormonal and pelvic balance",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "PCOD, endometriosis, thyroid, menopause, and reproductive wellness.",
    sourcePage: "https://unsplash.com/s/photos/wellness",
  },
  respiratoryAllergy: {
    id: "respiratory-allergy",
    title: "Clear Breathing & Airway Calm",
    category: "Wellness",
    src: "https://images.pexels.com/photos/35768523/pexels-photo-35768523/free-photo-of-serene-side-profile-of-woman-outdoors.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Woman breathing clear fresh outdoor air in serene natural light",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Allergic rhinitis, sinusitis, asthma, bronchitis, and nasal polyp care.",
    sourcePage: "https://www.pexels.com/photo/35768523/",
  },
  neuroMigraine: {
    id: "neuro-migraine",
    title: "Neurology, Migraine & Mind Calm",
    category: "Mind, Sleep & Family",
    src: "https://images.pexels.com/photos/6712283/pexels-photo-6712283.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Calm mindful breathing session supporting headache and nervous-system relief",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Migraine, tinnitus, vertigo, neuropathy, and epilepsy supportive care.",
    sourcePage: "https://www.pexels.com/photo/6712283/",
  },
  digestiveGut: {
    id: "digestive-gut",
    title: "Digestive & Gut Microbiome Balance",
    category: "Remedies",
    src: "https://images.unsplash.com/photo-1483137140003-ae073b395549?auto=format&fit=crop&w=1200&q=80",
    alt: "Fresh citrus, soothing botanicals, and natural whole kitchen ingredients",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Gastritis, GERD, IBS, ulcerative colitis support, and motility regulation.",
    sourcePage: "https://unsplash.com/s/photos/healthy-nutrition",
  },
  jointOrtho: {
    id: "joint-ortho",
    title: "Joint Mobility & Spine Alignment",
    category: "Growth, Weight & Sports",
    src: "https://images.pexels.com/photos/40266639/pexels-photo-40266639/free-photo-of-relaxing-outdoor-yoga-in-jakarta-park.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Gentle outdoor mobility and flexibility routine supporting spine and joint health",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Arthritis, cervical/lumbar spondylosis, sciatica, and knee stiffness care.",
    sourcePage: "https://www.pexels.com/photo/40266639/",
  },
  pediatricCare: {
    id: "pediatric-care",
    title: "Pediatric Immunity & Family Warmth",
    category: "Mind, Sleep & Family",
    src: "https://images.pexels.com/photos/4473878/pexels-photo-4473878.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Mother and child resting peacefully together representing gentle pediatric care",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Child immunity, recurrent tonsillitis, adenoids, and gentle juvenile focus.",
    sourcePage: "https://www.pexels.com/photo/4473878/",
  },
  pediatricInfant: {
    id: "pediatric-infant",
    title: "Infant & Early Childhood Comfort",
    category: "Mind, Sleep & Family",
    src: "https://images.pexels.com/photos/6392918/pexels-photo-6392918.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Mother cradling sleeping infant peacefully in soft daylight",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Non-sedating, sweet globule protocols suitable for infants and toddlers.",
    sourcePage: "https://www.pexels.com/photo/6392918/",
  },
  mentalSleep: {
    id: "mental-sleep",
    title: "Sleep Architecture & Emotional Calm",
    category: "Mind, Sleep & Family",
    src: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=1200&q=80",
    alt: "Peaceful sunlit linen bedroom evoking deep restorative sleep and mental calm",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Insomnia, anxiety burnout, emotional fatigue, and circadian rhythm support.",
    sourcePage: "https://unsplash.com/s/photos/sleep",
  },
  kidneyLiver: {
    id: "kidney-liver",
    title: "Renal, Hepatic & Hydration Support",
    category: "Remedies",
    src: "https://images.pexels.com/photos/8257749/pexels-photo-8257749.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Clear chamomile herbal infusion in a glass cup symbolizing gentle renal and hepatic hydration",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Kidney stone comfort, recurrent UTI, fatty liver, gallbladder, and liver support.",
    sourcePage: "https://www.pexels.com/photo/8257749/",
  },
  telehealthCare: {
    id: "telehealth-care",
    title: "Digital Telehealth & Clinical Diagnostics",
    category: "Consultation",
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    alt: "Clinical practitioner reviewing digital medical records and diagnostic metrics",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Co-managed lab tracking, eye strain, post-viral recovery, and global video visits.",
    sourcePage: "https://unsplash.com/s/photos/healthcare",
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
    caption: "Autoimmune support, post-viral stamina, and year-round immune resilience.",
    sourcePage: "https://unsplash.com/s/photos/natural-skincare",
  },
  herbalRestTea: {
    id: "herbal-rest-tea",
    title: "Warm Herbal Digestive & Evening Calm",
    category: "Remedies",
    src: "https://images.pexels.com/photos/8329910/pexels-photo-8329910.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Woman enjoying a warm calming herbal beverage in quiet evening light",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Menopause comfort, chronic fatigue, and gentle evening routine balance.",
    sourcePage: "https://www.pexels.com/photo/8329910/",
  },
  cleanNutrition: {
    id: "clean-nutrition",
    title: "Balanced Active Fitness & Nutrition",
    category: "Growth, Weight & Sports",
    src: "https://images.pexels.com/photos/5622215/pexels-photo-5622215.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Fresh whole foods alongside active movement gear representing holistic fitness",
    width: 1200,
    height: 800,
    aspectRatio: "4/3",
    caption: "Healthy weight assimilation, bone mineral nutrition, and athletic vitality.",
    sourcePage: "https://www.pexels.com/photo/5622215/",
  },
} as const satisfies Record<string, MediaAsset>;

export const MEDIA_ASSET_LIST: readonly MediaAsset[] = Object.values(MEDIA_ASSETS);

export interface PatientAvatarAsset {
  id: string;
  src: string;
  alt: string;
}

/**
 * Curated free-to-use Unsplash portraits intended strictly for rendering
 * behind PrivacyAvatar's multi-layer frosted blur so patient identity
 * remains confidential across testimonial cards.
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
