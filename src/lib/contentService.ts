/**
 * Homeokriti Clinical Platform — Unified Sanity.io & Fallback Content Service
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Server-side data-fetching layer combining Sanity.io GROQ queries (cached with
 * Next.js 16 `'use cache'`, `cacheLife`, and `cacheTag` for On-Demand ISR) with
 * seamless automatic fallback to the built-in 73-condition A–Z registry in
 * `src/data/diseases.ts` and `src/data/testimonials.ts` whenever Sanity env vars
 * are empty, unconfigured, or temporarily unreachable.
 */
import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import {
  ALPHABET_LETTERS,
  DISEASE_CATEGORIES,
  DISEASE_PILLARS,
  DISEASES,
  computeRelatedDiseases,
  getDiseaseBySlug as getFallbackDiseaseBySlug,
  type AlphabetLetter,
  type CareType,
  type DiseaseCategory,
  type DiseaseCondition,
  type DiseaseFaq,
  type DiseasePillar,
} from "@/data/diseases";
import { CLINICAL_IMAGE_FALLBACK, PATIENT_AVATARS } from "@/data/mediaAssets";
import {
  PATIENT_STORIES,
  computeFeaturedTestimonialForDisease,
  type PatientTestimonial,
  type ShowcaseTestimonialCategory,
  type TestimonialCategory,
} from "@/data/testimonials";
import {
  DEFAULT_HOME_PAGE,
  formatPhoneDisplayFromDigits,
  getDefaultSiteSettings,
  normalizeWhatsAppDigits,
  type HomePageData,
  type SiteSettingsData,
} from "@/data/siteContent";
import { resolveBrandLogoSrc } from "@/lib/brandLogo";
import {
  getSanityServerClient,
  isSanityConfigured,
  resolveSanityImageUrl,
  type SanityImageSource,
} from "@/lib/sanity";

export {
  DEFAULT_HOME_PAGE,
  getDefaultSiteSettings,
  type HomePageData,
  type SiteSettingsData,
};

const DISEASE_PROJECTION = `{
  _id,
  name,
  "slug": slug.current,
  letter,
  pillar,
  careType,
  category,
  shortSummary,
  commonSymptoms,
  homeopathicPerspective,
  integrativeSupportNote,
  lifestyleAndNutrition,
  estimatedTimeline,
  faqs[]{ question, answer },
  mainImage{ ..., asset->{ _id, url } },
  testimonialCategory,
  featured
}`;

const ALL_DISEASES_QUERY = defineQuery(
  `*[_type == "disease" && defined(slug.current)] | order(name asc) ${DISEASE_PROJECTION}`,
);

const DISEASE_BY_SLUG_QUERY = defineQuery(
  `*[_type == "disease" && slug.current == $slug][0] ${DISEASE_PROJECTION}`,
);

const ALL_TESTIMONIALS_QUERY = defineQuery(
  `*[_type == "testimonial"] | order(featuredSpotlight desc, _createdAt desc) {
    _id,
    diseaseCategory,
    category,
    showcaseCategory,
    patientInitials,
    initials,
    ageGroup,
    patientLabel,
    treatmentDuration,
    durationPill,
    milestonePill,
    rating,
    story,
    outcomeSummary,
    privacyPortrait{ ..., asset->{ _id, url } },
    featuredSpotlight
  }`,
);

const SITE_SETTINGS_QUERY = defineQuery(
  `*[_type == "siteSettings"] | order(_id == "siteSettings" desc, _updatedAt desc)[0] {
    _id,
    clinicName,
    logo{ ..., asset->{ _id, url } },
    doctorName,
    doctorQualification,
    doctorPortrait{ ..., asset->{ _id, url } },
    clinicAddress,
    whatsappNumber,
    upiId,
    onlineConsultationFee
  }`,
);

const HOME_PAGE_QUERY = defineQuery(
  `*[_type == "homePage"] | order(_id == "homePage" desc, _updatedAt desc)[0] {
    _id,
    heroBadge,
    heroHeadline,
    heroSubheadline,
    heroImage{ ..., asset->{ _id, url } },
    aboutTitle,
    aboutStory,
    ctaHeadline,
    ctaSubtext
  }`,
);

interface RawSanityFaq {
  question?: string | null;
  answer?: string | null;
}

