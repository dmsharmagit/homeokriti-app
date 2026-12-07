/**
 * Homeokriti Clinical Platform — A–Z Disease & Integrative Care Type Definitions
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { TestimonialCategory } from "@/data/testimonials";

export const ALPHABET_LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
] as const;

export type AlphabetLetter = (typeof ALPHABET_LETTERS)[number];

export type DiseasePillar =
  | "Critical & Supportive Care"
  | "Growth, Weight & Sports"
  | "Chronic Care"
  | "Skin & Hair"
  | "Women & Child";

export type CareType =
  | "Constitutional Treatment"
  | "Integrative Supportive Care"
  | "Metabolic & Performance Program";

export type DiseaseCategory =
  | "Critical & Supportive Care"
  | "Growth, Weight & Athletes"
  | "Dermatology & Hair"
  | "Respiratory & ENT"
  | "Women's Health & Endocrine"
  | "Digestive & Metabolic"
  | "Joints, Spine & Pain"
  | "Neurology, Mind & Sleep"
  | "Immunity, Pediatric & Urology";

export interface DiseaseFaq {
  question: string;
  answer: string;
}

export interface DiseaseCondition {
  slug: string;
  name: string;
  letter: AlphabetLetter;
  pillar: DiseasePillar;
  careType: CareType;
  category: DiseaseCategory;
  shortSummary: string;
  commonSymptoms: string[];
  homeopathicPerspective: string;
  integrativeSupportNote: string;
  lifestyleAndNutrition: string[];
  estimatedTimeline: string;
  faqs: DiseaseFaq[];
  imageUrl: string;
  imageAlt: string;
  testimonialCategory: Exclude<TestimonialCategory, "All Stories">;
  featured?: boolean;
}

export function badgeVariantForCareType(
  careType: CareType,
): "gold" | "accent" | "success" {
  if (careType === "Integrative Supportive Care") return "gold";
  if (careType === "Metabolic & Performance Program") return "accent";
  return "success";
}
