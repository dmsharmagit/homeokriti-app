/**
 * Homeokriti Clinical Platform — Complete 73-Condition A–Z Disease Registry
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Aggregates all 26 alphabets (A–Z) across 5 clinical care pillars:
 * Critical & Supportive Care, Growth, Weight & Sports, Chronic Care,
 * Skin & Hair, and Women & Child.
 */
import { CONDITIONS_A_TO_F } from "@/data/conditions/part-a-f";
import { CONDITIONS_G_TO_M } from "@/data/conditions/part-g-m";
import { CONDITIONS_N_TO_Z } from "@/data/conditions/part-n-z";
import {
  ALPHABET_LETTERS,
  type AlphabetLetter,
  type CareType,
  type DiseaseCategory,
  type DiseaseCondition,
  type DiseaseFaq,
  type DiseasePillar,
} from "@/data/diseaseTypes";

export {
  ALPHABET_LETTERS,
  type AlphabetLetter,
  type CareType,
  type DiseaseCategory,
  type DiseaseCondition,
  type DiseaseFaq,
  type DiseasePillar,
};

export const DISEASES: readonly DiseaseCondition[] = [
  ...CONDITIONS_A_TO_F,
  ...CONDITIONS_G_TO_M,
  ...CONDITIONS_N_TO_Z,
];

export const FEATURED_DISEASES: readonly DiseaseCondition[] = DISEASES.filter(
  (disease) => disease.featured,
);

export const DISEASE_PILLARS: readonly DiseasePillar[] = [
  "Critical & Supportive Care",
  "Growth, Weight & Sports",
  "Chronic Care",
  "Skin & Hair",
  "Women & Child",
];

export const DISEASE_CATEGORIES: readonly DiseaseCategory[] = [
  "Critical & Supportive Care",
  "Growth, Weight & Athletes",
  "Dermatology & Hair",
  "Respiratory & ENT",
  "Women's Health & Endocrine",
  "Digestive & Metabolic",
  "Joints, Spine & Pain",
  "Neurology, Mind & Sleep",
  "Immunity, Pediatric & Urology",
];

export function getDiseaseBySlug(slug: string): DiseaseCondition | undefined {
  return DISEASES.find((disease) => disease.slug === slug);
}

export function getDiseasesByLetter(letter: AlphabetLetter): DiseaseCondition[] {
  return DISEASES.filter((disease) => disease.letter === letter);
}

export function getDiseasesByPillar(pillar: DiseasePillar): DiseaseCondition[] {
  return DISEASES.filter((disease) => disease.pillar === pillar);
}

export function computeAvailableLetters(
  diseases: readonly DiseaseCondition[],
): AlphabetLetter[] {
  const letters = new Set<AlphabetLetter>();
  for (const disease of diseases) {
    letters.add(disease.letter);
  }
  return ALPHABET_LETTERS.filter((letter) => letters.has(letter));
}

export function getAvailableLetters(): AlphabetLetter[] {
  return computeAvailableLetters(DISEASES);
}

export function computeLetterCounts(
  diseases: readonly DiseaseCondition[],
): Record<AlphabetLetter, number> {
  const counts = {} as Record<AlphabetLetter, number>;
  for (const letter of ALPHABET_LETTERS) {
    counts[letter] = 0;
  }
  for (const disease of diseases) {
    counts[disease.letter] += 1;
  }
  return counts;
}

export function getLetterCounts(): Record<AlphabetLetter, number> {
  return computeLetterCounts(DISEASES);
}

export function computePillarCounts(
  diseases: readonly DiseaseCondition[],
): Record<DiseasePillar, number> {
  const counts = {} as Record<DiseasePillar, number>;
  for (const pillar of DISEASE_PILLARS) {
    counts[pillar] = 0;
  }
  for (const disease of diseases) {
    counts[disease.pillar] += 1;
  }
  return counts;
}

export function getPillarCounts(): Record<DiseasePillar, number> {
  return computePillarCounts(DISEASES);
}

export function computeRelatedDiseases(
  diseases: readonly DiseaseCondition[],
  current: DiseaseCondition,
  limit = 3,
): DiseaseCondition[] {
  const samePillar = diseases.filter(
    (item) => item.slug !== current.slug && item.pillar === current.pillar,
  );
  if (samePillar.length >= limit) {
    return samePillar.slice(0, limit);
  }
  const sameCategory = diseases.filter(
    (item) =>
      item.slug !== current.slug &&
      item.pillar !== current.pillar &&
      item.category === current.category,
  );
  const combined = [...samePillar, ...sameCategory];
  if (combined.length >= limit) {
    return combined.slice(0, limit);
  }
  const fallback = diseases.filter(
    (item) =>
      item.slug !== current.slug &&
      item.pillar !== current.pillar &&
      item.category !== current.category,
  );
  return [...combined, ...fallback].slice(0, limit);
}

export function getRelatedDiseases(
  current: DiseaseCondition,
  limit = 3,
): DiseaseCondition[] {
  return computeRelatedDiseases(DISEASES, current, limit);
}