interface RawSanityImage {
  alt?: string | null;
  isBlurred?: boolean | null;
  asset?: { _id?: string | null; url?: string | null } | { _ref?: string } | null;
  crop?: Record<string, unknown> | null;
  hotspot?: Record<string, unknown> | null;
}

interface RawSanityDisease {
  _id?: string;
  name?: string | null;
  slug?: string | null;
  letter?: string | null;
  pillar?: string | null;
  careType?: string | null;
  category?: string | null;
  shortSummary?: string | null;
  commonSymptoms?: (string | null)[] | null;
  homeopathicPerspective?: string | null;
  integrativeSupportNote?: string | null;
  lifestyleAndNutrition?: (string | null)[] | null;
  estimatedTimeline?: string | null;
  faqs?: RawSanityFaq[] | null;
  mainImage?: RawSanityImage | null;
  testimonialCategory?: string | null;
  featured?: boolean | null;
}

interface RawSanityTestimonial {
  _id?: string;
  diseaseCategory?: string | null;
  category?: string | null;
  showcaseCategory?: string | null;
  patientInitials?: string | null;
  initials?: string | null;
  ageGroup?: string | null;
  patientLabel?: string | null;
  treatmentDuration?: string | null;
  durationPill?: string | null;
  milestonePill?: string | null;
  rating?: number | null;
  story?: string | null;
  outcomeSummary?: string | null;
  privacyPortrait?: RawSanityImage | null;
  featuredSpotlight?: boolean | null;
}

interface RawSanitySiteSettings {
  _id?: string;
  clinicName?: string | null;
  logo?: RawSanityImage | null;
  doctorName?: string | null;
  doctorQualification?: string | null;
  doctorPortrait?: RawSanityImage | null;
  clinicAddress?: string | null;
  whatsappNumber?: string | null;
  upiId?: string | null;
  onlineConsultationFee?: number | null;
}

interface RawSanityHomePage {
  _id?: string;
  heroBadge?: string | null;
  heroHeadline?: string | null;
  heroSubheadline?: string | null;
  heroImage?: RawSanityImage | null;
  aboutTitle?: string | null;
  aboutStory?: string | null;
  ctaHeadline?: string | null;
  ctaSubtext?: string | null;
}

const VALID_CARE_TYPES: readonly CareType[] = [
  "Constitutional Treatment",
  "Integrative Supportive Care",
  "Metabolic & Performance Program",
];

const VALID_TESTIMONIAL_CATEGORIES: readonly Exclude<
  TestimonialCategory,
  "All Stories"
>[] = [
  "Skin & Psoriasis",
  "PCOD & Hormonal",
  "Critical & Metabolic",
  "Migraine & Neuro",
  "Hair & Growth",
  "Migraine",
  "Hair Fall",
  "Allergies",
];

const VALID_SHOWCASE_CATEGORIES: readonly Exclude<
  ShowcaseTestimonialCategory,
  "All Stories"
>[] = [
  "Skin & Psoriasis",
  "PCOD & Hormonal",
  "Critical & Metabolic",
  "Migraine & Neuro",
  "Hair & Growth",
];

function normalizeLetter(rawLetter: string | null | undefined, name: string): AlphabetLetter {
  const candidate = (rawLetter?.trim() || name.trim().charAt(0)).toUpperCase();
  if ((ALPHABET_LETTERS as readonly string[]).includes(candidate)) {
    return candidate as AlphabetLetter;
  }
  return "A";
}

function normalizePillar(rawPillar: string | null | undefined): DiseasePillar {
  const trimmed = rawPillar?.trim() ?? "";
  if ((DISEASE_PILLARS as readonly string[]).includes(trimmed)) {
    return trimmed as DiseasePillar;
  }
  return "Chronic Care";
}

function normalizeCareType(
  rawCareType: string | null | undefined,
  pillar: DiseasePillar,
): CareType {
  const trimmed = rawCareType?.trim() ?? "";
  if ((VALID_CARE_TYPES as readonly string[]).includes(trimmed)) {
    return trimmed as CareType;
  }
  if (pillar === "Critical & Supportive Care") {
    return "Integrative Supportive Care";
  }
  if (pillar === "Growth, Weight & Sports") {
    return "Metabolic & Performance Program";
  }
  return "Constitutional Treatment";
}

