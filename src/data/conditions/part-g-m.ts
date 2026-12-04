/**
 * Homeokriti Clinical Catalog — Letters G through M (20 Conditions)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { DiseaseCondition } from "@/data/diseaseTypes";
import { MEDIA_ASSETS } from "@/data/mediaAssets";

export const CONDITIONS_G_TO_M: readonly DiseaseCondition[] = [
  // =========================================================================
  // G
  // =========================================================================
  {
    slug: "gastritis-acidity",
    name: "Gastritis, GERD & Chronic Acidity",
    letter: "G",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Digestive & Metabolic",
    shortSummary:
      "Constitutional gut restoration calming burning heartburn, sour eructations, and bloating while helping reduce chronic antacid dependence.",
    commonSymptoms: [
      "Retrosternal burning heartburn or sour fluid reflux after meals or lying down",
      "Upper abdominal gnawing fullness, early satiety, and gaseous bloating",
      "Morning nausea or bitter taste worsened by skipped meals or strong coffee",
      "Rebound hyperacidity whenever daily PPI acid-blocker capsules are missed",
    ],
    homeopathicPerspective:
      "Evaluates whether symptoms flare from fasting vs. rich fats, alongside vagal stress sensitivity and sleep posture—normalizing gastric mucosal tone and motility without stripping essential digestive acid.",
    integrativeSupportNote:
      "Never abandon long-term PPIs abruptly (which triggers severe rebound acid surges). Step-down weaning is coordinated gradually with stable symptom calm; difficulty swallowing or black stools require urgent endoscopy.",
    lifestyleAndNutrition: [
      "Finish dinner at least 2.5 to 3 hours before lying flat to sleep.",
      "Elevate the head of the bed slightly if nocturnal acid reflux occurs.",
      "Eat smaller unhurried meals and avoid empty-stomach strong black coffee.",
      "Minimize carbonated beverages, deep-fried snacks, and late heavy meals.",
    ],
    estimatedTimeline:
      "Heartburn and bloating often improve in 2–4 weeks; antacid tapering over 2–4 months.",
    faqs: [
      {
        question: "Can I stop my daily PPI capsule right away?",
        answer:
          "No—abrupt cessation causes severe rebound acid hypersecretion; we coordinate a gradual step-down as comfort stabilizes.",
      },
      {
        question: "Are sweet globules safe with acid reflux?",
        answer:
          "Yes, tiny sublingual globules dissolve cleanly on the tongue without triggering gastric heaviness.",
      },
      {
        question: "Does work stress trigger gastritis?",
        answer:
          "Strongly—the gut-brain vagal axis is central to homeopathic constitutional matching.",
      },
    ],
    imageUrl: MEDIA_ASSETS.digestiveGut.src,
    imageAlt: MEDIA_ASSETS.digestiveGut.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "gallbladder-biliary-support",
    name: "Gallbladder & Biliary Support",
    letter: "G",
    pillar: "Chronic Care",
    careType: "Integrative Supportive Care",
    category: "Digestive & Metabolic",
    shortSummary:
      "Digestive constitutional support easing post-fat bloating, biliary dyspepsia, and sluggishness in small asymptomatic gallstones or post-cholecystectomy recovery.",
    commonSymptoms: [
      "Right-upper abdominal fullness, gas, or nausea after oily or dairy-heavy meals",
      "Bitter morning taste and sluggish fat digestion",
      "Mild incidental gallstones/sludge found on routine abdominal ultrasound",
      "Loose stools or fat bloating following gallbladder removal surgery",
    ],
    homeopathicPerspective:
      "Supports biliary-hepatic comfort and fat digestion gently by matching constitutional remedies to nausea, right-hypochondrial fullness, and metabolic sluggishness.",
    integrativeSupportNote:
      "HONEST SURGICAL BOUNDARY: Large symptomatic gallstones causing recurrent biliary colic, fever, jaundice, or acute cholecystitis require prompt surgical evaluation. Homeopathy is offered strictly as digestive support alongside ultrasound follow-up.",
    lifestyleAndNutrition: [
      "Avoid sudden extreme fasting or very-low-calorie crash diets that worsen biliary stasis.",
      "Favor moderate healthy fats evenly distributed rather than heavy fried feasts.",
      "Stay consistently hydrated and include soluble dietary fiber from vegetables and oats.",
      "Repeat abdominal ultrasounds periodically as advised by your gastroenterologist.",
    ],
    estimatedTimeline:
      "Post-meal heaviness and gas relief within 3–6 weeks; digestive comfort monitored across 3–6 months.",
    faqs: [
      {
        question: "Can homeopathy dissolve large calcified gallstones quickly?",
        answer:
          "Large calcified or recurrently obstructing stones generally require surgical cholecystectomy; homeopathy helps digestive symptoms, sludge prevention, and post-surgery digestion.",
      },
      {
        question: "What signs mean an emergency gallbladder attack?",
        answer:
          "Severe relentless right-upper pain radiating to the back/shoulder, high fever, persistent vomiting, or yellow eyes demand emergency hospital care.",
      },
      {
        question: "Does it help digestion after gallbladder removal?",
        answer:
          "Yes—constitutional gut support eases post-cholecystectomy bloating and loose stools.",
      },
    ],
    imageUrl: MEDIA_ASSETS.kidneyLiver.src,
    imageAlt: MEDIA_ASSETS.kidneyLiver.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "gout-uric-acid",
    name: "Gout & High Uric Acid",
    letter: "G",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Supportive metabolic care easing acute big-toe or ankle joint flares and complementing long-term uric-acid nutrition and clinical tracking.",
    commonSymptoms: [
      "Sudden intense throbbing warmth, redness, and swelling at the big toe or ankle",
      "Extreme tenderness even to light bedsheet touch during flares",
      "Elevated serum uric acid levels on metabolic blood panels",
      "Recurrent joint stiffness after dehydration, alcohol, or heavy purine meals",
    ],
    homeopathicPerspective:
      "Combines acute flare-calming dilutions (matched to exact swelling, heat, and touch intolerance) with constitutional metabolic support targeting uric-acid clearance.",
    integrativeSupportNote:
      "Compatible with physician-prescribed urate-lowering therapy (allopurinol/febuxostat). Hot single-joint swelling with fever must be evaluated urgently to rule out infection.",
    lifestyleAndNutrition: [
      "Drink 2.5–3 liters of water daily (unless medically fluid-restricted) to assist renal excretion.",
      "Limit organ meats, shellfish, high-fructose corn syrup sodas, and beer.",
      "Enjoy cherries, vitamin-C rich foods, and low-fat dairy if tolerated.",
      "Rest and elevate acutely inflamed joints instead of forcing exercise during flares.",
    ],
    estimatedTimeline:
      "Acute flare tenderness often settles in 1–2 weeks; flare prevention builds across 3–6 months.",
    faqs: [
      {
        question: "Can homeopathy accompany urate-lowering tablets?",
        answer:
          "Yes, prescribed uric-acid therapy can continue safely alongside serial uric-acid blood tests.",
      },
      {
        question: "Do plant lentils trigger gout?",
        answer:
          "Modern data shows moderate legumes carry far lower gout flare risk than beer, organ meats, and sugary drinks.",
      },
      {
        question: "Should I massage an inflamed gout joint?",
        answer:
          "Avoid vigorous massage during acute crystal flares, which worsens tissue irritation.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // H
  // =========================================================================
  {
    slug: "height-growth-support",
    name: "Height Increase & Adolescent Natural Growth Support",
    letter: "H",
    pillar: "Growth, Weight & Sports",
    careType: "Metabolic & Performance Program",
    category: "Growth, Weight & Athletes",
    shortSummary:
      "Ethical, hormone-free constitutional optimization supporting bone mineral assimilation, thyroid balance, posture, and deep growth-hormone sleep during open growth-plate childhood & teen years.",
    commonSymptoms: [
      "Concern over slower percentile growth velocity in school-age children or adolescents",
      "Pickiness with protein, sluggish gut nutrient absorption, or recurrent childhood colds",
      "Rounded forward desk/backpack posture masking natural spinal stature",
      "Irregular late sleep schedules impairing nocturnal growth-hormone pulses",
    ],
    homeopathicPerspective:
      "Homeopathy supports natural adolescent growth constitutionally by addressing **bone-calcium assimilation, appetite/gut absorption, thyroid vitality, and recurrent infections** that otherwise divert childhood energy away from skeletal growth.",
    integrativeSupportNote:
      "TRANSPARENT GROWTH SCIENCE: Longitudinal bone lengthening happens ONLY while epiphyseal growth plates remain open (typically until late teens / bone-age closure). Homeokriti NEVER sells false steroid growth boosters or promises height gain in adults with fused growth plates—we focus on honest pediatric screening (TSH, vitamin D, celiac, bone-age X-ray) plus posture, nutrition, and sleep.",
    lifestyleAndNutrition: [
      "Protect 8.5–10 hours of deep sleep before 10:30 PM, when natural pituitary GH peaks occur.",
      "Deliver daily bioavailable protein, calcium, vitamin D3, zinc, and magnesium from whole foods.",
      "Encourage hanging stretches, swimming, basketball, skipping, and upright spine posture.",
      "Screen thyroid function, anemia, and celiac antibodies if height falls sharply off growth curves.",
    ],
    estimatedTimeline:
      "Appetite, sleep rhythm, and posture align within 4–8 weeks; growth-curve velocity is tracked every 3–6 months during active growth years.",
    faqs: [
      {
        question: "Can adults over 25 increase bone height naturally?",
        answer:
          "Once epiphyseal growth plates fuse after puberty, bones no longer lengthen vertically. For adults, posture alignment and spinal decompression can restore 1–2 cm of slouched stature, whereas true height optimization applies to children and teens with open growth plates.",
      },
      {
        question: "Are your growth remedies free of synthetic hormones or steroids?",
        answer:
          "100% hormone-free and steroid-free—we support natural assimilation and endocrine balance gently without artificial HGH.",
      },
      {
        question: "What blood tests help evaluate delayed teen growth?",
        answer:
          "CBC, ferritin, vitamin D, calcium, TSH, celiac screen (tTG-IgA), and a pediatric bone-age wrist X-ray provide clear objective baseline insight.",
      },
    ],
    imageUrl: MEDIA_ASSETS.heightGrowth.src,
    imageAlt: MEDIA_ASSETS.heightGrowth.alt,
    testimonialCategory: "Allergies",
    featured: true,
  },
  {
    slug: "hair-fall-alopecia",
    name: "Hair Fall & Alopecia Areata",
    letter: "H",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Internal constitutional therapy addressing telogen effluvium, patchy alopecia areata, and thyroid or stress-linked thinning without minoxidil dependency.",
    commonSymptoms: [
      "Excessive hair strands on pillows, combs, or shower drains",
      "Smooth circular coin-shaped bald patches on scalp or beard (alopecia areata)",
      "Gradual widening of the central hair parting or crown thinning",
      "Shedding after viral fever, childbirth, crash diets, or chronic stress",
    ],
    homeopathicPerspective:
      "Treats root triggers—autoimmune follicular inflammation in alopecia areata, stress telogen shock, or thyroid/ferritin sluggishness—supporting natural follicle cycling without rebound dependency.",
    integrativeSupportNote:
      "Pairs cleanly with iron (ferritin), B12, vitamin D, and thyroid correction. Scarring alopecias with shiny skin loss warrant prompt dermatoscopic evaluation.",
    lifestyleAndNutrition: [
      "Verify ferritin, vitamin B12, vitamin D3, and TSH so nutritional deficits are fixed early.",
      "Meet daily protein needs through lentils, paneer, nuts, seeds, eggs, or lean protein.",
      "Avoid tight traction braids, harsh heat styling, and chemical straightening.",
      "Practice gentle fingertip scalp circulation without pulling wet tangled hair.",
    ],
    estimatedTimeline:
      "Active shedding often slows in 6–10 weeks; visible baby regrowth across 4–8 months.",
    faqs: [
      {
        question: "Can hair grow back in alopecia areata?",
        answer:
          "Because follicles remain viable beneath the surface in alopecia areata, immune modulation often supports healthy natural regrowth.",
      },
      {
        question: "Will hair shed again after completing treatment?",
        answer:
          "Once internal stress reactivity, scalp sensitivity, and nutrition stabilize, gains hold without lifetime serum dependency.",
      },
      {
        question: "Do you sell harsh chemical scalp tonics?",
        answer:
          "No—our care centers on internal constitutional remedies plus gentle scalp hygiene.",
      },
    ],
    imageUrl: MEDIA_ASSETS.hairTrichology.src,
    imageAlt: MEDIA_ASSETS.hairTrichology.alt,
    testimonialCategory: "Hair Fall",
    featured: true,
  },
  {
    slug: "hypothyroidism",
    name: "Hypothyroidism & Hashimoto's Support",
    letter: "H",
    pillar: "Women & Child",
    careType: "Integrative Supportive Care",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Constitutional endocrine support improving energy, cold sensitivity, menstrual regularity, and Hashimoto's symptom comfort alongside thyroid hormone monitoring.",
    commonSymptoms: [
      "Persistent daytime fatigue, mental fog, and unrefreshing waking",
      "Cold intolerance, dry coarse skin, hair fall, and brittle nails",
      "Sluggish weight gain, facial puffiness, and chronic constipation",
      "Irregular cycles alongside elevated TSH or anti-TPO antibodies",
    ],
    homeopathicPerspective:
      "Supports thyroid-pituitary equilibrium by addressing systemic metabolic sluggishness, autoimmune antibody irritation, and emotional burnout.",
    integrativeSupportNote:
      "NEVER stop prescribed levothyroxine abruptly. Take levothyroxine consistently on an empty stomach; serial TSH/Free-T4 tests guide all thyroid hormone adjustments.",
    lifestyleAndNutrition: [
      "Take prescribed levothyroxine first thing on an empty stomach separated from calcium, iron, or coffee.",
      "Include selenium-rich Brazil nuts/seeds and zinc alongside adequate protein.",
      "Engage in consistent moderate strength and walking exercise to boost resting metabolism.",
      "Monitor TSH, Free T4, and anti-TPO every 3–4 months.",
    ],
    estimatedTimeline:
      "Energy and bowel regularity improve in 4–8 weeks; TSH trends reviewed every 3 months.",
    faqs: [
      {
        question: "Can homeopathy replace levothyroxine?",
        answer:
          "In established overt hypothyroidism, levothyroxine replacement remains essential; homeopathy relieves lingering fatigue, hair, and cycle symptoms alongside endocrinology tracking.",
      },
      {
        question: "Can borderline subclinical TSH benefit?",
        answer:
          "Early mild subclinical elevation often responds well to constitutional and lifestyle support under lab monitoring.",
      },
      {
        question: "Do remedies interfere with morning thyroid tablets?",
        answer:
          "Keep a simple 30-minute gap after morning levothyroxine for clean sublingual absorption.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "heart-cardiovascular-wellness",
    name: "Heart & Cardiovascular Wellness Support",
    letter: "H",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Supportive constitutional care addressing nervous palpitations, stress stamina, sleep, and metabolic vitality strictly alongside cardiology supervision.",
    commonSymptoms: [
      "Benign stress-linked fluttering palpitations or autonomic chest tightness after anxiety",
      "Exertional fatigue, low recovery stamina, or mild peripheral ankle heaviness",
      "Elevated triglycerides/LDL or borderline hypertension alongside lifestyle stress",
      "Emotional recovery and calm sleep support during long-term cardiac rehabilitation",
    ],
    homeopathicPerspective:
      "Focuses constitutionally on autonomic vagal calm, sleep depth, anxiety palpitations, and metabolic circulation comfort as a respectful partner to preventive cardiology.",
    integrativeSupportNote:
      "EMERGENCY & CARDIOLOGY RULE: Sudden crushing chest pain, jaw/left-arm pain, cold sweats, or acute breathlessness require IMMEDIATE emergency hospital care (call emergency services). Never stop prescribed statins, antiplatelets, beta-blockers, or anticoagulants.",
    lifestyleAndNutrition: [
      "Follow a Mediterranean or plant-forward heart diet low in trans fats and refined sugars.",
      "Practice cardiologist-cleared daily aerobic walking and stress-reduction breathing.",
      "Maintain strict adherence to all prescribed cardiac medications and regular ECG/lipid reviews.",
      "Eliminate smoking and manage blood pressure, diabetes, and sleep apnea actively.",
    ],
    estimatedTimeline:
      "Stress palpitations and sleep calm within 3–6 weeks; long-term wellness tracked alongside cardiology follow-ups.",
    faqs: [
      {
        question: "Can homeopathy replace blood thinners, stents, or statins?",
        answer:
          "Never. Homeopathy serves exclusively as gentle complementary stress and vitality support alongside cardiology-prescribed drugs and procedures.",
      },
      {
        question: "Are dilutions safe with anticoagulants like aspirin or apixaban?",
        answer:
          "High-dilution homeopathic remedies contain no active antiplatelet herbs (unlike unvetted high-dose herbal extracts) and are selected cautiously with full disclosure.",
      },
      {
        question: "Can it help benign stress palpitations?",
        answer:
          "Once cardiac ECG/echo evaluation clears structural rhythm issues, stress-linked palpitations often calm steadily with constitutional care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.cardioStethoscope.src,
    imageAlt: MEDIA_ASSETS.cardioStethoscope.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // I
  // =========================================================================
  {
    slug: "ibs",
    name: "Irritable Bowel Syndrome (IBS)",
    letter: "I",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Digestive & Metabolic",
    shortSummary:
      "Gut-brain axis constitutional regulation calming sudden morning urgency, alternating constipation/diarrhea, cramping, and food reactivity.",
    commonSymptoms: [
      "Cramping abdominal pain relieved temporarily after passing stool",
      "Urgent loose stools immediately after breakfast or during work/exam anxiety",
      "Alternating days of bloating, mucus, and incomplete evacuation",
      "Heightened reactivity to dairy, heavy spices, or travel stress",
    ],
    homeopathicPerspective:
      "Directly addresses the heightened gut-brain vagal reflex, distinguishing anticipatory-nervous diarrhea from sluggish bloating or mucus irritation.",
    integrativeSupportNote:
      "Works smoothly alongside low-FODMAP pacing and probiotic guidance. Unexplained blood in stool, nocturnal diarrhea, anemia, or weight loss require GI evaluation to rule out IBD/celiac.",
    lifestyleAndNutrition: [
      "Keep a 2-week food-and-stress symptom diary to identify personal trigger fermentables.",
      "Eat warm freshly cooked meals at predictable times and chew thoroughly.",
      "Include soothing probiotics like fresh buttermilk if dairy-tolerant.",
      "Practice slow diaphragmatic belly breathing to calm vagal gut spasms.",
    ],
    estimatedTimeline:
      "Urgency and cramps often calm in 3–6 weeks; durable gut resilience across 3–6 months.",
    faqs: [
      {
        question: "Can homeopathy help anxiety-triggered morning diarrhea?",
        answer:
          "Yes—stress-gut urgency is one of constitutional homeopathy's strongest clinical strengths.",
      },
      {
        question: "Must I avoid lactose or gluten forever?",
        answer:
          "Once celiac disease is ruled out, gentle dietary pacing alongside gut calming often broadens tolerance safely.",
      },
      {
        question: "How is IBS distinguished from ulcerative colitis?",
        answer:
          "Blood, fever, elevated fecal calprotectin, or nocturnal symptoms prompt GI endoscopy screening.",
      },
    ],
    imageUrl: MEDIA_ASSETS.digestiveGut.src,
    imageAlt: MEDIA_ASSETS.digestiveGut.alt,
    testimonialCategory: "Allergies",
    featured: true,
  },
  {
    slug: "insomnia",
    name: "Insomnia & Sleep Architecture",
    letter: "I",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Non-habit-forming circadian & nervous-system restoration helping quiet racing nighttime thoughts and 3 AM awakenings without hangover sedation.",
    commonSymptoms: [
      "Difficulty initiating sleep due to racing thoughts or sensory alertness",
      "Consistent 2 AM–4 AM awakenings with inability to fall back asleep",
      "Light fragmented sleep leaving heavy daytime fatigue",
      "Dependence on sleeping pills or antihistamines with morning grogginess",
    ],
    homeopathicPerspective:
      "Tailors remedies precisely to onset vs. maintenance insomnia, thermal foot heat, grief/stress triggers, and mental overactivity—restoring natural sleep drive without GABA-receptor addiction.",
    integrativeSupportNote:
      "Never abruptly stop long-used prescription sleeping pills or benzodiazepines (which cause rebound insomnia); coordinate gentle CBT-I and medical tapering alongside care.",
    lifestyleAndNutrition: [
      "Anchor a consistent wake time daily and get 15 minutes of morning sunlight.",
      "Dim screens 60 minutes before bed and stop caffeine after 2:00 PM.",
      "Keep bedrooms cool, dark, and reserved strictly for rest.",
      "Screen for snoring/sleep apnea if waking with dry mouth or morning headaches.",
    ],
    estimatedTimeline:
      "Sleep latency and depth often improve in 2–4 weeks; circadian stability over 2–4 months.",
    faqs: [
      {
        question: "Are remedies sedative sleeping pills?",
        answer:
          "No—they calm nervous hyper-arousal gently with zero next-day grogginess or habit risk.",
      },
      {
        question: "Can I take them alongside melatonin or CBT-I?",
        answer:
          "Yes, pairing behavioral CBT-I sleep hygiene with constitutional support accelerates recovery.",
      },
      {
        question: "Does screen blue light interfere?",
        answer:
          "Yes—evening blue light delays endogenous melatonin and keeps the mind alert.",
      },
    ],
    imageUrl: MEDIA_ASSETS.mentalSleep.src,
    imageAlt: MEDIA_ASSETS.mentalSleep.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "infertility-reproductive-wellness",
    name: "Infertility & Reproductive Wellness Support",
    letter: "I",
    pillar: "Women & Child",
    careType: "Integrative Supportive Care",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Holistic constitutional support for both partners addressing ovulatory rhythm, hormonal stress, PCOD/thyroid balance, and reproductive vitality alongside fertility specialists.",
    commonSymptoms: [
      "Irregular ovulatory cycles, luteal weakness, or PCOD-linked delayed conception",
      "Borderline thyroid, prolactin, or stress-related endocrine imbalance",
      "Male factor fatigue, lifestyle oxidative stress, or sluggish semen vitality parameters",
      "Emotional strain during natural conception or assisted fertility cycles",
    ],
    homeopathicPerspective:
      "Evaluates both partners' constitutional vitality—supporting ovulatory endocrine balance, stress resilience, pelvic circulation, and general reproductive wellness naturally.",
    integrativeSupportNote:
      "Always co-managed transparently alongside gynecology and fertility diagnostics (AMH, follicular scans, HSG, semen analysis, IVF/IUI timing). Clear mechanical tubal blocks or severe azoospermia require specialist ART care.",
    lifestyleAndNutrition: [
      "Optimize preconception folate, vitamin D, zinc, iron, and antioxidant whole foods for both partners.",
      "Eliminate tobacco, excessive alcohol, and high-heat laptop exposure.",
      "Maintain healthy BMI and regular sleep before midnight to support LH/FSH pulses.",
      "Share all fertility clinic hormone or IVF medication schedules openly during consultation.",
    ],
    estimatedTimeline:
      "Cycle and stress balance observed across 3–6 menstrual cycles alongside specialist diagnostics.",
    faqs: [
      {
        question: "Can both husband and wife have constitutional consultations?",
        answer:
          "Yes—assessing both partners together gives the most balanced reproductive wellness plan.",
      },
      {
        question: "Should remedies pause during active IVF stimulation?",
        answer:
          "Always coordinate transparently with your IVF specialist; we tailor supportive care appropriately around cycle milestones.",
      },
      {
        question: "Can structural tubal blockages open with homeopathy alone?",
        answer:
          "Dense anatomical tubal blocks or surgical pathologies require fertility specialist evaluation; homeopathy focuses on ovulatory, hormonal, and constitutional vitality.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
  },

  // =========================================================================
  // J
  // =========================================================================
  {
    slug: "joint-pain",
    name: "Joint Pain & Stiffness",
    letter: "J",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Gentle non-gastric care relieving chronic stiffness, weather aching, and tendon strain across knees, shoulders, wrists, and ankles.",
    commonSymptoms: [
      "Initial stiffness on rising from chairs or climbing morning stairs",
      "Dull aching after prolonged standing or carrying groceries",
      "Tendon/ligament soreness aggravated by damp weather or cold drafts",
      "Clicking joints without acute red-hot infection",
    ],
    homeopathicPerspective:
      "Targets exact synovial, periosteal, and tendon modalities—distinguishing pain eased by initial motion vs. pain demanding complete rest.",
    integrativeSupportNote:
      "Pairs cleanly with guided physical therapy and vitamin D/protein adequacy. Sudden hot swollen joints with fever need urgent orthopedic review.",
    lifestyleAndNutrition: [
      "Perform daily 10-minute gentle joint mobility warm-ups before exertion.",
      "Strengthen surrounding quadriceps, glutes, and rotator cuff muscles progressively.",
      "Verify vitamin D3, vitamin B12, and serum calcium/uric acid baselines.",
      "Wear cushioned supportive footwear to absorb impact shock.",
    ],
    estimatedTimeline:
      "Initial stiffness softens in 3–6 weeks; lasting mobility support across 3–6 months.",
    faqs: [
      {
        question: "Is it safe for patients with gastric ulcers who cannot take painkillers?",
        answer:
          "Yes—oral homeopathic dilutions bypass gastric prostaglandin irritation entirely.",
      },
      {
        question: "Does cold weather worsen joint pain?",
        answer:
          "Barometric pressure drops commonly tighten synovial capsules, which constitutional remedies address specifically.",
      },
      {
        question: "Should I avoid all walking when knees feel stiff?",
        answer:
          "Gentle flat walking and cycling lubricate cartilage—avoid only high-impact jumping during flares.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },
  {
    slug: "juvenile-immunity-focus",
    name: "Juvenile Immunity & Focus",
    letter: "J",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Immunity, Pediatric & Urology",
    shortSummary:
      "Supportive pediatric & teen constitutional care nurturing daytime focus, restful sleep, exam-stress calm, and steady immunity without stimulants.",
    commonSymptoms: [
      "Restless classroom distraction, nervous fidgeting, or exam-performance anxiety",
      "Afternoon energy slumps paired with picky eating or frequent headaches",
      "Frequent seasonal throat/nasal colds interrupting school attendance",
      "Difficulty winding down smoothly after evening homework",
    ],
    homeopathicPerspective:
      "Assesses the child's individual temperament, sensory sensitivities, sleep fears, and immune patterns gently—supporting calm emotional focus and steady stamina without chemical stimulants.",
    integrativeSupportNote:
      "Complements pediatric behavioral counseling, educational support, vision/hearing checks, and iron/ferritin/thyroid screening.",
    lifestyleAndNutrition: [
      "Replace sugary morning cereals and colas with protein-rich eggs, nuts, oats, or pulses.",
      "Ensure daily 45 minutes of outdoor physical play to burn restless energy naturally.",
      "Establish predictable screen-free homework and bedtime routines.",
      "Check vision, hearing, ferritin, and vitamin D if focus declines suddenly.",
    ],
    estimatedTimeline:
      "Sleep and emotional steadiness often show in 4–6 weeks; sustained immune and focus balance across 3–6 months.",
    faqs: [
      {
        question: "Are remedies sedating or dulling for school children?",
        answer:
          "No—homeopathic dilutions never sedate or blunt curiosity and alertness.",
      },
      {
        question: "Can it accompany behavioral therapy or tutoring?",
        answer:
          "Yes, supportive constitutional care pairs smoothly with educational and psychological guidance.",
      },
      {
        question: "Do sugary snacks affect kids' focus?",
        answer:
          "Rapid blood-sugar swings frequently worsen restlessness, making whole-protein breakfasts vital.",
      },
    ],
    imageUrl: MEDIA_ASSETS.pediatricCare.src,
    imageAlt: MEDIA_ASSETS.pediatricCare.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // K
  // =========================================================================
  {
    slug: "kidney-stones-support",
    name: "Kidney Stones (Renal Calculi) & Renal Supportive Care",
    letter: "K",
    pillar: "Chronic Care",
    careType: "Integrative Supportive Care",
    category: "Immunity, Pediatric & Urology",
    shortSummary:
      "Supportive urological care complementing hydration to ease mild flank discomfort and help lower recurrence of small (<5mm) kidney stones alongside ultrasound monitoring.",
    commonSymptoms: [
      "Dull intermittent flank ache or lower-back soreness radiating toward the groin",
      "Mild urinary burning or sandy sediment in urine",
      "History of recurrent small calcium-oxalate or uric-acid calculi on ultrasound",
      "Low daily water intake or hot-weather dehydration triggers",
    ],
    homeopathicPerspective:
      "Addresses constitutional tendency toward crystal formation alongside acute flank discomfort and urinary sediment—pairing cleanly with hydration therapy.",
    integrativeSupportNote:
      "UROLOGY EMERGENCY BOUNDARY: Large stones (>6–7mm), complete urinary blockage, intractable vomiting, severe colic, or fever/chills require IMMEDIATE emergency urological surgery/stenting. Homeopathy supports small (<5mm) uncomplicated calculi and recurrence prevention.",
    lifestyleAndNutrition: [
      "Drink 2.5–3.5 liters of fluids daily so urine stays pale straw-colored.",
      "Squeeze fresh lemon into water (natural urinary citrate inhibits calcium-oxalate crystals).",
      "Moderate excessive dietary sodium, concentrated spinach/beet oxalates, and excess animal protein.",
      "Follow serial KUB ultrasounds and serum creatinine as advised by your urologist.",
    ],
    estimatedTimeline:
      "Flank comfort often eases in 2–4 weeks; ultrasound stone review at 6–12 weeks.",
    faqs: [
      {
        question: "Can homeopathy break every size of kidney stone?",
        answer:
          "Small (<5mm) smooth stones often pass with hydration and supportive remedies, while large or obstructing stones require urological procedures like lithotripsy or ureteroscopy.",
      },
      {
        question: "Should I cut all dietary calcium if I have calcium-oxalate stones?",
        answer:
          "No—normal dietary calcium actually binds oxalates inside the gut; cutting calcium completely can worsen stone risk.",
      },
      {
        question: "What stone symptoms are an emergency?",
        answer:
          "High fever with shivering, inability to pass urine, or relentless pain with vomiting requires immediate ER care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.kidneyLiver.src,
    imageAlt: MEDIA_ASSETS.kidneyLiver.alt,
    testimonialCategory: "Allergies",
  },
  {
    slug: "knee-osteoarthritis",
    name: "Knee Osteoarthritis",
    letter: "K",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Joints, Spine & Pain",
    shortSummary:
      "Compassionate mobility-preserving care easing knee stiffness, stair-climbing pain, and synovial flares in aging joints without chronic gastric painkillers.",
    commonSymptoms: [
      "Knee stiffness when standing up from sofas or descending stairs",
      "Grinding sensation (crepitus) and deep aching after prolonged walking",
      "Cold/monsoon flare sensitivity around the patella and medial joint line",
      "Gradual fear of walking outdoors due to joint discomfort",
    ],
    homeopathicPerspective:
      "While worn cartilage space remains structural, reducing synovial inflammation, periarticular tenderness, and stiffness helps preserve daily walking freedom without chronic NSAID damage.",
    integrativeSupportNote:
      "Works alongside quadriceps physical therapy, weight offloading, and supportive footwear. Severe bone-on-bone deformity unresponsive to conservative care is discussed honestly regarding orthopedic options.",
    lifestyleAndNutrition: [
      "Strengthen quadriceps and hip abductors daily with straight-leg raises and wall sits.",
      "Choose low-impact cycling or swimming rather than stair-running or squatting.",
      "Maintain even modest weight reduction to reduce 4x knee joint load per step.",
      "Keep vitamin D3, calcium, and daily protein optimal for muscle scaffolding.",
    ],
    estimatedTimeline:
      "Stiffness and stair pain often ease within 4–8 weeks; mobility support across 4–9 months.",
    faqs: [
      {
        question: "Can homeopathy regrow completely vanished Grade 4 knee cartilage?",
        answer:
          "No—end-stage Grade 4 bone-on-bone deformity cannot regenerate cartilage mechanically, though pain, swelling, and comfort in Grade 1–3 osteoarthritis often improve meaningfully.",
      },
      {
        question: "Can I use knee sleeves or walking sticks alongside care?",
        answer:
          "Yes, supportive bracing during long walks helps protect joints while muscles strengthen.",
      },
      {
        question: "Is warm or cold compress better?",
        answer:
          "Warm compresses ease morning stiffness; brief ice helps if the knee feels noticeably warm and swollen after walking.",
      },
    ],
    imageUrl: MEDIA_ASSETS.jointOrtho.src,
    imageAlt: MEDIA_ASSETS.jointOrtho.alt,
    testimonialCategory: "Migraine",
  },

  // =========================================================================
  // L
  // =========================================================================
  {
    slug: "leucorrhea",
    name: "Leucorrhea & Pelvic Health",
    letter: "L",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Confidential women's constitutional care restoring vaginal microbiome balance, easing chronic pelvic drag, and curbing recurring discharge without harsh washes.",
    commonSymptoms: [
      "Persistent thick, watery, or irritating vaginal discharge outside normal mid-cycle mucus",
      "Localized itching, soreness, or lower-back dragging tiredness",
      "Recurring episodes following antibiotics, stress, or tight synthetic clothing",
      "Pelvic fatigue around menstrual onset",
    ],
    homeopathicPerspective:
      "Evaluates discharge color, irritation, timing across the menstrual cycle, and constitutional vitality—supporting local mucosal immunity naturally without irritating douches.",
    integrativeSupportNote:
      "Foul-smelling greenish discharge, fever, pelvic pain, or bleeding after intercourse warrants clinical swab testing and gynecological screening.",
    lifestyleAndNutrition: [
      "Wear breathable 100% cotton underwear and avoid scented vaginal washes or douching.",
      "Include probiotic fermented foods like plain curd to support healthy lactobacilli.",
      "Check fasting glucose and iron levels if recurrences persist.",
      "Maintain gentle front-to-back hygiene with plain lukewarm water only.",
    ],
    estimatedTimeline:
      "Discharge comfort often settles in 3–5 weeks; constitutional mucosal balance over 2–4 months.",
    faqs: [
      {
        question: "Is all vaginal discharge abnormal?",
        answer:
          "No—clear elastic discharge mid-cycle is healthy physiological mucus; homeopathy treats irritating, excessive, or energy-draining leucorrhea.",
      },
      {
        question: "Do scented intimate soaps help?",
        answer:
          "They often disrupt protective vaginal pH and worsen irritation—plain water is best.",
      },
      {
        question: "Can anemia worsen leucorrhea fatigue?",
        answer:
          "Yes, screening hemoglobin and iron alongside constitutional care supports full recovery.",
      },
    ],
    imageUrl: MEDIA_ASSETS.womensHormonal.src,
    imageAlt: MEDIA_ASSETS.womensHormonal.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "lipoma",
    name: "Lipoma & Benign Growths",
    letter: "L",
    pillar: "Skin & Hair",
    careType: "Constitutional Treatment",
    category: "Dermatology & Hair",
    shortSummary:
      "Constitutional metabolic care aiming to stabilize benign soft fatty nodules and curb multiple new subcutaneous lipomas without repeated minor excisions.",
    commonSymptoms: [
      "Soft, painless, rubbery movable lumps beneath the skin on forearms, trunk, or neck",
      "Gradual tendency to develop multiple scattered benign fatty nodules",
      "Mild localized aching if a nodule presses near a superficial nerve",
      "Cosmetic or recurrence worry after prior surgical removals",
    ],
    homeopathicPerspective:
      "Views familial multiple lipomatosis as a sycotic metabolic-lipid tendency; constitutional remedies target cellular lipid metabolism gently to help arrest new nodule growth and soften smaller lesions.",
    integrativeSupportNote:
      "DIAGNOSTIC SAFEGUARD: Any rapidly enlarging, rock-hard, fixed, or ulcerating lump must undergo ultrasound/biopsy to rule out malignancy before conservative observation.",
    lifestyleAndNutrition: [
      "Maintain balanced liver-lipid health by cutting trans fats and excess refined sugars.",
      "Support lean muscle mass with regular resistance and aerobic exercise.",
      "Track size measurements of key nodules every 3 months with clean calipers/photos.",
      "Avoid forceful squeezing or massaging of subcutaneous lumps.",
    ],
    estimatedTimeline:
      "Arrest of new nodule appearance reviewed at 3–4 months; gradual size changes evaluated over 6–12 months.",
    faqs: [
      {
        question: "Do all lipomas disappear completely?",
        answer:
          "Small soft lipomas may shrink or soften gradually, while very large mature encapsulated lipomas may stabilize in size—surgery remains an option for cosmetically bothersome large lesions.",
      },
      {
        question: "How do I know a lump is truly a benign lipoma?",
        answer:
          "Soft-tissue ultrasound and physician palpation confirm typical lipoma features cleanly.",
      },
      {
        question: "Can constitutional care stop new lipomas from appearing?",
        answer:
          "Preventing multiple new nodules from erupting is one of the core goals of constitutional lipomatosis care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.immunityVitality.src,
    imageAlt: MEDIA_ASSETS.immunityVitality.alt,
    testimonialCategory: "Skin & Psoriasis",
  },
  {
    slug: "liver-cirrhosis-support",
    name: "Liver Cirrhosis Supportive Care",
    letter: "L",
    pillar: "Critical & Supportive Care",
    careType: "Integrative Supportive Care",
    category: "Critical & Supportive Care",
    shortSummary:
      "Gentle palliative & constitutional supportive care easing digestive fullness, itching, sleep fatigue, and emotional strain strictly alongside hepatology management.",
    commonSymptoms: [
      "Chronic fatigue, abdominal bloating, early satiety, and sluggish digestion",
      "Biliary skin itching, sleep-wake inversion, or mild ankle heaviness",
      "Nutritional muscle-loss risk (sarcopenia) needing careful protein guidance",
      "Emotional stress while managing long-term chronic liver surveillance",
    ],
    homeopathicPerspective:
      "Offers high-dilution constitutional support targeting nausea, pruritus, sleep disturbance, and digestive comfort—explicitly avoiding hepatotoxic crude herbal concoctions.",
    integrativeSupportNote:
      "CRITICAL HEPATOLOGY CARE: Cirrhosis requires lifelong hepatologist supervision, variceal screening, salt/fluid balance, and lactulose/diuretic compliance. Vomiting blood, black tarry stools, confusion (encephalopathy), or sudden fever with ascites are life-threatening emergencies.",
    lifestyleAndNutrition: [
      "Absolute lifelong alcohol cessation and strict avoidance of unvetted crude herbal supplements or NSAIDs.",
      "Follow hepatologist-guided adequate protein plus late-evening light snack to prevent muscle wasting.",
      "Restrict sodium carefully if ascites or ankle edema is present.",
      "Maintain scheduled MELD/Child-Pugh labs, ultrasound surveillance, and specialist follow-ups.",
    ],
    estimatedTimeline:
      "Digestive comfort and sleep hygiene are reviewed gently month-by-month under hepatology co-management.",
    faqs: [
      {
        question: "Can homeopathy reverse advanced liver scarring (cirrhosis)?",
        answer:
          "No—established bridging cirrhosis scarring cannot be erased by homeopathy. Care focuses honestly on gentle symptom comfort, pruritus, sleep, and supportive vitality alongside your hepatologist.",
      },
      {
        question: "Why avoid random crude herbal powders in liver cirrhosis?",
        answer:
          "Unregulated concentrated herbal extracts can trigger severe liver injury, whereas regulated high-dilution homeopathic preparations contain negligible chemical load.",
      },
      {
        question: "What symptoms require immediate emergency hospitalization?",
        answer:
          "Drowsiness/confusion, blood vomiting, black stools, or sudden abdominal pain with fever require emergency hospital care.",
      },
    ],
    imageUrl: MEDIA_ASSETS.oncologyCompassion.src,
    imageAlt: MEDIA_ASSETS.oncologyCompassion.alt,
    testimonialCategory: "Allergies",
  },

  // =========================================================================
  // M
  // =========================================================================
  {
    slug: "migraine",
    name: "Migraine & Chronic Headaches",
    letter: "M",
    pillar: "Chronic Care",
    careType: "Constitutional Treatment",
    category: "Neurology, Mind & Sleep",
    shortSummary:
      "Root-cause constitutional relief targeting throbbing one-sided migraines, aura, photophobia, and gastric nausea without rebound painkiller headaches.",
    commonSymptoms: [
      "Pulsating one-sided or temple headache lasting 4 to 72 hours",
      "Visual zig-zag aura, light/sound sensitivity, and nausea or vomiting",
      "Attacks triggered by sun glare, skipped meals, hormonal shifts, or screen strain",
      "Medication-overuse headaches from frequent painkiller tablets",
    ],
    homeopathicPerspective:
      "Maps exact laterality (right vs. left), thermal comfort, gastric triggers, and visual aura to quiet trigeminovascular hypersensitivity naturally—breaking the frequency cycle.",
    integrativeSupportNote:
      "Safe alongside preventive neurology prescriptions. Sudden 'thunderclap' worst headache of life, fever/stiff neck, or focal weakness requires immediate emergency neuroimaging.",
    lifestyleAndNutrition: [
      "Eat steady meals on time and hydrate early; fasting commonly triggers vascular spasms.",
      "Wear polarized UV eyewear outdoors and enable blue-light filters on screens.",
      "Identify personal triggers (aged cheese, MSG, dehydration, irregular weekend sleep).",
      "Rest in a cool quiet dark room at early aura onset.",
    ],
    estimatedTimeline:
      "Attack severity and frequency often drop within 4–8 weeks; long-term freedom consolidates across 4–6 months.",
    faqs: [
      {
        question: "Can remedies stop an acute migraine already starting?",
        answer:
          "Alongside constitutional prevention, acute homeopathic remedies taken at early aura/onset often blunt attack intensity.",
      },
      {
        question: "Why do daily painkillers sometimes worsen migraines?",
        answer:
          "Frequent triptan or analgesic use causes medication-overuse rebound headaches.",
      },
      {
        question: "Can menstrual migraines improve?",
        answer:
          "Yes—mapping pre-menstrual endocrine rhythms alongside headache patterns gives strong sustained relief.",
      },
    ],
    imageUrl: MEDIA_ASSETS.neuroMigraine.src,
    imageAlt: MEDIA_ASSETS.neuroMigraine.alt,
    testimonialCategory: "Migraine",
    featured: true,
  },
  {
    slug: "menopause-hormonal-transition",
    name: "Menopause & Hormonal Transition",
    letter: "M",
    pillar: "Women & Child",
    careType: "Constitutional Treatment",
    category: "Women's Health & Endocrine",
    shortSummary:
      "Hormone-free constitutional support calming hot flashes, night sweats, mood swings, sleep disruption, and joint aching during perimenopause and menopause.",
    commonSymptoms: [
      "Sudden upper-body heat waves, facial flushing, and drenching night sweats",
      "3 AM awakenings, irritability, anxiety, or emotional sensitivity",
      "Vaginal dryness, urinary urgency, or shifting joint stiffness",
      "Sluggish central weight redistribution and metabolic fatigue",
    ],
    homeopathicPerspective:
      "Addresses hypothalamic thermoregulatory instability and emotional transition naturally—offering welcome non-hormonal relief especially for women avoiding synthetic hormone replacement.",
    integrativeSupportNote:
      "Compatible with bone-density DEXA screening, calcium/vitamin D, and gynecology checkups. Any unexpected bleeding occurring 12 months after final menses requires urgent gynecological assessment.",
    lifestyleAndNutrition: [
      "Practice twice-weekly strength training and brisk walking to preserve bone density and muscle mass.",
      "Include phytoestrogen-rich whole flaxseeds, soy foods (if appropriate), calcium, and magnesium.",
      "Dress in breathable layered cottons and avoid spicy late-night meals or excess wine.",
      "Protect restorative sleep hygiene and stress-relief breathwork.",
    ],
    estimatedTimeline:
      "Hot flash intensity and night sweats often ease in 3–6 weeks; smoother transition over 3–6 months.",
    faqs: [
      {
        question: "Is it safe if I cannot take estrogen HRT due to medical history?",
        answer:
          "Yes—constitutional remedies contain zero exogenous estrogen or progestin hormones.",
      },
      {
        question: "Can it improve menopausal insomnia and mood?",
        answer:
          "Yes—calming nocturnal hot flashes and autonomic restlessness restores deeper sleep and mood steadiness.",
      },
      {
        question: "Does it protect against osteoporosis alone?",
        answer:
          "Weight-bearing exercise, adequate protein, calcium, and vitamin D remain essential pillars alongside homeopathy.",
      },
    ],
    imageUrl: MEDIA_ASSETS.herbalRestTea.src,
    imageAlt: MEDIA_ASSETS.herbalRestTea.alt,
    testimonialCategory: "PCOD & Hormonal",
  },
  {
    slug: "muscle-cramps-fatigue",
    name: "Muscle Cramps & Neuromuscular Fatigue",
    letter: "M",
    pillar: "Growth, Weight & Sports",
    careType: "Metabolic & Performance Program",
    category: "Growth, Weight & Athletes",
    shortSummary:
      "Gentle non-sedating neuromuscular recovery easing nocturnal calf spasms, post-workout lactic tightness, and exertional muscle exhaustion.",
    commonSymptoms: [
      "Painful nighttime calf, hamstring, or foot-arch cramps interrupting sleep",
      "Heavy quivering muscles and prolonged soreness after endurance sessions or long standing",
      "Recurrent hamstring or lumbar tightness during humid heat training",
      "Neuromuscular sluggishness despite rest days",
    ],
    homeopathicPerspective:
      "Matches constitutional and targeted acute remedies (such as gentle mineral tissue salts and neuromuscular dilutions) to spastic cramping, lactic buildup, and post-exertion exhaustion.",
    integrativeSupportNote:
      "Pairs cleanly with hydration/electrolyte balance and serum magnesium, potassium, B12, and vitamin D checks. Persistent one-sided calf swelling with redness requires urgent Doppler screening for DVT.",
    lifestyleAndNutrition: [
      "Replenish sodium, potassium, and magnesium appropriately around heavy sweat sessions.",
      "Perform gentle pre-sleep calf and hamstring stretches if nocturnal cramps occur.",
      "Verify serum electrolytes, ferritin, B12, and thyroid status if fatigue persists.",
      "Progress training intensity gradually with scheduled recovery sleep.",
    ],
    estimatedTimeline:
      "Nocturnal cramp frequency often drops within 2–4 weeks; neuromuscular stamina builds over 6–10 weeks.",
    faqs: [
      {
        question: "Are remedies safe for competitive athletes subject to drug testing?",
        answer:
          "Yes—100% dope-free classical dilutions contain zero banned stimulants or prohibited substances.",
      },
      {
        question: "Could leg cramps come from varicose veins or B12 deficiency?",
        answer:
          "Yes, which is why we screen vascular symptoms, B12, and hydration during intake.",
      },
      {
        question: "Does stretching before bed help?",
        answer:
          "Gentle 60-second calf wall stretches before sleep noticeably reduce nocturnal cramp triggers.",
      },
    ],
    imageUrl: MEDIA_ASSETS.sportsRunner.src,
    imageAlt: MEDIA_ASSETS.sportsRunner.alt,
    testimonialCategory: "Migraine",
  },
];
