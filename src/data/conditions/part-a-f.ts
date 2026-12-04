/**
 * Homeokriti Clinical Catalog — Letters A through F (24 Conditions)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { DiseaseCondition } from "@/data/diseaseTypes";
import { MEDIA_ASSETS } from "@/data/mediaAssets";

export const CONDITIONS_A_TO_F: readonly DiseaseCondition[] = [
  // =========================================================================
  // A
  // =========================================================================
  {
    slug: "acne",
    name: "Acne & Cystic Breakouts",
    letter: "A",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Constitutional homeopathic care targeting sebaceous overactivity, hormonal fluctuations, and recurring inflammatory cysts without harsh retinoids or antibiotics.",
    commonSymptoms: [
      "Recurring pustules, papules, or deep tender nodules along the cheeks, jawline, or back",
      "Excess oiliness paired with post-inflammatory dark marks or pitted scarring tendency",
      "Pre-menstrual flares, stress-triggered breakouts, or digestive sluggishness",
      "Skin sensitivity and rebound flares after discontinuing topical antibiotics",
    ],
    homeopathicPerspective:
      "Classical homeopathy views chronic acne not merely as clogged pores, but as an internal psoric-sycotic expression reflecting sebaceous hypersensitivity, endocrine rhythm, and digestive sluggishness. Constitutional remedies matched to thermal temperament, cycle rhythm, and stress triggers calm oil secretion without drying the barrier.",
    integrativeSupportNote:
      "Works safely alongside gentle non-comedogenic cleansers and mineral sunscreens. If using prescription oral isotretinoin or topical steroids, share exact doses so co-management remains well-coordinated.",
    lifestyleAndNutrition: [
      "Use a mild, fragrance-free non-comedogenic cleanser twice daily without abrasive physical scrubs.",
      "Limit high-glycemic refined sugars and excessive whey or skim dairy during active flare phases.",
      "Prioritize consistent sleep before 11:00 PM to help steady cortisol and androgen rhythms.",
      "Avoid picking cystic lesions and change pillowcases every 2 to 3 days.",
    ],
    estimatedTimeline:
      "Initial calming of active flares within 4–8 weeks; 3–6 months for deeper sebaceous and hormonal stabilization.",
    faqs: [
      {
        question: "Does homeopathic acne treatment cause an initial purge?",
        answer:
          "Occasional mild clearing can appear briefly after stopping topical steroids, though properly matched constitutional potencies aim for steady calming rather than harsh aggravation.",
      },
      {
        question: "Can I continue moisturizer and sunscreen during care?",
        answer:
          "Yes. Plain mineral sunscreen and light barrier moisturizers do not interfere with sublingual globules.",
      },
      {
        question: "Is constitutional care helpful for adult jawline or PCOD acne?",
        answer:
          "Yes. Case-taking maps menstrual cycles, sleep, and stress alongside skin lesions so hormonal balance and skin clarity improve concurrently.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
    featured: true,
  },
  {
    slug: "allergic-rhinitis",
    name: "Allergic Rhinitis",
    letter: "A",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Respiratory & ENT",
    shortSummary:
      "Non-drowsy immune desensitization for morning sneezing bouts, nasal congestion, and seasonal pollen or house-dust reactivity.",
    commonSymptoms: [
      "Paroxysmal sneezing on waking or entering air-conditioned rooms",
      "Clear watery nasal discharge alternating with stuffy blocked nostrils",
      "Itchy palate, ears, and watery redness of the eyes",
      "Post-nasal drip causing morning throat irritation and daytime fatigue",
    ],
    homeopathicPerspective:
      "Allergic rhinitis reflects an exaggerated mucosal hypersensitivity toward harmless triggers like house dust, pollen, or temperature drops. Constitutional remedies recalibrate immune reactivity without anticholinergic dryness or sedation.",
    integrativeSupportNote:
      "Safe alongside prescribed nasal sprays or emergency antihistamines; conventional usage is only tapered gradually as morning nasal calm persists.",
    lifestyleAndNutrition: [
      "Wash bedding weekly in warm water and use breathable dust-mite pillow covers.",
      "Perform gentle saline nasal irrigation before bedtime during high-pollen weeks.",
      "Avoid abrupt transitions from warm outdoor air directly into chilled AC drafts.",
      "Include vitamin-C rich fresh fruits and warm turmeric-ginger infusions.",
    ],
    estimatedTimeline:
      "Acute symptom relief often begins within 2–4 weeks; full seasonal resilience typically builds across 3–6 months.",
    faqs: [
      {
        question: "Will homeopathic medicines make me sleepy during work?",
        answer:
          "No. Remedies contain zero sedating antihistamines and keep daytime focus completely sharp.",
      },
      {
        question: "Is it safe for school-going children with dust allergies?",
        answer:
          "Yes. Gentle sweet globules are non-habit-forming and easy for children to dissolve sublingually.",
      },
      {
        question: "Can it help year-round perennial dust allergies?",
        answer:
          "Yes. Constitutional desensitization addresses both seasonal pollen peaks and year-round house-dust triggers.",
      },
    ],
    imageUrl: MEDIA_ASSETS.respiratoryAllergy.src,
    imageAlt: MEDIA_ASSETS.respiratoryAllergy.alt,
    testimonialCategory: "Allergies",
    featured: true,
  },
  {
    slug: "asthma",
    name: "Asthma & Bronchial Care",
    letter: "A",
    pillar: "Chronic Care",
    careType: "Integrative Supportive Care",
    category: "Respiratory & ENT",
    shortSummary:
      "Integrative constitutional care aimed at lowering airway hyper-responsiveness, reducing episode frequency, and improving seasonal stamina alongside prescribed inhalers.",
    commonSymptoms: [
      "Recurrent wheezing, whistling chest sounds, or tightness on exertion",
      "Nighttime or early-morning dry coughing triggered by cold air or dust",
      "Shortness of breath after viral colds or exposure to smoke and perfumes",
      "Thick mucus during seasonal humidity transitions",
    ],
    homeopathicPerspective:
      "Bronchial asthma involves inherited mucosal hypersensitivity and bronchial smooth-muscle spasm. Individualized constitutional remedies strengthen respiratory vitality and lengthen symptom-free intervals.",
    integrativeSupportNote:
      "Homeopathy serves strictly as integrative supportive care alongside your pulmonologist's rescue and controller inhalers. Never stop prescribed bronchodilators abruptly or substitute remedies during acute severe breathlessness.",
    lifestyleAndNutrition: [
      "Practice slow diaphragmatic breathing exercises daily when airways are calm.",
      "Minimize household smoke, aerosol fragrances, incense, and damp indoor mold.",
      "Stay hydrated with warm fluids and avoid iced beverages before bedtime.",
      "Carry your prescribed rescue inhaler at all times as directed by your specialist.",
    ],
    estimatedTimeline:
      "Lower trigger sensitivity often appears in 6–10 weeks; sustained seasonal stability develops over 6–12 months.",
    faqs: [
      {
        question: "Should I stop my inhaler when starting homeopathy?",
        answer:
          "Never stop rescue or controller inhalers abruptly. Any step-down is considered only gradually with objective breathing stability and physician guidance.",
      },
      {
        question: "Can children with post-viral wheezing benefit?",
        answer:
          "Yes. Early supportive constitutional care often lessens recurrent wheezing after viral colds.",
      },
      {
        question: "Are remedies compatible with montelukast or steroid inhalers?",
        answer:
          "Yes, classical dilutions have zero chemical interactions with inhaled or oral respiratory medicines.",
      },
    ],
    imageUrl: MEDIA_ASSETS.holisticConsultation.src,
    imageAlt: MEDIA_ASSETS.holisticConsultation.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "arthritis",
    name: "Arthritis & Joint Inflammation",
    letter: "A",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Steroid-free constitutional management to ease joint stiffness, weather-related aching, and inflammatory wear without gastric or renal strain.",
    commonSymptoms: [
      "Morning joint stiffness lasting over 20–30 minutes upon waking",
      "Deep aching, warmth, or mild swelling in knees, fingers, wrists, or ankles",
      "Pain aggravated by damp monsoon weather, prolonged sitting, or first motion",
      "Gradual decline in grip strength and stair-climbing comfort",
    ],
    homeopathicPerspective:
      "Homeopathy differentiates arthritis precisely by motion and thermal modalities alongside constitutional reactivity, helping calm joint inflammation without chronic NSAID stomach irritation.",
    integrativeSupportNote:
      "Safe alongside physiotherapy, vitamin D/calcium supplementation, and specialist rheumatology regimens without gastric or renal drug interaction.",
    lifestyleAndNutrition: [
      "Perform gentle morning range-of-motion stretches before loading joints.",
      "Maintain healthy body weight to offload mechanical knee and hip compression.",
      "Include omega-3 rich walnuts, flaxseeds, and anti-inflammatory turmeric in meals.",
      "Apply warm compresses on stiff joints during cold or damp spells.",
    ],
    estimatedTimeline:
      "Morning stiffness often softens within 4–8 weeks; durable joint comfort progresses over 4–9 months.",
    faqs: [
      {
        question: "Do remedies contain hidden painkillers or steroids?",
        answer:
          "No. Homeokriti dispenses exclusively sealed, certified homeopathic dilutions with full ingredient transparency.",
      },
      {
        question: "Can older adults with acidity or kidney sensitivity take this?",
        answer:
          "Yes. Ultra-diluted oral remedies do not irritate gastric lining or burden renal clearance.",
      },
      {
        question: "Should I bring ESR, CRP, and X-ray reports?",
        answer:
          "Yes. Prior labs and imaging clarify inflammatory versus degenerative joint patterns accurately.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "autoimmune-disorders-support",
    name: "Autoimmune Disorders Support",
    letter: "A",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Integrative constitutional immunomodulation aimed at easing systemic fatigue, inflammatory flares, and stress sensitivity alongside specialist autoimmune care.",
    commonSymptoms: [
      "Fluctuating joint aching, morning fatigue, or recurring low-grade inflammatory flares",
      "Elevated autoimmune markers (ANA, anti-TPO, RF, ESR) requiring continuous monitoring",
      "Cold-sensitivity, dry eyes/mouth, skin rashes, or gut reactivity during stress",
      "Sleep fragmentation and emotional exhaustion from chronic symptom cycling",
    ],
    homeopathicPerspective:
      "Classical homeopathy views autoimmune susceptibility through deep constitutional and miasmatic profiling—evaluating emotional trauma, gut-immune balance, and flare triggers to support calmer immune self-regulation without harsh immune shutdown.",
    integrativeSupportNote:
      "Strictly co-managed alongside rheumatology, endocrinology, or internal medicine care. Never discontinue prescribed DMARDs, biologics, or corticosteroids abruptly; remedies complement specialist protocols to improve day-to-day comfort and flare resilience.",
    lifestyleAndNutrition: [
      "Adopt a minimally processed anti-inflammatory diet rich in cooked vegetables, omega-3s, and clean proteins.",
      "Protect 7.5–8 hours of restorative sleep and pace work schedules to avoid burnout spikes.",
      "Monitor inflammatory markers (ESR, CRP) and specialist reviews at recommended intervals.",
      "Incorporate gentle restorative breathwork or low-impact yoga to lower cortisol reactivity.",
    ],
    estimatedTimeline:
      "Energy and sleep quality often begin steadying in 6–10 weeks; broader flare-interval stabilization spans 6–12+ months.",
    faqs: [
      {
        question: "Can homeopathy cure or reverse autoimmune antibodies overnight?",
        answer:
          "No honest clinician promises an instant cure. Constitutional care works integratively to reduce symptom burden, calm stress-linked flare frequency, and support overall quality of life alongside medical monitoring.",
      },
      {
        question: "Is it safe alongside immunosuppressants or biologics?",
        answer:
          "Yes. Homeopathic dilutions act non-chemically and do not clash with prescribed rheumatologic medications.",
      },
      {
        question: "What conditions fall under autoimmune supportive care?",
        answer:
          "We support Hashimoto's thyroiditis, rheumatoid arthritis, psoriasis, vitiligo, ulcerative colitis, and early connective-tissue fatigue patterns.",
      },
    ],
    imageUrl: MEDIA_ASSETS.immunityVitality.src,
    imageAlt: MEDIA_ASSETS.immunityVitality.alt,
    testimonialCategory: "Skin & Psoriasis",
  },
  {
    slug: "anxiety-stress-burnout",
    name: "Anxiety & Stress Burnout",
    letter: "A",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Non-sedating constitutional support calming nervous overactivity, anticipatory worry, palpitations, and occupational burnout without dependency.",
    commonSymptoms: [
      "Persistent racing thoughts, anticipatory dread, or chest tightness under work pressure",
      "Gastric butterflies, shallow breathing, or tension headaches during stressful weeks",
      "Mental exhaustion paired with wired restlessness late at night",
      "Irritability, overwhelm, and difficulty unwinding after screen-heavy workdays",
    ],
    homeopathicPerspective:
      "Hahnemannian case-taking treats mental-emotional strain and physical somatization as one unified state. Individualized remedies calm autonomic hyper-arousal gently without dulling cognition or creating sedative withdrawal.",
    integrativeSupportNote:
      "Safe alongside counseling, CBT therapy, or existing psychiatric prescriptions. Never stop prescribed SSRIs or anxiolytics abruptly; consult your psychiatrist for any medication adjustments.",
    lifestyleAndNutrition: [
      "Limit excess caffeine after 1:00 PM and keep blood sugar steady with balanced protein meals.",
      "Schedule a 30-minute screen-free evening wind-down and 10 minutes of slow nasal box breathing.",
      "Get morning sunlight exposure within 45 minutes of waking to anchor circadian calm.",
      "Maintain regular moderate walking or strength exercise to metabolize excess adrenaline.",
    ],
    estimatedTimeline:
      "Nervous tension and sleep quality often ease in 2–5 weeks; deeper stress resilience consolidates over 2–4 months.",
    faqs: [
      {
        question: "Will these remedies cause daytime drowsiness or brain fog?",
        answer:
          "No. Homeopathic remedies are completely non-sedating and preserve crisp mental clarity.",
      },
      {
        question: "Are they safe alongside therapy or prescribed anxiety medication?",
        answer:
          "Yes, they integrate smoothly with psychotherapy and prescribed psychiatric medications.",
      },
      {
        question: "What if acute panic causes severe chest pain?",
        answer:
          "New-onset severe chest pain or shortness of breath should always receive urgent cardiac medical screening first.",
      },
    ],
    imageUrl: MEDIA_ASSETS.mentalSleep.src,
    imageAlt: MEDIA_ASSETS.mentalSleep.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // B
  // =========================================================================
  {
    slug: "hypertension-blood-pressure",
    name: "Blood Pressure & Hypertension Supportive Care",
    letter: "B",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Integrative constitutional support addressing stress spikes, vascular tension, and sleep quality safely alongside ongoing blood pressure medication.",
    commonSymptoms: [
      "Stress-reactive systolic spikes during hectic workdays or poor sleep",
      "Occipital morning heaviness, mild temple throbbing, or nervous palpitations",
      "Borderline pre-hypertension or fluctuating readings alongside white-coat anxiety",
      "Fluid retention, sluggish metabolism, or elevated stress cortisol",
    ],
    homeopathicPerspective:
      "Hypertension involves vascular stiffness, renal-salt balance, and sympathetic nervous reactivity. Constitutional prescribing targets autonomic hyper-reactivity, sleep recovery, and stress-induced pressure surges as a supportive companion to cardiology care.",
    integrativeSupportNote:
      "NEVER stop or reduce prescribed antihypertensive tablets on your own. Homeopathic support works cleanly alongside physician-prescribed BP medicines while home cuff logs and physician reviews guide all medication decisions safely.",
    lifestyleAndNutrition: [
      "Reduce hidden sodium from packaged snacks, pickles, and restaurant sauces; boost potassium-rich greens.",
      "Walk briskly 30–40 minutes most days and practice slow paced breathing (6 breaths/minute) daily.",
      "Log morning and evening blood pressure readings consistently for physician review.",
      "Prioritize restorative sleep and screen for snoring or sleep apnea if mornings feel unrefreshing.",
    ],
    estimatedTimeline:
      "Stress-spike calm and sleep steadiness within 4–8 weeks; sustained autonomic support across 3–6+ months.",
    faqs: [
      {
        question: "Can I stop my blood pressure tablets once I start homeopathy?",
        answer:
          "No. Stopping BP medications abruptly risks dangerous rebounds. Any dose change is strictly decided by your cardiologist or primary physician based on sustained readings.",
      },
      {
        question: "Can homeopathic dilutions interact with beta-blockers or ACE inhibitors?",
        answer:
          "No. Regulated homeopathic potencies have zero chemical interactions with cardiovascular prescriptions.",
      },
      {
        question: "What blood pressure readings require emergency hospital care?",
        answer:
          "Readings above 180/120 mmHg, or any reading accompanied by chest pain, shortness of breath, vision change, or numbness, require emergency hospital care immediately.",
      },
    ],
    imageUrl: MEDIA_ASSETS.hypertensionHeart.src,
    imageAlt: MEDIA_ASSETS.hypertensionHeart.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "bronchitis",
    name: "Bronchitis & Recurrent Chest Congestion",
    letter: "B",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Respiratory & ENT",
    shortSummary:
      "Constitutional respiratory care clearing lingering bronchial phlegm, soothing nocturnal cough spasms, and curbing repeated winter chest infections.",
    commonSymptoms: [
      "Persistent wet or rattling cough lingering weeks after a common cold",
      "Chest heaviness with yellowish or clear tenacious mucus expectoration",
      "Cough worsened by lying flat at night, cold drinks, or morning mist",
      "Repeated seasonal reliance on antibiotics for chest colds",
    ],
    homeopathicPerspective:
      "Recurrent bronchitis reflects sluggish mucosal clearance and lowered bronchial vitality. Constitutional remedies evaluate cough tone, sputum character, and weather triggers to soothe airway irritation and lower recurrent flare susceptibility.",
    integrativeSupportNote:
      "Compatible with prescribed inhalers and steam therapy. Persistent high fever, rust/blood-tinged sputum, or breathing distress requires prompt chest examination and medical intervention.",
    lifestyleAndNutrition: [
      "Inhale plain warm steam for 5–10 minutes before sleep during active congestion.",
      "Eliminate active and passive smoke, incense fumes, and dusty rooms.",
      "Favor warm soups, ginger-tulsi water, and avoid chilled drinks or dairy excess during flares.",
      "Practice gentle pursed-lip exhalation to support natural phlegm clearance.",
    ],
    estimatedTimeline:
      "Acute bronchial cough relief within 1–3 weeks; seasonal recurrence reduction across 3–5 months.",
    faqs: [
      {
        question: "Can homeopathy prevent repeated winter bronchitis episodes?",
        answer:
          "Constitutional care during calm intervals strengthens mucosal defenses so routine colds stop descending into prolonged bronchitis.",
      },
      {
        question: "Is it safe if I have high blood pressure and cannot take standard cough syrups?",
        answer:
          "Yes. Homeopathic remedies contain no decongestant stimulants that raise blood pressure.",
      },
      {
        question: "When should I get a chest X-ray?",
        answer:
          "Any cough persisting past 3 weeks, or accompanied by fever or weight loss, requires clinical auscultation and imaging.",
      },
    ],
    imageUrl: MEDIA_ASSETS.wellnessCare.src,
    imageAlt: MEDIA_ASSETS.wellnessCare.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "back-pain-lumbago",
    name: "Back Pain & Lumbar Spondylosis",
    letter: "B",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Gentle non-habit-forming support for lumbar spondylosis stiffness, muscular lower-back spasms, and desk-posture strain.",
    commonSymptoms: [
      "Dull aching or sudden catching pain across the lower lumbar spine",
      "Stiffness after prolonged desk sitting or rising from a low chair",
      "Muscular tightness triggered by damp drafts, lifting strain, or fatigue",
      "Morning rigidity easing gradually after gentle stretching",
    ],
    homeopathicPerspective:
      "Homeopathy differentiates lumbar spondylosis by exact motion, pressure, and thermal modalities—easing paraspinal muscle guarding and local nerve inflammation gently without sedating muscle relaxants.",
    integrativeSupportNote:
      "Pairs ideally with guided core-strengthening physiotherapy and ergonomics. Sudden bladder/bowel changes or progressive leg weakness require immediate emergency spine evaluation.",
    lifestyleAndNutrition: [
      "Stand and walk for 2 minutes every 45 minutes of desk work.",
      "Use ergonomic lumbar support and sleep on a medium-firm supportive mattress.",
      "Build core stability gently via physiotherapist-approved bridges and pelvic tilts.",
      "Maintain adequate vitamin D, calcium, and protein intake for spinal musculature.",
    ],
    estimatedTimeline:
      "Acute spasm relief in 2–4 weeks; chronic postural stabilization over 2–4 months.",
    faqs: [
      {
        question: "Should homeopathy be combined with physiotherapy?",
        answer:
          "Yes. Remedies ease tissue spasm while targeted physical therapy builds durable lumbar stability.",
      },
      {
        question: "What if lumbar pain shoots down one leg?",
        answer:
          "Radiating leg symptoms indicate nerve-root irritation (sciatica) and should be reviewed alongside any MRI findings.",
      },
      {
        question: "Is it safe for seniors with osteopenia?",
        answer:
          "Yes, remedies are non-gastric and pair cleanly with bone-health nutrition.",
      },
    ],
    imageUrl: MEDIA_ASSETS.clinicInterior.src,
    imageAlt: MEDIA_ASSETS.clinicInterior.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // C
  // =========================================================================
  {
    slug: "cancer-supportive-care",
    name: "Cancer Supportive & Palliative Care",
    letter: "C",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Compassionate integrative & palliative constitutional care supporting chemotherapy/radiation comfort, mucosal soothing, appetite, sleep, and emotional resilience alongside oncology treatment.",
    commonSymptoms: [
      "Treatment-related nausea, metallic taste, mouth sores (mucositis), or loss of appetite",
      "Deep cancer-related exhaustion, sleep fragmentation, and heightened emotional anxiety",
      "Radiation skin dryness/irritation or peripheral tingling discomfort",
      "Supportive vitality and pain-comfort needs during palliative recovery phases",
    ],
    homeopathicPerspective:
      "Homeokriti approaches oncology strictly as compassionate **Integrative & Palliative Supportive Care**—never as an alternative to oncology. Ultra-diluted constitutional remedies aim to ease nausea, oral mucosal tenderness, post-chemo exhaustion, hot flashes, and emotional distress so patients tolerate life-saving conventional therapy more comfortably.",
    integrativeSupportNote:
      "MANDATORY ONCOLOGY CO-MANAGEMENT: Homeopathy never replaces surgery, chemotherapy, radiation, targeted therapy, or immunotherapy, and makes no false cancer-cure claims. All supportive remedies are shared transparently with your oncologist—using pure lactose/water dilutions when sugar avoidance or chemo timing is advised.",
    lifestyleAndNutrition: [
      "Coordinate every dietary supplement and remedy transparently with your treating oncology team.",
      "Favor small, easy-to-digest nutrient-dense meals, soft proteins, and hydration sips during chemo nausea.",
      "Protect oral hygiene with gentle bland baking-soda or saline rinses if mucosal soreness develops.",
      "Prioritize gentle emotional counseling, calm rest, and caregiver support throughout cycles.",
    ],
    estimatedTimeline:
      "Supportive symptom comfort (nausea, sleep, anxiety) is reviewed cycle-by-cycle alongside ongoing oncology milestones.",
    faqs: [
      {
        question: "Does Homeokriti claim to cure cancer with homeopathy alone?",
        answer:
          "Absolutely not. We strictly prohibit stopping or delaying life-saving oncology treatments. Homeopathy is offered solely as gentle integrative and palliative supportive care to help comfort, appetite, sleep, and emotional resilience.",
      },
      {
        question: "Can ultra-diluted homeopathic globules interfere with chemotherapy drugs?",
        answer:
          "High-dilution remedies contain negligible physical chemical mass and do not alter hepatic CYP450 chemotherapy clearance, though every supportive measure should be shared openly with your oncologist.",
      },
      {
        question: "Can family caregivers arrange video consultations if the patient cannot travel?",
        answer:
          "Yes. Gentle encrypted video consultations accommodate bedside participation so weakened patients avoid stressful clinic travel.",
      },
    ],
    imageUrl: MEDIA_ASSETS.oncologySupport.src,
    imageAlt: MEDIA_ASSETS.oncologySupport.alt,
    testimonialCategory: "Allergies",
    featured: true,
  },
  {
    slug: "cervical-spondylosis",
    name: "Cervical Spondylosis",
    letter: "C",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Constitutional care relieving neck stiffness, shoulder tension, cervicogenic headaches, and radiating arm tingling without sedatives.",
    commonSymptoms: [
      "Chronic neck stiffness and crepitus when turning the head",
      "Aching across upper shoulders, shoulder blades, or base of the skull",
      "Intermittent tingling or pins-and-needles down the forearm or fingers",
      "Occasional positional dizziness with rapid upward neck tilting",
    ],
    homeopathicPerspective:
      "While bony osteophytes on X-ray remain structural, surrounding nerve-root irritation and paraspinal spasm respond strongly to constitutional remedies matched to thermal and motion triggers.",
    integrativeSupportNote:
      "Complements cervical physiotherapy and ergonomic workstation setup. Progressive hand weakness or gait imbalance warrants prompt neuro-orthopedic MRI assessment.",
    lifestyleAndNutrition: [
      "Raise laptop and monitor screens to eye level to reduce forward neck flexion.",
      "Use a thin contoured cervical pillow supporting neutral alignment.",
      "Perform gentle chin-tuck and scapular retraction exercises twice daily.",
      "Apply warm moist compresses across tight trapezius muscles at day's end.",
    ],
    estimatedTimeline:
      "Neck stiffness and headaches often ease in 3–6 weeks; lasting comfort over 3–6 months.",
    faqs: [
      {
        question: "Can homeopathy help cervical dizziness?",
        answer:
          "Yes. Calming upper cervical muscle spasm frequently resolves tension-related cervicogenic dizziness.",
      },
      {
        question: "Should I wear a neck collar all day?",
        answer:
          "Avoid continuous unguided collar wear, which weakens neck stabilizers; reserve briefly for acute flares if advised.",
      },
      {
        question: "Do ergonomic habits really matter alongside medicine?",
        answer:
          "Yes—remedies calm inflammation while posture changes stop daily mechanical re-injury.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "constipation",
    name: "Chronic Constipation",
    letter: "C",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Digestive & Metabolic",
    shortSummary:
      "Non-habit-forming digestive regulation restoring natural peristaltic rhythm without harsh stimulant laxatives.",
    commonSymptoms: [
      "Infrequent bowel movements (fewer than three weekly) or incomplete evacuation",
      "Hard dry stools causing straining, fissures, or piles",
      "Lower abdominal heaviness, bloating, and sluggish appetite",
      "Dependence on nightly herbal or stimulant laxatives",
    ],
    homeopathicPerspective:
      "Homeopathy distinguishes carefully between atonic dryness, ineffectual urging, travel suppression, and stress-gut tension—restoring coordinated natural peristalsis gently.",
    integrativeSupportNote:
      "Safe alongside dietary fiber and thyroid evaluations. New-onset constipation after age 50, dark/bloody stools, or unexplained weight loss requires timely gastroenterology screening.",
    lifestyleAndNutrition: [
      "Drink 2 to 2.5 liters of fluids daily, beginning with warm water upon waking.",
      "Combine soluble and insoluble fiber from soaked chia/flax, greens, and whole fruit.",
      "Use a small footstool to elevate knees and never suppress morning bowel urges.",
      "Walk briskly for 25–30 minutes daily to stimulate natural gut motility.",
    ],
    estimatedTimeline:
      "Easier morning regularity within 2–4 weeks; laxative tapering across 2–4 months.",
    faqs: [
      {
        question: "Will I become dependent on homeopathic constipation medicine?",
        answer:
          "No. Remedies gently restore physiological bowel tone and are tapered once regularity stabilizes.",
      },
      {
        question: "Is it safe for children who withhold stools?",
        answer:
          "Yes. Sweet globules soften stool patterns and ease fear-based withholding alongside hydration.",
      },
      {
        question: "Can thyroid sluggishness cause constipation?",
        answer:
          "Yes, which is why we review thyroid symptoms and TSH labs during intake.",
      },
    ],
    imageUrl: MEDIA_ASSETS.digestiveGut.src,
    imageAlt: MEDIA_ASSETS.digestiveGut.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "child-immunity-infections",
    name: "Child Immunity & Recurrent Infections",
    letter: "C",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Immunity, Pediatric & Urology",
    shortSummary:
      "Gentle pediatric constitutional care building natural resilience against frequent school colds, earaches, coughs, and low appetite without repeated antibiotic overload.",
    commonSymptoms: [
      "Catching feverish colds, coughs, or throat infections nearly every month at school",
      "Enlarged tonsils, mouth breathing, or recurrent middle-ear congestion",
      "Picky appetite, restless sleep, or slow recovery weight after viral illnesses",
      "Heightened bronchial wheezing triggered by weather drops or ice cream",
    ],
    homeopathicPerspective:
      "Pediatric constitutional homeopathy evaluates birth history, sleep sweat patterns, food cravings, temperament, and illness reactivity—strengthening mucosal and systemic immunity so children bounce back naturally.",
    integrativeSupportNote:
      "Works safely alongside routine pediatric vaccinations, vitamin D/iron checks, and pediatrician care. High persistent fever, ear-drum discharge, lethargy, or breathing distress always warrants immediate pediatric examination.",
    lifestyleAndNutrition: [
      "Serve warm home-cooked whole meals rich in protein, seasonal fruits, and zinc-rich seeds.",
      "Ensure age-appropriate consistent sleep (9–11 hours) and outdoor sunlight play daily.",
      "Teach gentle hand hygiene and limit ultra-processed sugary packaged snacks.",
      "Keep nasal passages comfortable with lukewarm saline drops during viral colds.",
    ],
    estimatedTimeline:
      "Milder illness severity within 4–8 weeks; noticeable drop in school sick-days across 3–6 months.",
    faqs: [
      {
        question: "Do children enjoy taking homeopathic globules?",
        answer:
          "Yes—mildly sweet #30 globules or clean water drops avoid bitter syrups and battles at dosing time.",
      },
      {
        question: "Does it interfere with childhood vaccinations?",
        answer:
          "No. Constitutional homeopathic care complements standard pediatric immunization schedules cleanly.",
      },
      {
        question: "When are antibiotics still required in children?",
        answer:
          "Confirmed bacterial pneumonia, severe strep throat, or high-risk pediatric infections require prompt physician-prescribed antibiotics.",
      },
    ],
    imageUrl: MEDIA_ASSETS.pediatricCare.src,
    imageAlt: MEDIA_ASSETS.pediatricCare.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // D
  // =========================================================================
  {
    slug: "diabetes-metabolic-support",
    name: "Diabetes Mellitus & Blood Sugar Metabolic Support",
    letter: "D",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Integrative constitutional care supporting glycemic stability, fatigue relief, sugar cravings, and diabetic nerve/renal wellness alongside prescribed diabetes treatment.",
    commonSymptoms: [
      "Post-meal energy crashes, afternoon fatigue, and persistent sugar cravings",
      "Fluctuating fasting or post-prandial glucose readings under stress",
      "Early tingling in feet, slow minor wound healing, or frequent nighttime urination",
      "Central metabolic sluggishness and high HbA1c despite diet effort",
    ],
    homeopathicPerspective:
      "Homeopathy does not replace insulin or oral hypoglycemics; rather, individualized constitutional remedies support insulin sensitivity, metabolic vitality, stress-cortisol glucose spikes, and early microvascular comfort alongside strict lifestyle therapy.",
    integrativeSupportNote:
      "ESSENTIAL MEDICAL CO-MANAGEMENT: Never discontinue metformin, SGLT2 inhibitors, GLP-1 agents, or insulin abruptly. Zero-sugar liquid dilution drops are dispensed so glycemic intake stays zero, and all adjustments follow physician HbA1c reviews.",
    lifestyleAndNutrition: [
      "Sequence meals with fiber-rich salad and protein before complex carbohydrates to blunt glucose spikes.",
      "Take a gentle 10–15 minute walk right after major meals and build lean muscle twice weekly.",
      "Request zero-sugar liquid dilution drops at Homeokriti if you prefer complete sugar avoidance.",
      "Maintain quarterly HbA1c, annual retinal screening, foot exams, and kidney microalbumin checks.",
    ],
    estimatedTimeline:
      "Daytime energy and craving balance within 4–8 weeks; metabolic metrics tracked across 3–6 month HbA1c cycles.",
    faqs: [
      {
        question: "Are sweet homeopathic globules dangerous for diabetics?",
        answer:
          "Four tiny #30 globules contain ~0.05g sugar (negligible glycemic load), and Homeokriti readily dispenses 100% sugar-free liquid dilution drops on request.",
      },
      {
        question: "Can homeopathy replace insulin in Type 1 or advanced Type 2 diabetes?",
        answer:
          "No. Life-sustaining insulin and essential physician-prescribed diabetes medications must always continue as directed.",
      },
      {
        question: "Does it help early burning feet or tingling?",
        answer:
          "Yes—integrative constitutional care pairs well with diabetic neuropathy monitoring and B12 support.",
      },
    ],
    imageUrl: MEDIA_ASSETS.diabetesMetabolic.src,
    imageAlt: MEDIA_ASSETS.diabetesMetabolic.alt,
    testimonialCategory: "PCOD & Hormonal",
    featured: true,
  },
  {
    slug: "dermatitis",
    name: "Dermatitis & Eczema",
    letter: "D",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Steroid-free immune modulation to calm red, itchy, weeping or scaly dermatitis and eczema patches while rebuilding barrier strength.",
    commonSymptoms: [
      "Itchy red patches on hands, eyelids, wrists, neck, or flexural creases",
      "Dry cracking, tiny oozing blisters, or thickened skin from scratching",
      "Burning triggered by soaps, detergents, metals, or seasonal dryness",
      "Nighttime itch flares disrupting deep sleep",
    ],
    homeopathicPerspective:
      "Classical homeopathy treats dermatitis as internal immune hypersensitivity rather than suppressing rashes with cortisone creams—calming mast-cell itch signaling so epidermal repair lasts.",
    integrativeSupportNote:
      "If currently applying potent topical steroids, we coordinate a gradual step-down alongside bland ceramide emollients so rebound flares stay minimal.",
    lifestyleAndNutrition: [
      "Switch to fragrance-free soap-free syndet cleansers and seal damp skin with plain emollients.",
      "Wear cotton-lined gloves when washing dishes or handling cleaning agents.",
      "Choose soft 100% breathable cotton clothing next to irritated skin.",
      "Identify personal dietary or environmental contact triggers systematically.",
    ],
    estimatedTimeline:
      "Itch intensity often settles in 3–5 weeks; barrier strengthening spans 3–6 months.",
    faqs: [
      {
        question: "How do I stop steroid creams safely?",
        answer:
          "We guide a calm, gradual taper paired with barrier moisturizers and internal remedies to minimize steroid withdrawal.",
      },
      {
        question: "Is it safe for infants with cheek flares?",
        answer:
          "Yes. Gentle water-diluted drops are widely used for pediatric sensitive skin.",
      },
      {
        question: "When does skin need urgent medical review?",
        answer:
          "Honey-colored oozing crusts, spreading warmth, or fever indicate bacterial superinfection requiring prompt medical care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
  },
  {
    slug: "dandruff",
    name: "Dandruff & Seborrheic Scalp",
    letter: "D",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Root-cause scalp care balancing flaky seborrhea, scalp itching, and associated hair shedding without harsh tar shampoos.",
    commonSymptoms: [
      "White dry flakes or yellowish greasy scales along scalp and hairline",
      "Scalp itching aggravated by sweat, winter dryness, or work stress",
      "Mild redness beside eyebrows, nasal creases, or behind ears",
      "Increased hair shedding during active scalp inflammation",
    ],
    homeopathicPerspective:
      "Constitutional remedies regulate altered sebum composition and scalp sensitivity internally, curbing chronic flaking without lifetime medicated steroid lotions.",
    integrativeSupportNote:
      "Pairs cleanly with mild pH-balanced cleansers. Thick silvery plaques extending onto neck/elbows are screened for scalp psoriasis.",
    lifestyleAndNutrition: [
      "Wash scalp regularly with lukewarm water and a gentle non-irritating cleanser.",
      "Avoid leaving heavy oils overnight on greasy seborrheic flakes.",
      "Sanitize combs weekly and avoid sharing towels or caps.",
      "Balance refined sugar intake and manage high-stress periods proactively.",
    ],
    estimatedTimeline:
      "Itch and visible flaking often ease in 3–6 weeks; sustained scalp balance in 2–4 months.",
    faqs: [
      {
        question: "Should I oil my scalp if I have greasy dandruff?",
        answer:
          "Heavy oil can feed Malassezia yeast in greasy seborrhea; prefer gentle regular cleansing unless advised otherwise.",
      },
      {
        question: "Does dandruff cause permanent baldness?",
        answer:
          "No—calming scalp inflammation and scratching typically restores normal shedding cycles.",
      },
      {
        question: "Why does winter worsen flaking?",
        answer:
          "Cold dry air and hot showers disrupt the scalp barrier, which constitutional dosing stabilizes.",
      },
    ],
    imageUrl: MEDIA_ASSETS.hairTrichology.src,
    imageAlt: MEDIA_ASSETS.hairTrichology.alt,
    testimonialCategory: "Hair Fall",
  },
  {
    slug: "depression-emotional-fatigue",
    name: "Depression & Emotional Fatigue",
    letter: "D",
    pillar: "Chronic Care",
    careType: "Integrative Supportive Care",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Empathetic, individualized constitutional care supporting emotional vitality, grief recovery, and mental fatigue alongside psychotherapy and psychiatric care.",
    commonSymptoms: [
      "Persistent emotional heaviness, low motivation, and unrefreshing sleep",
      "Mental exhaustion, tearfulness, or withdrawal following prolonged burnout or grief",
      "Loss of appetite or comfort-eating swings paired with sluggish energy",
      "Sensitivity to noise, social overwhelm, and afternoon brain fog",
    ],
    homeopathicPerspective:
      "Classical homeopathy places extraordinary weight on emotional etiology—grief, prolonged caregiving exhaustion, hormonal transitions, or seasonal gloom—matching remedies to the exact character of fatigue and emotional reserve without numbing personality.",
    integrativeSupportNote:
      "STRICT CLINICAL SAFETY: Moderate-to-severe depression, bipolar patterns, or any thoughts of self-harm require immediate psychiatric evaluation and crisis support. Homeopathy serves strictly as non-chemical supportive care alongside counseling and physician-guided therapy—never stop prescribed antidepressants abruptly.",
    lifestyleAndNutrition: [
      "Screen thyroid (TSH), vitamin D, vitamin B12, and ferritin levels to rule out biological fatigue.",
      "Anchor morning outdoor light exposure and brief daily walks even on low-energy days.",
      "Maintain warm supportive social connection and regular psychotherapy sessions.",
      "Prioritize omega-3 fatty acids, complex grains, and steady meal timing.",
    ],
    estimatedTimeline:
      "Emotional steadiness and sleep vitality are reviewed gently every 3–4 weeks alongside therapy milestones.",
    faqs: [
      {
        question: "Can homeopathy replace antidepressants or therapy?",
        answer:
          "No. Clinical depression requires coordinated mental-health care; homeopathy acts solely as gentle supportive care alongside your psychiatrist and therapist.",
      },
      {
        question: "Are remedies non-addictive?",
        answer:
          "Yes, regulated constitutional dilutions cause zero dependency or withdrawal symptoms.",
      },
      {
        question: "How long are emotional-support intake consultations?",
        answer:
          "Initial consultations last 45–60 minutes in complete confidentiality.",
      },
    ],
    imageUrl: MEDIA_ASSETS.herbalRestTea.src,
    imageAlt: MEDIA_ASSETS.herbalRestTea.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // E
  // =========================================================================
  {
    slug: "eczema",
    name: "Eczema (Atopic & Chronic)",
    letter: "E",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Gentle internal healing for recurring dry, cracked, weeping, or lichenified atopic eczema across childhood and adult skin.",
    commonSymptoms: [
      "Intensely itchy skin folds (inner elbows, behind knees, wrists, or ankles)",
      "Cycles of dry scaling, tiny weeping blisters, and crusted flares",
      "Sleep disruption from evening scratching",
      "Personal or family history of allergic rhinitis or asthma",
    ],
    homeopathicPerspective:
      "Recognizes the atopic triad—eczema, rhinitis, and asthma—as sharing a unified constitutional root, calming immune hyper-reactivity internally without pushing inflammation inward.",
    integrativeSupportNote:
      "Coordinates seamlessly with gentle ceramide emollients and gradual weaning from long-term topical steroid dependency.",
    lifestyleAndNutrition: [
      "Apply plain fragrance-free barrier ointment within 3 minutes after lukewarm showers.",
      "Keep fingernails smoothly trimmed to minimize nocturnal skin trauma.",
      "Avoid wool fabrics, scented laundry softeners, and hot baths.",
      "Log food or seasonal triggers consistently across follow-up visits.",
    ],
    estimatedTimeline:
      "Itch intensity often softens in 4–6 weeks; durable barrier remission over 4–9 months.",
    faqs: [
      {
        question: "Why does eczema rebound after steroid ointments?",
        answer:
          "Topical steroids mute surface inflammation temporarily without fixing internal immune sensitivity.",
      },
      {
        question: "Are oral drops safe for babies?",
        answer:
          "Yes. Mild water-diluted drops are widely used in gentle pediatric dermatology.",
      },
      {
        question: "How are skin flares tracked on video consultations?",
        answer:
          "High-resolution photos uploaded before live video visits let Dr. Sharma assess lesion healing accurately.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
    featured: true,
  },
  {
    slug: "endometriosis-support",
    name: "Endometriosis Support",
    letter: "E",
    pillar: "Women & Child",
    careType: "Integrative Supportive Care",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Compassionate constitutional symptom support for cyclic pelvic pain, heavy menstrual flow, and inflammatory fatigue alongside gynecological monitoring.",
    commonSymptoms: [
      "Severe pelvic cramping beginning prior to flow and persisting days 1–3",
      "Painful bowel movements or urinary discomfort during menses",
      "Heavy menstrual bleeding, clotting, and pelvic bloating",
      "Chronic cyclic fatigue and lower-back aching",
    ],
    homeopathicPerspective:
      "Addresses pain sensitivity, pelvic congestion, clotting tendencies, and emotional strain without synthetic progestin mood side effects.",
    integrativeSupportNote:
      "Co-managed with gynecological ultrasound monitoring. Large cysts, bowel symptoms, or surgical indications always remain under specialist gynecological care.",
    lifestyleAndNutrition: [
      "Follow an anti-inflammatory whole-food diet rich in leafy greens, berries, and omega-3s.",
      "Use warm lower-abdominal compresses during acute cramping.",
      "Limit ultra-processed foods, alcohol, and excess caffeine in the luteal phase.",
      "Track cycle pain intensity monthly alongside iron and vitamin D checks.",
    ],
    estimatedTimeline:
      "Pain relief often develops across 2–4 cycles; deeper constitutional balance over 6–12 months.",
    faqs: [
      {
        question: "Can homeopathy replace surgery for large endometriomas?",
        answer:
          "No. Large cysts or urgent gynecological findings require specialist surgical care; homeopathy provides supportive symptom relief.",
      },
      {
        question: "Can it lower monthly painkiller dependence?",
        answer:
          "Many patients experience shorter, calmer pain days across sequential cycles.",
      },
      {
        question: "Can I take iron or thyroid medicines alongside?",
        answer:
          "Yes, nutritional supplements and endocrine medications continue seamlessly.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "epilepsy-neurological-support",
    name: "Epilepsy & Neurological Supportive Care",
    letter: "E",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Safe integrative constitutional care supporting trigger stability, sleep quality, and post-ictal fatigue strictly alongside prescribed neurology anti-epileptic regimens.",
    commonSymptoms: [
      "Stress, sleep deprivation, or sensory fatigue acting as neurological flare triggers",
      "Post-seizure exhaustion, muscular soreness, or cognitive sluggishness",
      "Medication-related irritability, tension headaches, or daytime weariness",
      "Need for strict circadian sleep stability and calm autonomic balance",
    ],
    homeopathicPerspective:
      "Homeokriti supports neurological patients constitutionally by stabilizing sleep architecture, stress-trigger resilience, digestive regularity, and emotional fatigue without CNS-stimulant herbs or convulsion-threshold lowering substances.",
    integrativeSupportNote:
      "CRITICAL NEUROLOGY SAFEGUARD: NEVER stop, skip, or alter prescribed anti-epileptic drugs (AEDs) without direct neurologist supervision. Homeopathy acts exclusively as a non-interfering supportive adjunct alongside continuous neurology care.",
    lifestyleAndNutrition: [
      "Maintain strict sleep-wake consistency every single day, including weekends.",
      "Never miss scheduled anti-epileptic doses and keep blood drug levels monitored as advised.",
      "Avoid alcohol, extreme flashing visual fatigue, and prolonged fasting.",
      "Keep a calm trigger log tracking sleep hours, febrile illness, and stress loads.",
    ],
    estimatedTimeline:
      "Sleep quality and fatigue resilience are monitored gently alongside regular neurologist reviews.",
    faqs: [
      {
        question: "Can homeopathy replace my seizure medication?",
        answer:
          "Never. Stopping anti-epileptic medications abruptly risks life-threatening status epilepticus. Homeopathy is strictly complementary support alongside neurologist care.",
      },
      {
        question: "Do ultra-diluted homeopathic globules interfere with AED blood levels?",
        answer:
          "No. Classical dilutions contain zero active enzyme-inducing botanicals and do not alter hepatic AED clearance.",
      },
      {
        question: "How does constitutional care help patients living with epilepsy?",
        answer:
          "Supporting deeper sleep, easing stress reactivity, and relieving post-ictal tiredness improves daily well-being.",
      },
    ],
    imageUrl: MEDIA_ASSETS.neuroMigraine.src,
    imageAlt: MEDIA_ASSETS.neuroMigraine.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "eye-strain-dry-eyes",
    name: "Eye Strain & Dry Eyes",
    letter: "E",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Gentle systemic support easing digital screen fatigue, gritty dry eyes, watering in wind, and accommodative brow headaches.",
    commonSymptoms: [
      "Gritty burning, redness, or sandy sensation after prolonged laptop/mobile work",
      "Blurring of vision late in the workday with dull brow or temple headaches",
      "Reflex watering outdoors in bright sunlight or air-conditioned drafts",
      "Tired heavy eyelids requiring frequent rubbing",
    ],
    homeopathicPerspective:
      "Oral remedies matched to accommodative ciliary strain, burning vs. watering modalities, and photophobia soothe ocular fatigue internally while preserving natural tear-film equilibrium.",
    integrativeSupportNote:
      "Complements preservative-free lubricating eye drops and updated eyeglass prescriptions. Sudden vision loss, flashes, floaters, or acute eye pain require urgent ophthalmology care.",
    lifestyleAndNutrition: [
      "Follow the 20-20-20 rule: every 20 minutes look 20 feet away for 20 seconds.",
      "Use preservative-free artificial tears during dry indoor AC workdays.",
      "Position screens slightly below eye level so eyelids cover more cornea and blink consciously.",
      "Include lutein-rich leafy greens, vitamin A carrots, and omega-3 flax/walnuts.",
    ],
    estimatedTimeline:
      "Eyestrain headaches often ease in 2–4 weeks; tear-film comfort stabilizes over 6–10 weeks.",
    faqs: [
      {
        question: "Do I put homeopathic drops directly into my eyes?",
        answer:
          "No—homeokriti prescribes oral globules or oral dilutions; never instill unapproved drops into the eye without ophthalmology clearance.",
      },
      {
        question: "Can it help alongside prescription glasses?",
        answer:
          "Yes, pairing updated corrective lenses with oral strain remedies gives optimal screen comfort.",
      },
      {
        question: "Does hydration affect dry eyes?",
        answer:
          "Yes, systemic hydration and omega-3 fatty acids strongly support tear-film lipid balance.",
      },
    ],
    imageUrl: MEDIA_ASSETS.telehealthCare.src,
    imageAlt: MEDIA_ASSETS.telehealthCare.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // F
  // =========================================================================
  {
    slug: "fatty-liver-care",
    name: "Fatty Liver & Hepatic Support",
    letter: "F",
    pillar: "Critical & Supportive Care",
    careType: "Metabolic & Performance Program",
    category: "Digestive & Metabolic",
    shortSummary:
      "Metabolic constitutional support complementing nutrition and exercise to ease hepatic sluggishness, right-upper fullness, and elevated liver enzymes.",
    commonSymptoms: [
      "Right upper abdominal heaviness or dullness after rich meals",
      "Post-meal lethargy, belching, and abdominal bloating",
      "Elevated ALT/AST enzymes or ultrasound Grade I–II fatty infiltration",
      "Associated central weight gain or elevated triglycerides",
    ],
    homeopathicPerspective:
      "Supports liver-biliary metabolism by matching constitutional remedies to sluggish digestion, bitter taste, stool changes, and metabolic constitution.",
    integrativeSupportNote:
      "Works strictly alongside disciplined carbohydrate reduction, regular exercise, and hepatology lab tracking (ultrasound, LFT, lipid profile).",
    lifestyleAndNutrition: [
      "Eliminate fructose-sweetened sodas, packaged juices, and deep-fried foods.",
      "Aim for 150 minutes weekly of brisk walking plus resistance exercise to reduce liver fat.",
      "Emphasize high-fiber greens, pulses, and zero alcohol intake.",
      "Monitor liver enzymes and HbA1c every 3–6 months with your physician.",
    ],
    estimatedTimeline:
      "Digestive lightness in 3–6 weeks; repeat ultrasound and LFT review at 4–6 months.",
    faqs: [
      {
        question: "Can regulated homeopathic remedies harm the liver?",
        answer:
          "Qualified potentized remedies are ultra-diluted, gentle, and monitored responsibly alongside LFT panels.",
      },
      {
        question: "Is Grade I or II fatty liver reversible?",
        answer:
          "Early metabolic fatty liver responds favorably to consistent weight optimization, nutrition, and clinical care.",
      },
      {
        question: "Which reports should I share?",
        answer:
          "Bring recent abdominal ultrasound, LFTs, lipid profile, and fasting glucose/HbA1c.",
      },
    ],
    imageUrl: MEDIA_ASSETS.kidneyLiver.src,
    imageAlt: MEDIA_ASSETS.kidneyLiver.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "uterine-fibroids",
    name: "Fibroids (Uterine) Supportive Care",
    letter: "F",
    pillar: "Women & Child",
    careType: "Integrative Supportive Care",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Constitutional women's health support easing heavy menstrual bleeding, pelvic pressure, and clot cramping in small-to-moderate fibroids under ultrasound monitoring.",
    commonSymptoms: [
      "Prolonged or heavy menstrual bleeding with dark clots leading to low hemoglobin",
      "Lower pelvic heaviness, backache, or frequent daytime urination from pressure",
      "Mid-cycle pelvic fullness or painful menstrual cramps",
      "Fatigue and breathlessness secondary to menstrual iron loss",
    ],
    homeopathicPerspective:
      "Classical homeopathy evaluates bleeding character, clot rhythm, thermal tendencies, and pelvic congestion to support gentler flow and uterine vascular tone in small, uncomplicated fibroids.",
    integrativeSupportNote:
      "Always paired with periodic pelvic ultrasound and gynecological supervision. Very large fibroids, acute flooding anemia, or urinary/bowel compression require surgical gynecology intervention.",
    lifestyleAndNutrition: [
      "Monitor hemoglobin and serum ferritin actively; replenish iron when deficient.",
      "Favor cruciferous vegetables, high-fiber whole grains, and flaxseeds supporting estrogen metabolism.",
      "Maintain healthy vitamin D levels and limit ultra-processed meats and alcohol.",
      "Track pad counts and cycle duration accurately for follow-up evaluation.",
    ],
    estimatedTimeline:
      "Cycle flow moderation across 2–4 months; serial ultrasound review every 6 months.",
    faqs: [
      {
        question: "Can every fibroid be treated without surgery?",
        answer:
          "No—small symptomatic fibroids often respond favorably, while very large, rapidly growing, or severely hemorrhagic fibroids need gynecological surgical review.",
      },
      {
        question: "Can I take iron supplements simultaneously?",
        answer:
          "Yes, correcting anemia alongside constitutional flow regulation is essential.",
      },
      {
        question: "What bleeding signs need urgent care?",
        answer:
          "Soaking through a pad hourly, dizziness, or severe sudden pelvic pain requires emergency medical care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "fissure",
    name: "Fissure & Fistula Support",
    letter: "F",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Digestive & Metabolic",
    shortSummary:
      "Gentle non-surgical mucosal healing support easing post-stool burning pain, relaxing sphincter spasm, and addressing chronic stool dryness.",
    commonSymptoms: [
      "Sharp tearing or glass-cutting pain during and after bowel movements",
      "Bright red blood streaks on tissue or stool surface",
      "Sphincter tightening causing fear-driven stool postponement",
      "Chronic moisture or recurring tenderness in persistent anorectal tracts",
    ],
    homeopathicPerspective:
      "Selects remedies targeting both sharp cutting/burning post-stool pain and underlying colonic dryness so early fissures heal gently while chronic tracts receive targeted supportive care.",
    integrativeSupportNote:
      "Early fissures often heal well conservatively; complex fistulas, acute abscesses, fever, or heavy bleeding require prompt proctological surgical evaluation.",
    lifestyleAndNutrition: [
      "Take a warm 10–15 minute sitz bath twice daily, especially after passing stool.",
      "Maintain soft stools via steady hydration, soaked psyllium/flax, and cooked fiber.",
      "Never strain or linger sitting on the toilet for prolonged reading.",
      "Limit fiery chilies, fried foods, and dehydrating excess caffeine.",
    ],
    estimatedTimeline:
      "Burning pain often subsides in 1–3 weeks; tissue healing and habit stabilization across 6–12 weeks.",
    faqs: [
      {
        question: "Can acute fissures heal without surgery?",
        answer:
          "Yes—uncomplicated acute and early chronic fissures commonly heal when spasm and stool hardness are resolved together.",
      },
      {
        question: "Can complex fistulas always avoid surgery?",
        answer:
          "Deep branching fistulas or acute abscesses often require surgical drainage or specialized proctology; homeopathy supports discomfort and recurrence care.",
      },
      {
        question: "Why must fiber be paired with plenty of water?",
        answer:
          "Dry bulk fiber without adequate hydration can harden stools further.",
      },
    ],
    imageUrl: MEDIA_ASSETS.digestiveGut.src,
    imageAlt: MEDIA_ASSETS.digestiveGut.alt,
    testimonialCategory: "Allergies",
  },
];