function inferCategoryForPillar(pillar: DiseasePillar): DiseaseCategory {
  switch (pillar) {
    case "Critical & Supportive Care":
      return "Critical & Supportive Care";
    case "Growth, Weight & Sports":
      return "Growth, Weight & Athletes";
    case "Skin & Hair":
      return "Dermatology & Hair";
    case "Women & Child":
      return "Women's Health & Endocrine";
    case "Chronic Care":
    default:
      return "Respiratory & ENT";
  }
}

function normalizeCategory(
  rawCategory: string | null | undefined,
  pillar: DiseasePillar,
): DiseaseCategory {
  const trimmed = rawCategory?.trim() ?? "";
  if ((DISEASE_CATEGORIES as readonly string[]).includes(trimmed)) {
    return trimmed as DiseaseCategory;
  }
  return inferCategoryForPillar(pillar);
}

function normalizeTestimonialCategory(
  rawCategory: string | null | undefined,
  pillar: DiseasePillar,
): Exclude<TestimonialCategory, "All Stories"> {
  const trimmed = rawCategory?.trim() ?? "";
  if ((VALID_TESTIMONIAL_CATEGORIES as readonly string[]).includes(trimmed)) {
    return trimmed as Exclude<TestimonialCategory, "All Stories">;
  }
  switch (pillar) {
    case "Critical & Supportive Care":
      return "Critical & Metabolic";
    case "Growth, Weight & Sports":
      return "Hair & Growth";
    case "Skin & Hair":
      return "Skin & Psoriasis";
    case "Women & Child":
      return "PCOD & Hormonal";
    case "Chronic Care":
    default:
      return "Migraine & Neuro";
  }
}

function mapTestimonialToShowcaseCategory(
  category: Exclude<TestimonialCategory, "All Stories">,
  explicitShowcase?: string | null,
): Exclude<ShowcaseTestimonialCategory, "All Stories"> {
  const trimmed = explicitShowcase?.trim() ?? "";
  if ((VALID_SHOWCASE_CATEGORIES as readonly string[]).includes(trimmed)) {
    return trimmed as Exclude<ShowcaseTestimonialCategory, "All Stories">;
  }
  if (category === "Migraine") return "Migraine & Neuro";
  if (category === "Hair Fall") return "Hair & Growth";
  if (category === "Allergies") return "Critical & Metabolic";
  return category;
}

function cleanStringArray(
  input: (string | null)[] | null | undefined,
  fallback: readonly string[],
): string[] {
  if (!Array.isArray(input)) return [...fallback];
  const filtered = input
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
  return filtered.length > 0 ? filtered : [...fallback];
}

function mapSanityDisease(raw: RawSanityDisease): DiseaseCondition | null {
  const slug = raw.slug?.trim();
  const name = raw.name?.trim();
  if (!slug || !name) return null;

  const fallbackMatch = getFallbackDiseaseBySlug(slug);
  const pillar = raw.pillar
    ? normalizePillar(raw.pillar)
    : (fallbackMatch?.pillar ?? "Chronic Care");
  const careType = raw.careType
    ? normalizeCareType(raw.careType, pillar)
    : (fallbackMatch?.careType ?? normalizeCareType(undefined, pillar));
  const category = raw.category
    ? normalizeCategory(raw.category, pillar)
    : (fallbackMatch?.category ?? inferCategoryForPillar(pillar));

  const mainImageUrl = resolveSanityImageUrl(
    raw.mainImage as SanityImageSource | null | undefined,
    { width: 1200, quality: 85 },
  );

  const faqs: DiseaseFaq[] = Array.isArray(raw.faqs)
    ? raw.faqs
        .map((faq) => ({
          question: faq?.question?.trim() ?? "",
          answer: faq?.answer?.trim() ?? "",
        }))
        .filter((faq) => Boolean(faq.question && faq.answer))
    : [];

  return {
    slug,
    name,
    letter: normalizeLetter(raw.letter, name),
    pillar,
    careType,
    category,
    shortSummary:
      raw.shortSummary?.trim() ||
      fallbackMatch?.shortSummary ||
      `${name} individualized constitutional and supportive homeopathic care.`,
    commonSymptoms: cleanStringArray(
      raw.commonSymptoms,
      fallbackMatch?.commonSymptoms ?? ["Recurring symptom sensitivity"],
    ),
    homeopathicPerspective:
      raw.homeopathicPerspective?.trim() ||
      fallbackMatch?.homeopathicPerspective ||
      "Constitutional prescribing maps thermal modalities, sleep patterns, and trigger susceptibilities.",
    integrativeSupportNote:
      raw.integrativeSupportNote?.trim() ||
      fallbackMatch?.integrativeSupportNote ||
      "Safely co-managed alongside ongoing specialist care without chemical interaction.",
    lifestyleAndNutrition: cleanStringArray(
      raw.lifestyleAndNutrition,
      fallbackMatch?.lifestyleAndNutrition ?? [
        "Maintain consistent hydration, restorative sleep, and 20-minute sublingual dosing intervals.",
      ],
    ),
    estimatedTimeline:
      raw.estimatedTimeline?.trim() ||
      fallbackMatch?.estimatedTimeline ||
      "4–8 weeks initial symptom calming; 3–6 months constitutional stabilization.",
    faqs: faqs.length > 0 ? faqs : (fallbackMatch?.faqs ?? []),
    imageUrl: mainImageUrl ?? fallbackMatch?.imageUrl ?? CLINICAL_IMAGE_FALLBACK,
    imageAlt:
      raw.mainImage?.alt?.trim() ||
      fallbackMatch?.imageAlt ||
      `${name} — Homeokriti classical homeopathy care`,
    testimonialCategory: raw.testimonialCategory
      ? normalizeTestimonialCategory(raw.testimonialCategory, pillar)
      : (fallbackMatch?.testimonialCategory ??
        normalizeTestimonialCategory(undefined, pillar)),
    featured:
      typeof raw.featured === "boolean"
        ? raw.featured
        : fallbackMatch?.featured,
  };
}

