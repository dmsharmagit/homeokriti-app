/**
 * Homeokriti Clinical Catalog — Letters N through Z (29 Conditions)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { DiseaseCondition } from "@/data/diseaseTypes";
import { MEDIA_ASSETS } from "@/data/mediaAssets";

export const CONDITIONS_N_TO_Z: readonly DiseaseCondition[] = [
  // =========================================================================
  // N
  // =========================================================================
  {
    slug: "nasal-polyps",
    name: "Nasal Polyps",
    letter: "N",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Respiratory & ENT",
    shortSummary:
      "Constitutional ENT care aimed at reducing allergic mucosal swelling, restoring nasal airflow, and preventing post-surgical polyp regrowth.",
    commonSymptoms: [
      "Chronic persistent nasal blockage forcing daytime mouth breathing",
      "Reduced or absent sense of smell (anosmia) and dull nasal speech",
      "Post-nasal mucus drip and facial sinus heaviness",
      "History of polyp recurrence after prior polypectomy surgery",
    ],
    homeopathicPerspective:
      "Views nasal polyps as a sycotic mucosal overgrowth driven by chronic allergic inflammation; constitutional prescribing shrinks mucosal congestion gently and lowers post-ENT recurrence.",
    integrativeSupportNote:
      "Pairs cleanly with saline nasal rinses and ENT nasal endoscopy reviews. Large grade-4 completely obstructing polyps or visual changes require specialist ENT surgical coordination.",
    lifestyleAndNutrition: [
      "Use sterile isotonic saline nasal irrigation daily to clear allergens and secretions.",
      "Avoid aspirin/NSAID triggers if aspirin-exacerbated respiratory disease (AERD) exists.",
      "Keep bedroom air dust-free and manage indoor humidity carefully.",
      "Address co-existing allergic rhinitis and bronchial sensitivity proactively.",
    ],
    estimatedTimeline:
      "Airflow and smell often begin improving in 6–10 weeks; sustained polyp control spans 4–8 months.",
    faqs: [
      {
        question: "Can homeopathy prevent nasal polyps from returning after surgery?",
        answer:
          "Yes—correcting underlying allergic inflammation after ENT surgery is one of the strongest benefits of constitutional care.",
      },
      {
        question: "Do all large polyps shrink without surgery?",
        answer:
          "Early-to-moderate polyps respond best; complete grade-4 bony-obstructing polyps may still benefit from ENT debulking followed by homeopathic maintenance.",
      },
      {
        question: "Are nasal steroid drops immediately stopped?",
        answer:
          "No—taper prescribed ENT sprays only gradually as objective airflow returns.",
      },
    ],
    imageUrl: MEDIA_ASSETS.respiratoryAllergy.src,
    imageAlt: MEDIA_ASSETS.respiratoryAllergy.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "diabetic-neuropathy-support",
    name: "Neuropathy & Diabetic Nerve Support",
    letter: "N",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Supportive nerve-soothing constitutional care easing burning soles, pins-and-needles tingling, and nocturnal numbness alongside glycemic and B12 management.",
    commonSymptoms: [
      "Burning heat, tingling, or stocking-glove numbness across toes and soles",
      "Nighttime electric-needle foot pains aggravated under warm blankets",
      "Loss of fine vibratory sensation on feet requiring careful footwear care",
      "Associated longstanding diabetes, vitamin B12 deficiency, or chemotherapy strain",
    ],
    homeopathicPerspective:
      "Addresses peripheral neuralgic burning, shooting pains, and numbness sensitivity gently—supporting nerve comfort alongside metabolic glycemic control without heavy daytime sedation.",
    integrativeSupportNote:
      "MANDATORY FOOT & GLYCEMIC SAFETY: Tight HbA1c control, serum vitamin B12 replenishment, and daily foot inspection for painless blisters/ulcers are essential alongside any neurologist-prescribed nerve therapy.",
    lifestyleAndNutrition: [
      "Inspect soles and toes daily with a mirror for hidden cuts, redness, or blisters; wear seamless cushioned shoes.",
      "Verify serum vitamin B12 (especially on long-term metformin) and HbA1c quarterly.",
      "Avoid walking barefoot outdoors or placing feet near hot heaters when sensation is muted.",
      "Gentle lukewarm foot soaks and moderate flat walking aid distal microcirculation.",
    ],
    estimatedTimeline:
      "Nocturnal burning discomfort often eases within 4–8 weeks; nerve stability monitored across 3–6+ months.",
    faqs: [
      {
        question: "Can homeopathy heal nerve pain without fixing blood sugar?",
        answer:
          "No—optimizing blood glucose and vitamin B12 is indispensable to stop ongoing nerve damage while homeopathy eases sensory discomfort.",
      },
      {
        question: "Is it safe alongside pregabalin, gabapentin, or duloxetine?",
        answer:
          "Yes, dilutions have zero pharmacological clash with neurology prescriptions.",
      },
      {
        question: "When should a diabetic foot sore see a doctor urgently?",
        answer:
          "Any open foot ulcer, spreading warmth, discoloration, or discharge requires urgent podiatric/vascular care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.diabetesKit.src,
    imageAlt: MEDIA_ASSETS.diabetesKit.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // O
  // =========================================================================
  {
    slug: "obesity-weight-loss-reset",
    name: "Obesity & Weight Loss Metabolic Reset",
    letter: "O",
    pillar: "Growth, Weight & Sports",
    careType: "Metabolic & Performance Program",
    category: "Growth, Weight & Athletes",
    shortSummary:
      "Sustainable, ephedra-free constitutional weight management addressing sluggish metabolism, thyroid/PCOD insulin resistance, water retention, and emotional cravings.",
    commonSymptoms: [
      "Stubborn central adipose gain despite modest calorie intake",
      "Afternoon fatigue, sweet/carb cravings, and bloating/water retention",
      "Associated hypothyroidism, PCOD, fatty liver, or borderline insulin resistance",
      "Joint knee aching making high-impact workouts painful initially",
    ],
    homeopathicPerspective:
      "Homeokriti NEVER sells dangerous laxative teas or thyroid-spiking fat burners. Constitutional remedies target underlying metabolic sluggishness, stress-cortisol eating, thyroid sluggishness, and fluid retention so sustainable nutrition and movement yield steady fat loss.",
    integrativeSupportNote:
      "Anchored in realistic calorie balance, high protein/fiber satiety, resistance exercise, and metabolic screening (TSH, fasting insulin, HbA1c, lipid profile).",
    lifestyleAndNutrition: [
      "Prioritize 1.0–1.2g/kg ideal-weight protein and high-volume fibrous vegetables at every meal.",
      "Aim for 8,000–10,000 daily steps plus 2–3 low-impact resistance sessions weekly.",
      "Eliminate liquid sugar calories (sodas, sweet teas, packaged juices) and late-night snacking.",
      "Protect 7–8 hours of sleep—sleep loss spikes ghrelin hunger hormones sharply.",
    ],
    estimatedTimeline:
      "Cravings, bloating, and energy lift within 3–5 weeks; healthy sustainable fat loss of 1.5–3 kg/month.",
    faqs: [
      {
        question: "Do your weight-loss remedies cause diarrhea or heart palpitations?",
        answer:
          "Never. Homeokriti uses zero stimulant ephedra, laxatives, or unvetted thyroid extracts.",
      },
      {
        question: "Can homeopathy help PCOD or hypothyroid weight stagnation?",
        answer:
          "Yes—addressing endocrine insulin and thyroid sluggishness together unlocks sustainable progress.",
      },
      {
        question: "Will I lose weight without any dietary or movement habits?",
        answer:
          "No honest program claims effortless weight loss without nutrition and movement; remedies remove metabolic and craving roadblocks so lifestyle works smoothly.",
      },
    ],
    imageUrl: MEDIA_ASSETS.weightManagement.src,
    imageAlt: MEDIA_ASSETS.weightManagement.alt,
    testimonialCategory: "PCOD & Hormonal",
    featured: true,
  },
  {
    slug: "osteoporosis-bone-density",
    name: "Osteoporosis & Bone Density",
    letter: "O",
    pillar: "Women & Child",
    careType: "Integrative Supportive Care",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Supportive bone-mineral assimilation and musculoskeletal comfort complementing DEXA monitoring, calcium/vitamin D, and fall-prevention strength training.",
    commonSymptoms: [
      "Low bone mineral density (osteopenia or osteoporosis) on DEXA scans",
      "Dull mid-back or rib-cage aching, subtle posture stoop, or fatigue",
      "Post-menopausal estrogen decline or long-term steroid bone thinning",
      "Heightened caution against slips and fragility fractures",
    ],
    homeopathicPerspective:
      "Classical homeopathic tissue salts and constitutional remedies support cellular calcium-phosphate assimilation and relieve paraspinal muscular fatigue around fragile bone.",
    integrativeSupportNote:
      "CO-MANAGED BONE CARE: Severe osteoporosis (T-score <= -2.5) or prior fragility fractures requires endocrinology/orthopedic guidance on medical bone-protective therapies alongside calcium, vitamin D3, and fall-proofing.",
    lifestyleAndNutrition: [
      "Maintain optimal vitamin D3 (40–60 ng/mL), bioavailable dietary calcium, vitamin K2, and adequate protein.",
      "Perform physiotherapist-approved resistance and balance training 3 times weekly.",
      "Eliminate smoking, limit alcohol/excess sodas, and fall-proof home rugs and lighting.",
      "Repeat DEXA bone scans every 1–2 years as directed by your specialist.",
    ],
    estimatedTimeline:
      "Back fatigue eases within 4–8 weeks; bone density trends tracked across 12–24 month DEXA cycles.",
    faqs: [
      {
        question: "Can homeopathy replace prescription osteoporosis medications in severe fragility?",
        answer:
          "High fracture-risk osteoporosis requires specialist bone pharmacology; homeopathy supports mineral assimilation, posture comfort, and recovery alongside medical care.",
      },
      {
        question: "Is walking enough to build bone density?",
        answer:
          "Combining brisk walking with safe resistance training stimulates bone osteoblasts far better than walking alone.",
      },
      {
        question: "Does calcium intake alone prevent bone loss?",
        answer:
          "Calcium needs vitamin D3, protein, and mechanical loading to deposit effectively into bone matrix.",
      },
    ],
    imageUrl: MEDIA_ASSETS.cleanNutrition.src,
    imageAlt: MEDIA_ASSETS.cleanNutrition.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "osteoarthritis",
    name: "Osteoarthritis & Degenerative Joint Care",
    letter: "O",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Gentle mobility-preserving constitutional care easing joint stiffness, crepitus discomfort, and weather flares without long-term gastric strain.",
    commonSymptoms: [
      "Joint pain during weight-bearing activity relieved partly by rest",
      "Brief morning stiffness and crepitus in hips, hands, or spine",
      "Bony joint enlargement at finger joints (Heberden's nodes)",
      "Aching aggravated by cold damp shifts",
    ],
    homeopathicPerspective:
      "Targets periarticular inflammation, synovial stiffness, and tendon strain gently so seniors remain active with lower reliance on daily NSAID tablets.",
    integrativeSupportNote:
      "Complements physical therapy and weight offloading. End-stage severe deformity is evaluated transparently alongside orthopedic consultation.",
    lifestyleAndNutrition: [
      "Strengthen surrounding stabilizer muscles via low-impact aquatic or resistance exercises.",
      "Protect joints with cushioned supportive shoes and steady gentle pacing.",
      "Verify vitamin D3 and adequate protein intake for muscle resilience.",
      "Use warm morning compresses prior to daily mobility routines.",
    ],
    estimatedTimeline:
      "Joint comfort often eases within 4–8 weeks; steady mobility across 4–9 months.",
    faqs: [
      {
        question: "Is this safe for elderly patients with diabetes or BP?",
        answer:
          "Yes—ultra-diluted remedies do not elevate blood pressure or irritate kidneys.",
      },
      {
        question: "Should I completely stop walking?",
        answer:
          "No—gentle regular movement keeps synovial fluid nourishing cartilage.",
      },
      {
        question: "Do remedies interact with glucosamine or collagen?",
        answer:
          "No, nutritional joint supplements pair cleanly alongside homeopathy.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // P
  // =========================================================================
  {
    slug: "pcod-pcos",
    name: "PCOD / PCOS & Hormonal Balance",
    letter: "P",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Natural constitutional HPO-axis regulation restoring regular menstrual cycles, calming hormonal acne/hirsutism, and supporting metabolic weight balance without birth-control pill dependency.",
    commonSymptoms: [
      "Delayed, irregular, or absent menstrual periods lasting 40–90+ days",
      "Cystic jawline acne, unwanted facial hair growth, or crown hair thinning",
      "Weight gain around the abdomen and sugar-craving fatigue",
      "Multiple small ovarian follicles on pelvic ultrasound",
    ],
    homeopathicPerspective:
      "Hormonal birth-control pills induce an artificial withdrawal bleed without restoring natural ovulation. Classical homeopathy evaluates cycle rhythm, insulin sensitivity, thyroid cues, and stress cortisol to re-establish endogenous ovulation.",
    integrativeSupportNote:
      "Pairs ideally with strength training, low-glycemic protein-rich meals, and periodic pelvic ultrasound + hormone/insulin lab tracking.",
    lifestyleAndNutrition: [
      "Strength-train 3 days weekly and walk 15 minutes post-meals to improve insulin sensitivity.",
      "Pair complex carbs with fiber and protein (no bare sugary snacks on an empty stomach).",
      "Prioritize sleep before 11:00 PM to normalize LH/FSH and cortisol signaling.",
      "Manage chronic stress and screen thyroid/prolactin levels concurrently.",
    ],
    estimatedTimeline:
      "Cycle predictability and mood balance emerge in 2–4 months; full ovulatory rhythm across 6–9 months.",
    faqs: [
      {
        question: "How is homeopathy different from birth-control pills for PCOD?",
        answer:
          "Oral contraceptives suppress ovarian signaling to create an artificial bleed; constitutional remedies stimulate your own natural ovulatory cycle.",
      },
      {
        question: "Does it help PCOS weight and acne simultaneously?",
        answer:
          "Yes—correcting internal endocrine and insulin responsiveness addresses skin, cycle, and metabolic symptoms together.",
      },
      {
        question: "Which reports help during the first visit?",
        answer:
          "Pelvic ultrasound, TSH, fasting insulin/glucose, prolactin, and LH/FSH (if done) are helpful.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
    featured: true,
  },
  {
    slug: "psoriasis",
    name: "Psoriasis",
    letter: "P",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Long-term steroid-free immune modulation calming silvery-scaled plaques, scalp flaking, and itching while preventing steroidal rebound.",
    commonSymptoms: [
      "Well-demarcated raised red plaques with silvery-white scales on elbows, knees, or back",
      "Persistent flaky scalp lesions extending past the hairline",
      "Nail pitting, ridges, or stiffness in small finger/toe joints",
      "Aggressive rebound flaring after stopping potent steroid creams",
    ],
    homeopathicPerspective:
      "Addresses psoriasis constitutionally as an immune-keratinocyte cycling acceleration triggered by stress, streptococcal infections, or weather dryness—calming T-cell reactivity gently from within.",
    integrativeSupportNote:
      "Never stop long-used systemic biologics or methotrexate abruptly; coordinate gradual topical steroid tapers with generous emollient care.",
    lifestyleAndNutrition: [
      "Moisturize plaques generously with plain ceramide or coconut-oil emollients after brief lukewarm baths.",
      "Get gentle morning sunlight (10–15 minutes) without burning.",
      "Avoid alcohol, tobacco, skin trauma/scratching (Koebner effect), and high-stress burnout.",
      "Adopt an anti-inflammatory whole-food diet rich in omega-3s and colorful greens.",
    ],
    estimatedTimeline:
      "Scaling and itching calm in 4–8 weeks; sustained plaque clearing across 4–9+ months.",
    faqs: [
      {
        question: "Why does psoriasis worsen after stopping steroid ointments?",
        answer:
          "Steroids suppress surface turnover temporarily, causing aggressive rebound plaques upon abrupt withdrawal.",
      },
      {
        question: "Can scalp and nail psoriasis improve?",
        answer:
          "Yes—internal constitutional therapy reaches scalp follicles and nail matrices concurrently.",
      },
      {
        question: "What if joints ache alongside psoriasis?",
        answer:
          "Joint swelling or morning stiffness is screened carefully for psoriatic arthritis co-management.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
    featured: true,
  },
  {
    slug: "piles",
    name: "Piles (Hemorrhoids)",
    letter: "P",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Digestive & Metabolic",
    shortSummary:
      "Gentle non-surgical care soothing bleeding, prolapsed or aching hemorrhoids while restoring effortless bowel motility.",
    commonSymptoms: [
      "Painless bright red bleeding streaks during or right after stool",
      "Swollen sensitive anal cushions protruding during straining",
      "Dull heaviness, itching, or throbbing discomfort after prolonged sitting",
      "History of chronic constipation or pregnancy pelvic congestion",
    ],
    homeopathicPerspective:
      "Combines venous-plexus remedies targeting portal engorgement and bleeding with constitutional digestive regulation to stop straining triggers permanently.",
    integrativeSupportNote:
      "Grade I–III piles respond favorably without surgery; Grade IV irreducible strangulated thrombosis or severe anemia requires prompt surgical proctology care.",
    lifestyleAndNutrition: [
      "Adopt a gentle warm 10-minute sitz bath after stools to soothe swollen cushions.",
      "Never strain or linger on the toilet; keep stools soft with water and soluble fiber.",
      "Break prolonged desk sitting hourly with brief upright walks.",
      "Avoid fiery chilies, heavy alcohol, and chronic straining.",
    ],
    estimatedTimeline:
      "Bleeding and soreness often calm in 2–4 weeks; venous tone stability over 2–4 months.",
    faqs: [
      {
        question: "Can Grade 1 and Grade 2 piles avoid surgery?",
        answer:
          "Yes—most early-to-moderate internal piles settle very comfortably when portal congestion and constipation are resolved.",
      },
      {
        question: "Should persistent rectal bleeding always be checked?",
        answer:
          "Yes, especially above age 45 or with weight loss, to rule out other GI causes.",
      },
      {
        question: "Is it safe during post-pregnancy breastfeeding?",
        answer:
          "Yes—ultra-diluted remedies are gentle and non-sedating.",
      },
    ],
    imageUrl: MEDIA_ASSETS.digestiveGut.src,
    imageAlt: MEDIA_ASSETS.digestiveGut.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "post-viral-long-covid-fatigue",
    name: "Post-Viral & Long-COVID Fatigue",
    letter: "P",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Restorative constitutional care helping rebuild post-viral mitochondrial stamina, clear brain fog, ease autonomic palpitations, and soothe lingering respiratory fatigue.",
    commonSymptoms: [
      "Crushing post-exertional fatigue weeks or months after COVID-19, dengue, or viral fever",
      "Mental brain fog, word-finding difficulty, and orthostatic dizziness/tachycardia",
      "Lingering dry cough, breathlessness on stairs, or altered smell/taste",
      "Unrefreshing sleep and heightened stress-crash sensitivity",
    ],
    homeopathicPerspective:
      "Classical homeopathy has deep clinical experience addressing 'never well since' post-viral states—matching remedies to profound exhaustion, orthostatic weakness, dry cough, and cognitive fog to restore cellular vitality gently.",
    integrativeSupportNote:
      "Always paired with baseline post-viral medical workups (CBC, ferritin, thyroid, D-dimer/cardiac/pulmonary clearance if chest pain or shortness of breath occurs) and gradual energy-envelope pacing.",
    lifestyleAndNutrition: [
      "Practice strict 'pacing'—stop activity before triggering post-exertional symptom crashes.",
      "Maintain steady electrolyte hydration and gentle nutrient-dense anti-inflammatory meals.",
      "Screen ferritin, vitamin D, B12, and thyroid status to fix hidden post-viral depletions.",
      "Prioritize restorative rest and breathwork before gradually reintroducing light exercise.",
    ],
    estimatedTimeline:
      "Energy baseline and sleep quality often lift within 3–6 weeks; full stamina recovery over 2–5 months.",
    faqs: [
      {
        question: "Should I push through Long-COVID fatigue with intense workouts?",
        answer:
          "No—pushing into intense cardio during post-exertional malaise often triggers crashes; paced gentle progression works best.",
      },
      {
        question: "Can lingering smell loss improve?",
        answer:
          "Smell training paired with constitutional post-viral remedies frequently supports gradual olfactory recovery.",
      },
      {
        question: "When should chest symptoms see a cardiologist?",
        answer:
          "Resting chest pain, fainting, or sudden drop in oxygen saturation demands immediate hospital assessment.",
      },
    ],
    imageUrl: MEDIA_ASSETS.telehealthCare.src,
    imageAlt: MEDIA_ASSETS.telehealthCare.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // Q
  // =========================================================================
  {
    slug: "quinsy-recurrent-tonsillitis",
    name: "Quinsy & Recurrent Throat Infections",
    letter: "Q",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Respiratory & ENT",
    shortSummary:
      "Constitutional throat immunity care reducing frequency of recurring sore throats and tonsillar flares during cold seasons.",
    commonSymptoms: [
      "Repeated painful throat flares triggered by cold drinks or weather shifts",
      "Enlarged congested tonsillar tissue with swallowing tenderness",
      "Swollen tender neck lymph nodes and muffled voice during episodes",
      "Frequent school or work absences from acute pharyngitis",
    ],
    homeopathicPerspective:
      "Strengthens Waldeyer's lymphatic ring immunity during symptom-free intervals so harmless exposure stops escalating into severe throat suppuration.",
    integrativeSupportNote:
      "CRITICAL ENT EMERGENCY RULE: Acute peritonsillar abscess (Quinsy) causing severe one-sided trismus (inability to open mouth), hot-potato voice, drooling, or high fever requires IMMEDIATE emergency hospital drainage and IV antibiotics. Homeopathy supports long-term recurrence prevention once acute infection clears.",
    lifestyleAndNutrition: [
      "Gargle with warm saline water daily at the first tickle of throat dryness.",
      "Avoid ice-cold drinks during seasonal changes and maintain indoor humidity.",
      "Maintain thorough oral hygiene and replace toothbrushes after throat infections.",
      "Support immunity with warm vitamin-C and zinc-rich whole foods.",
    ],
    estimatedTimeline:
      "Episode frequency and severity decline across 3–6 months of constitutional care.",
    faqs: [
      {
        question: "Can homeopathy treat an active pus-filled peritonsillar abscess alone?",
        answer:
          "Never—active quinsy abscess is an urgent ENT condition needing drainage and antibiotics; homeopathy prevents future recurrence afterward.",
      },
      {
        question: "Is it safe for children with recurrent sore throats?",
        answer:
          "Yes, gentle globules support pediatric throat immunity without repeated antibiotic strain.",
      },
      {
        question: "Can throat surgery be avoided in recurrent tonsillitis?",
        answer:
          "Many patients with frequent non-obstructive tonsillitis reduce episodes markedly enough to avoid surgery, guided honestly with ENT checks.",
      },
    ],
    imageUrl: MEDIA_ASSETS.respiratoryAllergy.src,
    imageAlt: MEDIA_ASSETS.respiratoryAllergy.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // R
  // =========================================================================
  {
    slug: "rheumatoid-arthritis",
    name: "Rheumatoid Arthritis",
    letter: "R",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Integrative constitutional immunomodulation easing symmetrical small-joint morning stiffness, swelling, and fatigue safely alongside rheumatology DMARD protocols.",
    commonSymptoms: [
      "Symmetrical aching and puffiness across knuckles, wrists, or toes",
      "Morning stiffness exceeding 45–60 minutes after waking",
      "Low-grade autoimmune fatigue and elevated RF, anti-CCP, ESR, or CRP",
      "Weather-reactive joint flares despite baseline pain meds",
    ],
    homeopathicPerspective:
      "Evaluates immune triggers, thermal modalities, emotional stressors, and migratory joint flares constitutionally—calming inflammatory discomfort and morning stiffness.",
    integrativeSupportNote:
      "RHEUMATOLOGY CO-MANAGEMENT: Never discontinue prescribed DMARDs (methotrexate, hydroxychloroquine) or biologics abruptly, which risks irreversible joint erosion. Homeopathy works gently alongside specialist rheumatology care and lab tracking.",
    lifestyleAndNutrition: [
      "Follow an anti-inflammatory omega-3 rich Mediterranean/whole-food eating pattern.",
      "Practice gentle hand-squeeze and range-of-motion exercises in warm water.",
      "Track ESR, CRP, CBC, and liver/renal safety panels as scheduled by your rheumatologist.",
      "Protect sleep and pace daily wrist/finger load with ergonomic tools.",
    ],
    estimatedTimeline:
      "Morning stiffness and flare intensity often ease in 6–10 weeks; tracked across 6–12 month rheumatology follow-ups.",
    faqs: [
      {
        question: "Can homeopathy replace DMARDs in active erosive RA?",
        answer:
          "Disease-modifying rheumatology drugs prevent permanent joint deformity; homeopathy serves as supportive comfort and flare-reducing care alongside them.",
      },
      {
        question: "Does it interact with methotrexate or folic acid?",
        answer:
          "No—regulated dilutions have zero chemical interference with DMARD therapy.",
      },
      {
        question: "Why bring anti-CCP and ESR reports?",
        answer:
          "Objective markers allow us and your rheumatologist to measure inflammatory progress reliably.",
      },
    ],
    imageUrl: MEDIA_ASSETS.oncologyCompassion.src,
    imageAlt: MEDIA_ASSETS.oncologyCompassion.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "renal-urinary-wellness",
    name: "Renal & Urinary Wellness",
    letter: "R",
    pillar: "Chronic Care",
    careType: "Integrative Supportive Care",
    category: "Immunity, Pediatric & Urology",
    shortSummary:
      "Supportive constitutional urological care easing mild urinary irritation, frequency, and prostate-related bladder incomplete emptying alongside nephrology/urology monitoring.",
    commonSymptoms: [
      "Frequent daytime or nighttime urination (nocturia) disrupting rest",
      "Mild urinary burning, bladder urgency, or weak hesitant stream",
      "Mild early prostatic enlargement (BPH) urinary frequency without acute retention",
      "History of recurrent urinary irritation after dehydration",
    ],
    homeopathicPerspective:
      "Matches remedies precisely to urinary urgency, night-frequency rhythm, burning timing, and constitutional prostatic/bladder tone.",
    integrativeSupportNote:
      "Always paired with urinalysis, serum creatinine/eGFR, PSA (where age-appropriate), and kidney-bladder ultrasound. Sudden urinary retention, blood in urine, or flank pain with fever requires urgent urological care.",
    lifestyleAndNutrition: [
      "Stay steadily hydrated during daytime while tapering fluids 2 hours before sleep to ease nocturia.",
      "Limit evening caffeine, alcohol, and spicy bladder irritants.",
      "Practice complete relaxed voiding without rushing.",
      "Monitor serum creatinine, urine routine, and ultrasound as advised.",
    ],
    estimatedTimeline:
      "Urinary frequency and comfort often ease in 3–6 weeks; steady bladder support over 3–6 months.",
    faqs: [
      {
        question: "Can homeopathy treat Stage 4–5 kidney failure?",
        answer:
          "Advanced CKD requires strict nephrology management (BP, potassium/phosphorus diet, dialysis/transplant evaluation); homeopathy must never replace nephrology care or promise reversal of failed kidneys.",
      },
      {
        question: "Can it help mild nighttime urinary urgency in senior men?",
        answer:
          "Yes—uncomplicated early BPH urinary frequency often responds very comfortably alongside PSA/ultrasound monitoring.",
      },
      {
        question: "When is blood in urine urgent?",
        answer:
          "Any visible hematuria or inability to pass urine requires prompt urological investigation.",
      },
    ],
    imageUrl: MEDIA_ASSETS.kidneyLiver.src,
    imageAlt: MEDIA_ASSETS.kidneyLiver.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // S
  // =========================================================================
  {
    slug: "sports-athletes-recovery",
    name: "Sports & Athletes Supportive Recovery & Dope-Free Supplements",
    letter: "S",
    pillar: "Growth, Weight & Sports",
    careType: "Metabolic & Performance Program",
    category: "Growth, Weight & Athletes",
    shortSummary:
      "100% WADA-compliant, dope-free constitutional recovery for competitive and recreational athletes—targeting soft-tissue soreness, tendon strain, CNS fatigue, and clean electrolyte/nutrition balance.",
    commonSymptoms: [
      "Post-competition DOMS muscle soreness, hamstring/calf tightness, and bruised impact fatigue",
      "Repetitive-strain tendonitis (Achilles, patellar runner's knee, tennis elbow, shin splints)",
      "Central nervous system (CNS) overtraining burnout, poor pre-event sleep, or slow recovery",
      "Need for clean, dope-free hydration, electrolyte, and micronutrient guidance without banned stimulants",
    ],
    homeopathicPerspective:
      "Integrates classic sports homeopathy—matching **Arnica-style tissue trauma recovery, Rhus tox tendon stiffness, Ruta periosteal/ligament strain**, and constitutional CNS sleep restoration—so athletes recover rapidly between sessions without gastric NSAID reliance.",
    integrativeSupportNote:
      "100% DOPE-FREE & CLEAN SPORT SAFE: Certified homeopathic potencies contain zero WADA-prohibited steroids, stimulants, SARMs, or masking agents. Acute structural ligament tears, fractures, or concussions always require immediate sports-orthopedic clearance and physiotherapy rehab.",
    lifestyleAndNutrition: [
      "Replenish 1.4–1.8g/kg clean protein plus timed carbohydrates and balanced sodium/potassium/magnesium electrolytes.",
      "Protect 8–9 hours of deep recovery sleep—tissue repair and growth pulses peak overnight.",
      "Pair remedies with progressive load management, dynamic warm-ups, and sports physiotherapy.",
      "Verify serum ferritin, vitamin D3, B12, and creatine kinase during heavy competition blocks.",
    ],
    estimatedTimeline:
      "Acute soft-tissue soreness eases within days; chronic tendon resilience and season recovery span 4–10 weeks.",
    faqs: [
      {
        question: "Are Homeokriti sports recovery remedies 100% WADA / NADA dope-free?",
        answer:
          "Yes—certified homeopathic dilutions and clean whole-food electrolyte protocols contain zero banned stimulants, hormones, or prohibited substances.",
      },
      {
        question: "Can Arnica and Rhus Tox concepts replace physiotherapy for a torn ACL?",
        answer:
          "No—complete ligament ruptures or fractures require orthopedic surgery/rehab; homeopathy supports post-injury swelling, tissue recovery, and training stamina alongside rehab.",
      },
      {
        question: "What clean performance nutrition do you pair with remedies?",
        answer:
          "We guide bioavailable protein pacing, cherry/antioxidant recovery, hydration salts, iron/vitamin D status, and gut assimilation so endurance holds naturally.",
      },
    ],
    imageUrl: MEDIA_ASSETS.sportsAthletes.src,
    imageAlt: MEDIA_ASSETS.sportsAthletes.alt,
    testimonialCategory: "Migraine",
    featured: true,
  },
  {
    slug: "sinusitis",
    name: "Sinusitis",
    letter: "S",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Respiratory & ENT",
    shortSummary:
      "Non-drowsy sinus drainage and facial-pressure relief reducing reliance on nasal decongestant sprays and repeated antibiotics.",
    commonSymptoms: [
      "Throbbing forehead, eyebrow, or cheek pressure worsened when bending forward",
      "Thick nasal congestion, morning phlegm throat clearing, and dulled smell",
      "Headaches triggered by cold AC drafts or sudden weather changes",
      "Recurring blocked ears and maxillary sinus heaviness",
    ],
    homeopathicPerspective:
      "Targets exact sinus localization (frontal vs. maxillary), thick vs. watery discharge, and cold-draft triggers to drain sinuses naturally and rebuild mucosal resistance.",
    integrativeSupportNote:
      "Complements warm saline sinus irrigation. High fever with facial/eye swelling or severe stiff-neck headaches needs immediate urgent medical review.",
    lifestyleAndNutrition: [
      "Perform gentle lukewarm saline nasal rinses daily during congestion.",
      "Inhale plain steam and keep hydrated with warm fluids.",
      "Avoid prolonged over-the-counter oxymetazoline sprays (>3 days) that cause rebound blockage.",
      "Protect forehead/sinuses from direct cold AC air vents.",
    ],
    estimatedTimeline:
      "Facial pressure eases within 1–3 weeks; chronic recurrence drops across 3–5 months.",
    faqs: [
      {
        question: "Can homeopathy help sinusitis with mild deviated septum?",
        answer:
          "Yes—while bony septal deviation stays unchanged, shrinking swollen mucosal tissue often restores comfortable breathing.",
      },
      {
        question: "Do remedies dry out the throat like decongestants?",
        answer:
          "No, they encourage natural mucociliary drainage without rebound dryness.",
      },
      {
        question: "Is steam safe alongside remedies?",
        answer:
          "Yes—plain warm water steam (avoid strong menthol/camphor right around dosing) works wonderfully.",
      },
    ],
    imageUrl: MEDIA_ASSETS.respiratoryAllergy.src,
    imageAlt: MEDIA_ASSETS.respiratoryAllergy.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "sciatica",
    name: "Sciatica",
    letter: "S",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Targeted neuralgic relief calming electric shooting pain along the buttock, thigh, and calf without addictive nerve sedatives.",
    commonSymptoms: [
      "Sharp radiating pain from lower back down one buttock, outer thigh, and calf",
      "Tingling, numbness, or burning along the sciatic nerve distribution",
      "Pain aggravated by coughing, sitting long drives, or bending forward",
      "Protective muscle tightness along piriformis and lumbar spine",
    ],
    homeopathicPerspective:
      "Matches nerve remedies precisely to left vs. right laterality, electric shooting vs. numbness modalities, and warmth vs. motion relief—calming nerve-root irritation gently.",
    integrativeSupportNote:
      "Always guided alongside lumbar MRI review and gentle nerve-gliding physiotherapy. Sudden bladder/bowel incontinence or foot-drop leg weakness is a surgical emergency.",
    lifestyleAndNutrition: [
      "Avoid prolonged slouched car/desk sitting; place a small lumbar roll behind lower back.",
      "Practice physiotherapist-guided gentle sciatic nerve glides rather than aggressive hamstring stretching.",
      "Avoid heavy forward-bent lifting during acute disc irritation.",
      "Check vitamin B12 and vitamin D3 for optimal nerve sheath support.",
    ],
    estimatedTimeline:
      "Radiating leg pain often softens in 3–6 weeks; nerve stability across 3–6 months.",
    faqs: [
      {
        question: "Can slipped-disc sciatica recover without surgery?",
        answer:
          "Most mild-to-moderate disc-bulge sciatica improves steadily with conservative care, gentle rehab, and time; urgent surgery is reserved for progressive weakness or cauda equina symptoms.",
      },
      {
        question: "Is bed rest for weeks recommended?",
        answer:
          "Short rest helps severe flares, whereas gentle brief upright walking recovers faster than prolonged bed rest.",
      },
      {
        question: "Should I bring my spine MRI?",
        answer:
          "Yes—MRI reports pinpoint exact L4–L5 / L5–S1 involvement cleanly.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "skin-pigmentation-melasma",
    name: "Skin Pigmentation & Melasma",
    letter: "S",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Gentle internal pigment-balancing care targeting symmetrical cheek/forehead melasma, post-pregnancy patches, and dull hyperpigmentation without harsh hydroquinone peeling.",
    commonSymptoms: [
      "Brownish or slate-gray symmetrical patches across cheeks, upper lip, nose bridge, or forehead",
      "Darkening after sun exposure, heat, hormonal shifts, or oral contraceptives",
      "Stubborn post-acne dark spots (PIH) lingering months after blemishes fade",
      "Skin thinning or rebound darkening from harsh steroid-bleaching creams",
    ],
    homeopathicPerspective:
      "Addresses constitutional melanocyte sensitivity, endocrine/liver-metabolic cues, and sun-heat triggers internally so pigment fades gradually without caustic chemical rebound.",
    integrativeSupportNote:
      "BROAD-SPECTRUM SUN PROTECTION IS MANDATORY: Pair internal care daily with tinted mineral zinc-oxide/iron-oxide sunscreen (SPF 50+) and never use unprescribed triple-combination steroid bleaching creams.",
    lifestyleAndNutrition: [
      "Apply broad-spectrum mineral tinted sunscreen every morning and reapply outdoors every 3 hours.",
      "Avoid direct midday sun heat and wear wide-brimmed hats during outdoor travel.",
      "Include vitamin C, vitamin E, astaxanthin/polyphenol-rich berries, and hydrated greens.",
      "Avoid harsh physical scrubs or steroid-bleaching fairness creams that worsen rebound pigment.",
    ],
    estimatedTimeline:
      "Darkening stabilizes within 6–8 weeks; gradual pigment lightening observed over 4–8 months.",
    faqs: [
      {
        question: "Can melasma clear without daily sunscreen?",
        answer:
          "No—even brief UV and visible light reactivate melanocytes, making daily mineral sunscreen essential alongside internal remedies.",
      },
      {
        question: "Why do steroid-bleaching creams worsen melasma long term?",
        answer:
          "They thin the epidermis, dilate vessels, and trigger severe rebound hyperpigmentation once paused.",
      },
      {
        question: "Is pregnancy-mask melasma safe to treat post-delivery?",
        answer:
          "Yes—gentle constitutional care supports postpartum endocrine pigment normalization safely.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
  },

  // =========================================================================
  // T
  // =========================================================================
  {
    slug: "tonsillitis",
    name: "Tonsillitis & Adenoids",
    letter: "T",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Respiratory & ENT",
    shortSummary:
      "Pediatric and adult constitutional care shrinking chronically enlarged tonsils/adenoids, easing mouth breathing, and curbing recurrent throat infections.",
    commonSymptoms: [
      "Enlarged kissing tonsils or adenoid congestion causing nighttime snoring/mouth breathing",
      "Frequent sore throat fevers triggered by cold drinks or weather shifts",
      "Recurrent middle-ear fluid fullness or nasal speech",
      "Difficulty swallowing solid foods during acute tonsillar swelling",
    ],
    homeopathicPerspective:
      "Calms hyper-reactive Waldeyer lymphatic hypertrophy constitutionally, reducing infectious flare frequency and easing adenoid nasal obstruction gently.",
    integrativeSupportNote:
      "Severe obstructive sleep apnea with breathing pauses (apneas) or suspected bacterial strep requires ENT/pediatric evaluation alongside constitutional support.",
    lifestyleAndNutrition: [
      "Rinse throat gently with warm salt water and maintain clean bedtime nasal saline sprays.",
      "Avoid icy carbonated drinks and ultra-processed dairy-sugar desserts during colds.",
      "Ensure adequate sleep posture and monitor nighttime snoring videos if present.",
      "Verify vitamin D3 and iron status for resilient pediatric mucosal immunity.",
    ],
    estimatedTimeline:
      "Flare frequency drops in 4–8 weeks; gradual tonsil/adenoid size easing over 4–8 months.",
    faqs: [
      {
        question: "Can homeopathy help children avoid tonsillectomy or adenoid surgery?",
        answer:
          "In non-urgent recurrent tonsillitis and mild-to-moderate adenoids, constitutional care often restores comfortable nasal breathing and reduces infections substantially.",
      },
      {
        question: "When is surgery still necessary?",
        answer:
          "Severe sleep apnea with oxygen drops or recurrent airway obstruction requires ENT surgical guidance.",
      },
      {
        question: "Are remedies sweet and easy for young kids?",
        answer:
          "Yes—dissolvable globules or liquid drops make dosing effortless.",
      },
    ],
    imageUrl: MEDIA_ASSETS.pediatricCare.src,
    imageAlt: MEDIA_ASSETS.pediatricCare.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "thyroid-imbalance",
    name: "Thyroid Imbalance",
    letter: "T",
    pillar: "Women & Child",
    careType: "Integrative Supportive Care",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Individualized constitutional support for both hypothyroid sluggishness and hyperthyroid restlessness alongside regular endocrinology TSH tracking.",
    commonSymptoms: [
      "Fatigue, weight shifts, cold intolerance, or dry hair (hypo tendency)",
      "Racing heart, heat intolerance, trembling hands, or anxiety (hyper tendency)",
      "Irregular menstrual cycles and fertility sluggishness",
      "Elevated thyroid antibodies or fluctuating TSH/Free T3/T4 labs",
    ],
    homeopathicPerspective:
      "Supports neuro-endocrine homeostasis and autoimmune antibody comfort cleanly across hypothyroid and hyperthyroid presentations.",
    integrativeSupportNote:
      "NEVER stop levothyroxine or anti-thyroid (carbimazole/methimazole) drugs abruptly. Thyroid storm symptoms (high fever, severe rapid heart rate) require emergency hospital care.",
    lifestyleAndNutrition: [
      "Keep prescribed thyroid medication timing consistent and separated from mineral supplements.",
      "Support selenium/zinc nutrition and avoid high-dose unprescribed kelp/iodine supplements in autoimmune thyroiditis.",
      "Manage chronic stress and sleep schedules actively.",
      "Track TSH, Free T3, Free T4, and anti-TPO quarterly.",
    ],
    estimatedTimeline:
      "Symptom vitality often improves in 4–8 weeks; serial TSH reviewed every 3 months.",
    faqs: [
      {
        question: "Does homeopathy treat both hypo and hyperthyroidism?",
        answer:
          "Yes, constitutional matching supports symptom balance in both states under strict lab supervision.",
      },
      {
        question: "Can it help autoimmune Hashimoto's antibodies?",
        answer:
          "Supportive immunomodulation aims to calm inflammatory fluctuations alongside lifestyle care.",
      },
      {
        question: "Is it safe during preconception planning?",
        answer:
          "Yes—though maintaining tight target TSH with your endocrinologist before and during pregnancy is mandatory.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "tinnitus-vertigo",
    name: "Tinnitus & Vertigo",
    letter: "T",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Gentle inner-ear & cervical-vestibular support easing spinning dizziness, ear ringing/buzzing, and motion sensitivity without heavy antihistamine drowsiness.",
    commonSymptoms: [
      "Persistent ringing, hissing, roaring, or buzzing in one or both ears",
      "Sudden spinning vertigo triggered by rolling over in bed or turning the neck",
      "Ear fullness, nausea, and balance unsteadiness during dizzy spells",
      "Ringing loudness heightened during quiet nights or high stress",
    ],
    homeopathicPerspective:
      "Differentiates vestibular inner-ear fluid tension (Meniere's pattern), benign positional vertigo, cervical spasm dizziness, and vascular tinnitus—calming auditory/vestibular nerve excitability gently.",
    integrativeSupportNote:
      "Sudden one-sided hearing loss, severe vertigo with double vision/slurred speech/weakness, or pulsatile unilateral tinnitus requires immediate ENT/neurology MRI evaluation.",
    lifestyleAndNutrition: [
      "Moderate excess salt, caffeine, and nicotine if Meniere's ear fullness is present.",
      "Use gentle ambient white/nature sound at night so tinnitus feels less intrusive.",
      "Perform ENT-guided Epley/Brandt-Daroff vestibular maneuvers when BPPV is diagnosed.",
      "Protect ears from loud headphone decibels and address neck stiffness.",
    ],
    estimatedTimeline:
      "Vertigo balance often steadies in 2–6 weeks; chronic tinnitus habituation and softening across 3–6 months.",
    faqs: [
      {
        question: "Can chronic ringing in the ears improve completely?",
        answer:
          "Recent or stress/cervical-linked tinnitus responds fastest; longstanding auditory-nerve tinnitus often softens in intrusiveness and loudness progressively.",
      },
      {
        question: "Are remedies safe alongside betahistine?",
        answer:
          "Yes, zero interaction with vestibular prescriptions.",
      },
      {
        question: "Should I get an audiogram first?",
        answer:
          "Yes—pure-tone audiometry helps clarify conductive vs. sensorineural patterns accurately.",
      },
    ],
    imageUrl: MEDIA_ASSETS.neuroMigraine.src,
    imageAlt: MEDIA_ASSETS.neuroMigraine.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // U
  // =========================================================================
  {
    slug: "urticaria",
    name: "Urticaria (Hives)",
    letter: "U",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Mast-cell desensitization calming recurring itchy hives, raised red wheals, and cold/heat/pressure dermographism without lifetime daily antihistamines.",
    commonSymptoms: [
      "Sudden raised pale-or-red itchy welts migrating rapidly across skin",
      "Welts triggered by cold wind, warm showers, exercise sweat, or tight clothing",
      "Evening or early-morning itch spikes disturbing rest",
      "Dependence on daily cetirizine/fexofenadine to suppress hives",
    ],
    homeopathicPerspective:
      "Targets histamine-release hypersensitivity and physical thermal/pressure triggers constitutionally, gradually lengthening hive-free intervals.",
    integrativeSupportNote:
      "ANAPHYLAXIS WARNING: Hives accompanied by lip/tongue swelling, throat tightness, wheezing, or dizziness is a life-threatening emergency requiring immediate adrenaline/ER care.",
    lifestyleAndNutrition: [
      "Wear loose breathable cottons and avoid sudden extreme hot/cold water shocks.",
      "Keep a 2-week trigger log noting high-histamine fermented/shellfish foods, NSAIDs, and stress.",
      "Keep prescribed rescue antihistamines handy while constitutional stability builds.",
      "Soothe active itch with cool bland compresses rather than scratching.",
    ],
    estimatedTimeline:
      "Wheal intensity eases in 3–5 weeks; chronic spontaneous urticaria remission across 3–6 months.",
    faqs: [
      {
        question: "Can I take antihistamines initially if hives flare severely?",
        answer:
          "Yes—acute rescue antihistamines can continue safely and taper gradually as flares diminish.",
      },
      {
        question: "Can it help cold-induced or pressure hives?",
        answer:
          "Yes, thermal and mechanical hive modalities guide exact homeopathic remedy matching.",
      },
      {
        question: "What tests evaluate chronic hives?",
        answer:
          "CBC, ESR, thyroid/anti-TPO, and H. pylori/autoimmune checks are reviewed when hives persist >6 weeks.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "recurrent-uti",
    name: "Urinary Tract Infections (Recurrent UTI)",
    letter: "U",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Immunity, Pediatric & Urology",
    shortSummary:
      "Mucosal immunity care lowering repeated burning urination cycles and post-antibiotic urinary sensitivity without antibiotic resistance.",
    commonSymptoms: [
      "Frequent intense urge to pass small drops of urine with burning pain",
      "Lower suprapubic heaviness after dehydration, travel, or intercourse",
      "Repeated positive urine cultures cycling every few months",
      "Lingering urinary irritation even after negative post-antibiotic cultures",
    ],
    homeopathicPerspective:
      "Strengthens urothelial mucosal resistance and eases lingering urethral burning constitutionally, reducing vulnerability to repeat E. coli colonization.",
    integrativeSupportNote:
      "High fever, chills, flank/kidney pain, vomiting, or pregnancy UTI requires IMMEDIATE urine culture and targeted medical antibiotics to prevent pyelonephritis.",
    lifestyleAndNutrition: [
      "Hydrate generously throughout the day and never hold urine for long hours.",
      "Urinate promptly after intercourse and maintain gentle front-to-back hygiene.",
      "Wear breathable cotton underwear and address chronic constipation or blood sugar.",
      "Always verify urine culture/sensitivity before taking antibiotics.",
    ],
    estimatedTimeline:
      "Residual urethral irritation settles in 1–3 weeks; recurrence reduction over 3–5 months.",
    faqs: [
      {
        question: "Can homeopathy treat acute kidney infection fever alone?",
        answer:
          "No—fever with flank pain indicates ascending pyelonephritis requiring prompt medical antibiotics.",
      },
      {
        question: "Is it safe during pregnancy?",
        answer:
          "Pregnancy UTIs must ALWAYS be cultured and treated medically, while gentle supportive remedies complement monitoring.",
      },
      {
        question: "Can post-menopausal dryness cause recurrent UTI feelings?",
        answer:
          "Yes—urogenital mucosal thinning contributes to frequency and responds gently to constitutional care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.kidneyLiver.src,
    imageAlt: MEDIA_ASSETS.kidneyLiver.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "ulcerative-colitis-support",
    name: "Ulcerative Colitis Supportive Care",
    letter: "U",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Integrative mucosal & stress-calming constitutional care helping lengthen remission comfort and ease cramping urgency alongside gastroenterology IBD therapy.",
    commonSymptoms: [
      "Recurrent bouts of urgent bloody-mucus stools and lower-left abdominal cramping",
      "Nighttime bowel urgency, fatigue, and iron-deficiency anemia during flares",
      "Heightened flare sensitivity following intense emotional stress or gut infections",
      "Need for gentler maintenance stability between specialist IBD reviews",
    ],
    homeopathicPerspective:
      "Supports mucosal calm, stool frequency moderation, tenesmus cramping, and gut-stress reactivity constitutionally—designed to partner smoothly with modern IBD maintenance therapy.",
    integrativeSupportNote:
      "STRICT GASTROENTEROLOGY CO-MANAGEMENT: NEVER discontinue mesalamine, immunomodulators, or biologics abruptly. Severe acute flares (>6 bloody stools/day, high fever, tachycardia, severe abdominal pain) require immediate emergency hospital GI care.",
    lifestyleAndNutrition: [
      "Use soft cooked low-residue meals during active flares, gradually reintroducing soluble fibers in remission.",
      "Monitor hemoglobin, ferritin, CRP, and fecal calprotectin regularly with your gastroenterologist.",
      "Protect hydration, electrolytes, vitamin D, and iron supplementation when advised.",
      "Prioritize stress calming—stress reliably triggers mucosal mast-cell reactivity.",
    ],
    estimatedTimeline:
      "Urgency and stress reactivity calm gradually across 6–12 weeks alongside GI remission milestones.",
    faqs: [
      {
        question: "Can I stop my mesalamine or biologic once symptoms calm?",
        answer:
          "Never without your gastroenterologist's endoscopic and fecal calprotectin confirmation—abrupt stops risk severe mucosal relapse.",
      },
      {
        question: "Are sweet globules irritating during a colitis flare?",
        answer:
          "No—sublingual micro-globules or water drops absorb directly in the mouth without fermenting in the colon.",
      },
      {
        question: "When is urgent hospital care needed?",
        answer:
          "Heavy rectal bleeding, fever, dehydration, or severe abdominal distension needs immediate emergency care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.oncologySupport.src,
    imageAlt: MEDIA_ASSETS.oncologySupport.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // V
  // =========================================================================
  {
    slug: "varicose-veins",
    name: "Varicose Veins",
    letter: "V",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Venous-tone constitutional support easing heavy aching calves, evening ankle swelling, and itching around dilated superficial leg veins.",
    commonSymptoms: [
      "Twisted enlarged bluish veins along calves or inner thighs",
      "Heavy bursting calf fatigue after prolonged standing or evening hours",
      "Mild ankle puffiness, nighttime cramps, or itching over dry venous skin",
      "Family venous predisposition or occupational standing strain",
    ],
    homeopathicPerspective:
      "Addresses venous wall tone, portal/pelvic venous sluggishness, and aching heaviness naturally—easing day-to-day discomfort and slowing early venous progression.",
    integrativeSupportNote:
      "Pairs ideally with medical compression stockings and leg elevation. Sudden hot painful hard cords, bleeding veins, or non-healing ankle ulcers require urgent vascular Doppler assessment.",
    lifestyleAndNutrition: [
      "Wear physician-fitted graduated compression stockings during long standing shifts.",
      "Elevate legs above heart level for 15 minutes each evening and pump calf ankles hourly.",
      "Walk briskly daily so calf muscles pump venous blood upward.",
      "Avoid tight waistbands and prevent chronic constipation straining.",
    ],
    estimatedTimeline:
      "Leg heaviness and cramps ease in 4–6 weeks; venous comfort and progression support over 4–8 months.",
    faqs: [
      {
        question: "Can large tortuous varicose veins disappear completely?",
        answer:
          "Markedly stretched valve-incompetent veins remain visibly dilated unless ablated surgically, though aching, heaviness, and early progression improve substantially.",
      },
      {
        question: "Do compression stockings still help?",
        answer:
          "Yes—external graduated compression paired with internal venous remedies offers strong synergy.",
      },
      {
        question: "What signs require emergency vascular review?",
        answer:
          "Sudden unilateral calf swelling, redness, warmth, or skin ulceration requires immediate Doppler ultrasound.",
      },
    ],
    imageUrl: MEDIA_ASSETS.sportsRunner.src,
    imageAlt: MEDIA_ASSETS.sportsRunner.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "vitiligo",
    name: "Vitiligo & Leucoderma",
    letter: "V",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Patient, steroid-free autoimmune melanocyte support aimed at stabilizing active depigmentation spread and encouraging gradual perifollicular repigmentation.",
    commonSymptoms: [
      "Smooth chalk-white or milk-white skin patches on face, hands, wrists, or trunk",
      "Gradual spreading edges or new spots appearing at friction/injury sites",
      "Associated family history or thyroid/autoimmune tendencies",
      "High sunburn sensitivity over depigmented skin",
    ],
    homeopathicPerspective:
      "Views vitiligo as an autoimmune melanocyte stress reactivity shaped by genetics, thyroid/gut balance, and emotional shock; constitutional therapy aims first to halt spread and then gently awaken dormant hair-follicle melanocytes.",
    integrativeSupportNote:
      "Set honest timelines: repigmentation is gradual (6–18+ months). Compatible with narrowband UVB phototherapy under dermatology supervision and mandatory SPF 50+ sun protection on white patches.",
    lifestyleAndNutrition: [
      "Screen TSH, anti-TPO, vitamin B12, vitamin D3, and ferritin proactively.",
      "Protect depigmented patches daily with SPF 50+ broad-spectrum sunscreen.",
      "Include copper/antioxidant rich wholesome foods, greens, nuts, and balanced protein.",
      "Avoid tight abrasive belts/watches causing friction trauma (Koebner phenomenon).",
    ],
    estimatedTimeline:
      "Spread arrest evaluated at 3–4 months; gradual follicular pigment speckles tracked across 6–18+ months.",
    faqs: [
      {
        question: "How long does vitiligo take to show repigmentation?",
        answer:
          "Facial and trunk spots respond fastest (often 3–6 months for stabilization and early freckling), while bony fingertips/lips are slowest and need patient long-term care.",
      },
      {
        question: "Is vitiligo contagious?",
        answer:
          "No—vitiligo is an autoimmune pigment condition and is 100% non-contagious.",
      },
      {
        question: "Can remedies accompany dermatology NB-UVB light therapy?",
        answer:
          "Yes, internal constitutional support pairs cleanly with guided NB-UVB phototherapy.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
  },

  // =========================================================================
  // W
  // =========================================================================
  {
    slug: "weight-gain-assimilation",
    name: "Weight Gain & Healthy Mass/Assimilation Program",
    letter: "W",
    pillar: "Growth, Weight & Sports",
    careType: "Metabolic & Performance Program",
    category: "Growth, Weight & Athletes",
    shortSummary:
      "Steroid-free constitutional assimilation program addressing weak appetite, fast-metabolism weight loss, gut malabsorption, and post-illness lean mass recovery.",
    commonSymptoms: [
      "Inability to gain healthy body weight despite eating regular meals",
      "Early fullness, loose stools, sluggish digestion, or weak morning appetite",
      "Post-typhoid, post-viral, or stress-related weight drop and muscle frailty",
      "Fatigue and poor stamina despite clean intent to build healthy mass",
    ],
    homeopathicPerspective:
      "Homeokriti NEVER uses dangerous appetite-stimulating steroids or cyproheptadine pills that bloat fat/water temporarily. Constitutional remedies improve **gastric enzyme assimilation, gut nutrient absorption, nervous stress burnout, and cellular anabolic tone** so real lean mass builds steadily.",
    integrativeSupportNote:
      "Always paired with medical screening to rule out hyperthyroidism, diabetes, celiac disease, chronic parasitic/GI malabsorption, or anemia before pursuing weight gain.",
    lifestyleAndNutrition: [
      "Build a gentle +300–450 kcal daily surplus using nutrient-dense smoothies, nuts, paneer, eggs, ghee/olive oil, and pulses.",
      "Pair calorie adequacy with progressive 3-day/week resistance strength training so gained weight is healthy muscle, not fat.",
      "Support digestive pacing with smaller frequent nutrient-rich meals and deep 8-hour sleep.",
      "Verify CBC, TSH, HbA1c, vitamin D, B12, and stool screening if weight loss was sudden.",
    ],
    estimatedTimeline:
      "Appetite and digestion brighten in 2–4 weeks; healthy lean weight gain of 0.5–1.5 kg/month across 3–6 months.",
    faqs: [
      {
        question: "Do you use steroids or synthetic appetite syrups for fast weight gain?",
        answer:
          "Never—steroids cause hazardous moon-face water retention, bone loss, and diabetes; our program uses 100% steroid-free constitutional assimilation care.",
      },
      {
        question: "Why can't I gain weight even though I eat plenty?",
        answer:
          "Poor gut absorption, stress-driven high sympathetic burn, hyperthyroidism, or insufficient strength stimulus often prevent tissue building.",
      },
      {
        question: "Is strength exercise really helpful when trying to gain weight?",
        answer:
          "Yes—resistance training signals your body to turn extra nutrients into strong lean muscle rather than fatigue.",
      },
    ],
    imageUrl: MEDIA_ASSETS.weightNutrition.src,
    imageAlt: MEDIA_ASSETS.weightNutrition.alt,
    testimonialCategory: "Allergies",
    featured: true,
  },
  {
    slug: "warts",
    name: "Warts & Molluscum",
    letter: "W",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Painless internal antiviral immunity clearing viral warts and childhood molluscum without painful burning cautery or acid scars.",
    commonSymptoms: [
      "Rough cauliflower-like growths on fingers, knees, or painful plantar soles",
      "Smooth dome-shaped pearly papules in children (molluscum contagiosum)",
      "Tendency for warts to multiply or return after freezing/cautery",
      "Cosmetic irritation on face or beard shaving areas",
    ],
    homeopathicPerspective:
      "Stimulates targeted cell-mediated recognition against HPV/molluscum locally from within, allowing warts to dry and drop naturally without scarring.",
    integrativeSupportNote:
      "Avoid picking or shaving across viral warts (which spreads autoinoculation). Changing pigmented moles or bleeding lesions require dermatology biopsy.",
    lifestyleAndNutrition: [
      "Never pick, bite, or shave directly across active warts or molluscum.",
      "Keep plantar warts covered in shared locker rooms or pools.",
      "Use separate towels for affected skin areas in households.",
      "Support general zinc and vitamin C immunity via whole foods.",
    ],
    estimatedTimeline:
      "Softening and drying often begin in 4–8 weeks; full clearance across 2–5 months.",
    faqs: [
      {
        question: "Does homeopathy burn warts with acid drops?",
        answer:
          "No—gentle oral constitutional remedies avoid painful acid burns and scarring, especially ideal for children and facial skin.",
      },
      {
        question: "Why do warts return after liquid nitrogen freezing?",
        answer:
          "Freezing removes visible skin surface while dormant virus remains; internal immune clearance addresses recurrence.",
      },
      {
        question: "How long does childhood molluscum take?",
        answer:
          "Oral drops commonly shorten viral resolution cleanly within 6–14 weeks without scary procedures.",
      },
    ],
    imageUrl: MEDIA_ASSETS.pediatricInfant.src,
    imageAlt: MEDIA_ASSETS.pediatricInfant.alt,
    testimonialCategory: "Skin & Psoriasis",
  },

  // =========================================================================
  // X
  // =========================================================================
  {
    slug: "xerosis-chronic-dry-skin",
    name: "Xerosis (Chronic Dry & Ichthyotic Skin)",
    letter: "X",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Internal constitutional hydration restoring natural lipid-barrier balance for persistently parched, cracked, winter-itchy skin.",
    commonSymptoms: [
      "Persistent powdery flaking and fish-scale dryness on shins, arms, and hands",
      "Painful fingertip fissures and winter stinging after bathing",
      "Skin tightness despite frequent lotion reapplication",
      "Winter pruritus disturbing nighttime rest",
    ],
    homeopathicPerspective:
      "Supports sebaceous and sweat-gland responsiveness internally, helping chronically parched skin retain moisture naturally beyond external lotions.",
    integrativeSupportNote:
      "Screen thyroid (TSH) and iron/essential fatty acids if generalized severe dryness appears abruptly.",
    lifestyleAndNutrition: [
      "Use brief lukewarm showers with soap-free cream cleansers; avoid hot water.",
      "Seal damp skin within 3 minutes using bland ceramide or shea barrier creams.",
      "Include omega-3 flaxseeds, walnuts, avocado, and adequate daily hydration.",
      "Run a clean cool-mist humidifier in heated/dry winter bedrooms.",
    ],
    estimatedTimeline:
      "Itch and cracking often ease in 3–5 weeks; lasting softness across 2–4 months.",
    faqs: [
      {
        question: "Should I still moisturize externally?",
        answer:
          "Yes—gentle external barrier moisturizers complement internal lipid-regulation remedies ideally.",
      },
      {
        question: "Can hypothyroidism cause extreme xerosis?",
        answer:
          "Yes, which is why we screen thyroid energy and metabolic signs during intake.",
      },
      {
        question: "Is it safe for elderly dry skin?",
        answer:
          "Yes—gentle oral remedies pair safely with geriatric emollient care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.skinDermatology.src,
    imageAlt: MEDIA_ASSETS.skinDermatology.alt,
    testimonialCategory: "Skin & Psoriasis",
  },

  // =========================================================================
  // Y
  // =========================================================================
  {
    slug: "yeast-fungal-infections",
    name: "Yeast & Recurrent Fungal Infections",
    letter: "Y",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Immune-barrier homeopathic care curbing stubborn recurrent ringworm (tinea) and candidal skin-fold flare cycles.",
    commonSymptoms: [
      "Ring-shaped red scaly borders spreading in groin, underarms, or waistband folds",
      "Intense sweaty itching worsening at night or during humid monsoons",
      "Rapid relapse weeks after stopping steroid-antifungal combination creams",
      "Recurring vaginal or skin-fold yeast irritation after antibiotics",
    ],
    homeopathicPerspective:
      "Calms hyper-reactive skin terrain and immune susceptibility—helping break the steroid-cream-induced tinea incognito relapse loop.",
    integrativeSupportNote:
      "STRICT CREAM WARNING: Stop using over-the-counter steroid-antifungal combination creams immediately (they mask symptoms while feeding deeper fungal spread). Pair constitutional care with clean hygiene and glycemic screening.",
    lifestyleAndNutrition: [
      "Keep skin folds dry, wear loose 100% cotton undergarments, and wash clothes in hot water.",
      "Never share towels, footwear, or bedsheets within households.",
      "Check fasting glucose/HbA1c if yeast infections recur frequently.",
      "Limit excess refined sugar during active fungal clearing.",
    ],
    estimatedTimeline:
      "Itch often calms within 2–4 weeks; clearing stubborn steroid-altered lesions across 3–5 months.",
    faqs: [
      {
        question: "Why does ringworm keep coming back after pharmacy creams?",
        answer:
          "Many OTC creams hide potent steroids that suppress local skin immunity, causing aggressive widespread relapse.",
      },
      {
        question: "Can high blood sugar worsen fungal infections?",
        answer:
          "Yes—elevated skin/mucosal sugar feeds yeast growth, making glucose checks essential.",
      },
      {
        question: "Should family members also check for symptoms?",
        answer:
          "Yes, treating household contacts and sanitizing shared linens prevents ping-pong reinfection.",
      },
    ],
    imageUrl: MEDIA_ASSETS.immunityVitality.src,
    imageAlt: MEDIA_ASSETS.immunityVitality.alt,
    testimonialCategory: "Skin & Psoriasis",
  },

  // =========================================================================
  // Z
  // =========================================================================
  {
    slug: "zona-post-herpetic-neuralgia",
    name: "Zona (Herpes Zoster & Post-Herpetic Neuralgia)",
    letter: "Z",
    pillar: "Chronic Care",
    careType: "Integrative Supportive Care",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Gentle nerve-soothing constitutional care easing lingering burning, stabbing, or touch-sensitive neuralgia following shingles (Herpes Zoster).",
    commonSymptoms: [
      "Persistent burning, electric stabbing, or aching along a one-sided chest, back, or facial band",
      "Extreme skin hypersensitivity (allodynia) even to light cotton fabric or cool air",
      "Post-viral exhaustion, sleep disturbance, and localized nerve tingling",
      "Pain triggered by fatigue, cold drafts, or emotional stress",
    ],
    homeopathicPerspective:
      "Matches nerve dilutions precisely to burning vs. stitching pain character, touch intolerance, and post-viral weakness—helping soothe residual dorsal-root neuralgia comfortably.",
    integrativeSupportNote:
      "EARLY SHINGLES EMERGENCY RULE: Within 72 hours of acute one-sided blister onset (especially near the eye, forehead, or nose tip), seek urgent oral antivirals and ophthalmology care immediately. Homeopathy excels afterward for lingering Post-Herpetic Neuralgia alongside neurology support.",
    lifestyleAndNutrition: [
      "Wear ultra-soft loose cotton garments over sensitive dermatomes.",
      "Avoid harsh warming balms or scratching healing crusts.",
      "Replenish vitamin B12 (with physician verification) and prioritize calm restorative sleep.",
      "Use cool dry gentle compresses if soothing against burning flare sensations.",
    ],
    estimatedTimeline:
      "Hyperesthesia often softens in 3–8 weeks; chronic longstanding neuralgia improves progressively across 3–6 months.",
    faqs: [
      {
        question: "When must shingles be treated urgently with antivirals?",
        answer:
          "Within 48–72 hours of first painful clustered blisters—especially anywhere on the face or near the eye.",
      },
      {
        question: "Can homeopathy help months after the shingles rash cleared?",
        answer:
          "Yes—lingering Post-Herpetic Neuralgia is where gentle constitutional nerve remedies provide welcome relief.",
      },
      {
        question: "Is it safe alongside prescribed pregabalin or gabapentin?",
        answer:
          "Yes, dilutions have zero interaction with neurology nerve-pain prescriptions.",
      },
    ],
    imageUrl: MEDIA_ASSETS.neuroMigraine.src,
    imageAlt: MEDIA_ASSETS.neuroMigraine.alt,
    testimonialCategory: "Migraine",
  },
];