function mapSanityTestimonial(
  raw: RawSanityTestimonial,
): PatientTestimonial | null {
  const storyText = raw.story?.trim();
  if (!storyText) return null;

  const rawCategory = raw.diseaseCategory ?? raw.category;
  const category: Exclude<TestimonialCategory, "All Stories"> =
    (VALID_TESTIMONIAL_CATEGORIES as readonly string[]).includes(
      rawCategory?.trim() ?? "",
    )
      ? (rawCategory!.trim() as Exclude<TestimonialCategory, "All Stories">)
      : "Critical & Metabolic";

  const showcaseCategory = mapTestimonialToShowcaseCategory(
    category,
    raw.showcaseCategory,
  );
  const initials = (raw.patientInitials ?? raw.initials ?? "HK")
    .trim()
    .toUpperCase()
    .slice(0, 4);
  const dottedInitials =
    initials.length === 2 ? `${initials[0]}.${initials[1]}.` : initials;
  const ageGroup = raw.ageGroup?.trim();
  const patientLabel =
    raw.patientLabel?.trim() ||
    [
      dottedInitials,
      ageGroup ? `, ${ageGroup}` : "",
      ` • ${category}`,
    ].join("");

  const durationPill =
    raw.treatmentDuration?.trim() ||
    raw.durationPill?.trim() ||
    "4 Months Constitutional Care";
  const milestonePill =
    raw.milestonePill?.trim() || `${durationPill} • Steroid-Free`;

  const portraitUrl = resolveSanityImageUrl(
    raw.privacyPortrait as SanityImageSource | null | undefined,
    { width: 400, quality: 80 },
  );

  const numericRating =
    typeof raw.rating === "number" && Number.isFinite(raw.rating)
      ? Math.min(5, Math.max(1, Math.round(raw.rating)))
      : 5;

  return {
    id: raw._id?.trim() || `sanity-${initials.toLowerCase()}`,
    category,
    showcaseCategory,
    initials,
    patientLabel,
    durationPill,
    milestonePill,
    avatarSrc: portraitUrl ?? PATIENT_AVATARS.femaleYoung.src,
    avatarAlt:
      raw.privacyPortrait?.alt?.trim() ||
      "Blurred confidential portrait of a patient",
    rating: numericRating,
    story: storyText,
    outcomeSummary:
      raw.outcomeSummary?.trim() || "Sustained constitutional recovery milestone",
    featuredSpotlight: Boolean(raw.featuredSpotlight),
  };
}

async function fetchSanityDiseasesCached(): Promise<DiseaseCondition[] | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity-content", "diseases");

  const client = getSanityServerClient();
  if (!client) return null;

  try {
    const docs = await client.fetch<RawSanityDisease[]>(ALL_DISEASES_QUERY);
    if (!Array.isArray(docs) || docs.length === 0) {
      return null;
    }

    const mapped = docs
      .map(mapSanityDisease)
      .filter((item): item is DiseaseCondition => Boolean(item));
    return mapped.length > 0 ? mapped : null;
  } catch {
    return null;
  }
}

async function fetchSanityDiseaseBySlugCached(
  slug: string,
): Promise<DiseaseCondition | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity-content", "diseases", `disease-${slug}`);

  const client = getSanityServerClient();
  if (!client) return null;

  try {
    const doc = await client.fetch<RawSanityDisease | null>(
      DISEASE_BY_SLUG_QUERY,
      { slug },
    );
    if (!doc) return null;
    return mapSanityDisease(doc);
  } catch {
    return null;
  }
}

async function fetchSanityTestimonialsCached(): Promise<
  PatientTestimonial[] | null
> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity-content", "testimonials");

  const client = getSanityServerClient();
  if (!client) return null;

  try {
    const docs = await client.fetch<RawSanityTestimonial[]>(
      ALL_TESTIMONIALS_QUERY,
    );
    if (!Array.isArray(docs) || docs.length === 0) {
      return null;
    }

    const mapped = docs
      .map(mapSanityTestimonial)
      .filter((item): item is PatientTestimonial => Boolean(item));
    return mapped.length > 0 ? mapped : null;
  } catch {
    return null;
  }
}

async function fetchSanitySiteSettingsCached(): Promise<RawSanitySiteSettings | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity-content", "site-settings");

  const client = getSanityServerClient();
  if (!client) return null;

  try {
    const doc = await client.fetch<RawSanitySiteSettings | null>(
      SITE_SETTINGS_QUERY,
    );
    return doc && typeof doc === "object" ? doc : null;
  } catch {
    return null;
  }
}

async function fetchSanityHomePageCached(): Promise<RawSanityHomePage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity-content", "home-page");

  const client = getSanityServerClient();
  if (!client) return null;

  try {
    const doc = await client.fetch<RawSanityHomePage | null>(HOME_PAGE_QUERY);
    return doc && typeof doc === "object" ? doc : null;
  } catch {
    return null;
  }
}

function mapSanitySiteSettings(
  raw: RawSanitySiteSettings | null,
  localLogoFallback?: string,
): SiteSettingsData {
  const defaults = getDefaultSiteSettings();

  if (!raw) {
    return {
      ...defaults,
      logoUrl: localLogoFallback,
    };
  }

  const clinicName = raw.clinicName?.trim() || defaults.clinicName;
  const clinicLegalName =
    clinicName.toLowerCase() === "homeokriti"
      ? defaults.clinicLegalName
      : clinicName.includes("—") || clinicName.includes("–")
        ? clinicName
        : `${clinicName} — Classical & Integrative Homoeopathy Clinic`;

  const sanityLogoUrl = resolveSanityImageUrl(
    raw.logo as SanityImageSource | null | undefined,
    { width: 256, quality: 85 },
  );
  const doctorName = raw.doctorName?.trim() || defaults.doctorName;
  const doctorQualification =
    raw.doctorQualification?.trim() || defaults.doctorQualification;

  const sanityPortraitUrl = resolveSanityImageUrl(
    raw.doctorPortrait as SanityImageSource | null | undefined,
    { width: 1200, quality: 85 },
  );

  const customAddress = raw.clinicAddress?.trim();
  const clinicAddress = customAddress || defaults.clinicAddress;
  const clinicAddressShort = customAddress || defaults.clinicAddressShort;

  const rawWhatsApp = raw.whatsappNumber?.trim();
  const whatsappNumber = rawWhatsApp
    ? normalizeWhatsAppDigits(rawWhatsApp)
    : defaults.whatsappNumber;

  const upiId = raw.upiId?.trim() || defaults.upiId;
  const upiName =
    clinicName.toLowerCase() === "homeokriti"
      ? defaults.upiName
      : `${clinicName} Clinic`;

  const onlineConsultationFee =
    typeof raw.onlineConsultationFee === "number" &&
    Number.isFinite(raw.onlineConsultationFee) &&
    raw.onlineConsultationFee >= 0
      ? Math.round(raw.onlineConsultationFee)
      : defaults.onlineConsultationFee;

  return {
    clinicName,
    clinicLegalName,
    logoUrl: sanityLogoUrl ?? localLogoFallback,
    logoAlt: raw.logo?.alt?.trim() || clinicName,
    doctorName,
    doctorQualification,
    doctorPortraitUrl: sanityPortraitUrl ?? defaults.doctorPortraitUrl,
    doctorPortraitAlt:
      raw.doctorPortrait?.alt?.trim() ||
      `${doctorName}, ${doctorQualification}`,
    clinicAddress,
    clinicAddressShort,
    whatsappNumber,
    whatsAppHref: `https://wa.me/${whatsappNumber}`,
    phoneDisplay: formatPhoneDisplayFromDigits(whatsappNumber),
    upiId,
    upiName,
    onlineConsultationFee,
  };
}

function mapSanityHomePage(raw: RawSanityHomePage | null): HomePageData {
  if (!raw) {
    return DEFAULT_HOME_PAGE;
  }

  const sanityHeroImageUrl = resolveSanityImageUrl(
    raw.heroImage as SanityImageSource | null | undefined,
    { width: 1400, quality: 85 },
  );

  return {
    heroBadge: raw.heroBadge?.trim() || DEFAULT_HOME_PAGE.heroBadge,
    heroHeadline: raw.heroHeadline?.trim() || DEFAULT_HOME_PAGE.heroHeadline,
    heroSubheadline:
      raw.heroSubheadline?.trim() || DEFAULT_HOME_PAGE.heroSubheadline,
    heroImageUrl: sanityHeroImageUrl ?? DEFAULT_HOME_PAGE.heroImageUrl,
    heroImageAlt: raw.heroImage?.alt?.trim() || DEFAULT_HOME_PAGE.heroImageAlt,
    aboutTitle: raw.aboutTitle?.trim() || DEFAULT_HOME_PAGE.aboutTitle,
    aboutStory: raw.aboutStory?.trim() || DEFAULT_HOME_PAGE.aboutStory,
    ctaHeadline: raw.ctaHeadline?.trim() || DEFAULT_HOME_PAGE.ctaHeadline,
    ctaSubtext: raw.ctaSubtext?.trim() || DEFAULT_HOME_PAGE.ctaSubtext,
  };
}

/**
 * Fetches all A–Z diseases from Sanity when configured and merges any custom
 * or updated Sanity entries seamlessly with the built-in 73-condition fallback
 * registry so all A–Z routes remain intact.
 */
export async function getAllDiseases(): Promise<readonly DiseaseCondition[]> {
  if (!isSanityConfigured()) {
    return DISEASES;
  }

  const sanityDiseases = await fetchSanityDiseasesCached();
  if (!sanityDiseases || sanityDiseases.length === 0) {
    return DISEASES;
  }

  const sanityBySlug = new Map<string, DiseaseCondition>();
  for (const item of sanityDiseases) {
    sanityBySlug.set(item.slug, item);
  }

  const merged = DISEASES.map(
    (fallbackItem) => sanityBySlug.get(fallbackItem.slug) ?? fallbackItem,
  );
  const existingSlugs = new Set(DISEASES.map((d) => d.slug));
  const extraSanity = sanityDiseases.filter(
    (item) => !existingSlugs.has(item.slug),
  );

  return [...merged, ...extraSanity].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

/**
 * Resolves a single disease by slug from Sanity (when configured) with
 * automatic fallback to `src/data/diseases.ts`.
 */
export async function getDiseaseBySlug(
  slug: string,
): Promise<DiseaseCondition | undefined> {
  const normalized = slug.trim();
  if (!normalized) return undefined;

  if (isSanityConfigured()) {
    const sanityItem = await fetchSanityDiseaseBySlugCached(normalized);
    if (sanityItem) {
      return sanityItem;
    }
  }

  return getFallbackDiseaseBySlug(normalized);
}

/**
 * Resolves the homepage featured diseases from Sanity/fallback by slug list
 * or `featured` flag.
 */
export async function getFeaturedDiseases(
  preferredSlugs?: readonly string[],
): Promise<DiseaseCondition[]> {
  const all = await getAllDiseases();
  if (preferredSlugs && preferredSlugs.length > 0) {
    const bySlug = new Map(all.map((item) => [item.slug, item]));
    return preferredSlugs
      .map((slug) => bySlug.get(slug))
      .filter((item): item is DiseaseCondition => Boolean(item));
  }
  return all.filter((item) => item.featured);
}

/**
 * Computes related A–Z guides using the unified disease catalog.
 */
export async function getRelatedDiseases(
  current: DiseaseCondition,
  limit = 3,
): Promise<DiseaseCondition[]> {
  const all = await getAllDiseases();
  return computeRelatedDiseases(all, current, limit);
}

/**
 * Returns all disease slugs for `generateStaticParams()` and `sitemap.xml`.
 */
export async function getAllDiseaseSlugs(): Promise<string[]> {
  const all = await getAllDiseases();
  return all.map((disease) => disease.slug);
}

/**
 * Fetches patient testimonials from Sanity when configured, automatically
 * falling back to (and preserving category coverage from) `PATIENT_STORIES`.
 */
export async function getAllTestimonials(): Promise<
  readonly PatientTestimonial[]
> {
  if (!isSanityConfigured()) {
    return PATIENT_STORIES;
  }

  const sanityStories = await fetchSanityTestimonialsCached();
  if (!sanityStories || sanityStories.length === 0) {
    return PATIENT_STORIES;
  }

  const sanityIds = new Set(sanityStories.map((story) => story.id));
  const remainingFallback = PATIENT_STORIES.filter(
    (story) => !sanityIds.has(story.id),
  );
  return [...sanityStories, ...remainingFallback];
}

/**
 * Resolves the best-matched privacy-protected testimonial for a condition page.
 */
export async function getFeaturedTestimonialForDisease(
  disease: Pick<
    DiseaseCondition,
    "slug" | "pillar" | "category" | "testimonialCategory"
  >,
): Promise<PatientTestimonial> {
  const stories = await getAllTestimonials();
  return computeFeaturedTestimonialForDisease(stories, disease);
}

/**
 * Fetches global `siteSettings` singleton from Sanity when configured, falling
 * back automatically to static clinic defaults and `resolveBrandLogoSrc()` /
 * `BrandLogo` SVG when Sanity is empty or unconfigured.
 */
export async function getSiteSettings(): Promise<SiteSettingsData> {
  const localLogoFallback = resolveBrandLogoSrc();
  if (!isSanityConfigured()) {
    return mapSanitySiteSettings(null, localLogoFallback);
  }

  const rawSettings = await fetchSanitySiteSettingsCached();
  return mapSanitySiteSettings(rawSettings, localLogoFallback);
}

/**
 * Fetches the `homePage` singleton from Sanity when configured, falling back
 * automatically to static clinical copy and curated Unsplash assets.
 */
export async function getHomePage(): Promise<HomePageData> {
  if (!isSanityConfigured()) {
    return DEFAULT_HOME_PAGE;
  }

  const rawHome = await fetchSanityHomePageCached();
  return mapSanityHomePage(rawHome);
}

/**
 * Diagnostic helper reporting whether live Sanity CMS or local fallback is active.
 */
export async function getContentSourceStatus(): Promise<{
  sanityConfigured: boolean;
  diseasesSource: "sanity" | "fallback";
  testimonialsSource: "sanity" | "fallback";
  siteSettingsSource: "sanity" | "fallback";
  homePageSource: "sanity" | "fallback";
  diseaseCount: number;
  testimonialCount: number;
}> {
  const sanityConfigured = isSanityConfigured();
  const [
    sanityDiseases,
    sanityTestimonials,
    sanitySiteSettings,
    sanityHomePage,
    allDiseases,
    allTestimonials,
  ] = await Promise.all([
    sanityConfigured ? fetchSanityDiseasesCached() : Promise.resolve(null),
    sanityConfigured ? fetchSanityTestimonialsCached() : Promise.resolve(null),
    sanityConfigured ? fetchSanitySiteSettingsCached() : Promise.resolve(null),
    sanityConfigured ? fetchSanityHomePageCached() : Promise.resolve(null),
    getAllDiseases(),
    getAllTestimonials(),
  ]);

  return {
    sanityConfigured,
    diseasesSource:
      sanityDiseases && sanityDiseases.length > 0 ? "sanity" : "fallback",
    testimonialsSource:
      sanityTestimonials && sanityTestimonials.length > 0
        ? "sanity"
        : "fallback",
    siteSettingsSource: sanitySiteSettings ? "sanity" : "fallback",
    homePageSource: sanityHomePage ? "sanity" : "fallback",
    diseaseCount: allDiseases.length,
    testimonialCount: allTestimonials.length,
  };
}
