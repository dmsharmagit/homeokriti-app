/**
 * Homeokriti A–Z Treatments Directory — Interactive Client Filter & Grid
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  ClockIcon,
  FilterIcon,
  SearchIcon,
} from "@/components/icons";
import {
  ALL_FILTER_VALUE,
  ALL_PILLAR_VALUE,
  AlphabetFilter,
  Badge,
  Button,
  Card,
  Input,
  PillarFilter,
  Select,
  type SelectOption,
} from "@/components/ui";
import {
  ALPHABET_LETTERS,
  DISEASE_CATEGORIES,
  DISEASE_PILLARS,
  DISEASES,
  getAvailableLetters,
  getLetterCounts,
  getPillarCounts,
  type AlphabetLetter,
  type CareType,
  type DiseaseCondition,
  type DiseasePillar,
} from "@/data/diseases";
import styles from "./page.module.scss";

const ALL_CATEGORIES = "all";

function normalizeLetterParam(raw: string | null): string {
  if (!raw) return ALL_FILTER_VALUE;
  const upper = raw.trim().toUpperCase();
  return (ALPHABET_LETTERS as readonly string[]).includes(upper)
    ? upper
    : ALL_FILTER_VALUE;
}

function normalizePillarParam(raw: string | null): string {
  if (!raw) return ALL_PILLAR_VALUE;
  const trimmed = raw.trim();
  return (DISEASE_PILLARS as readonly string[]).includes(trimmed)
    ? trimmed
    : ALL_PILLAR_VALUE;
}

function getCareBadgeVariant(
  careType: CareType,
): "gold" | "accent" | "brand" {
  switch (careType) {
    case "Integrative Supportive Care":
      return "gold";
    case "Metabolic & Performance Program":
      return "accent";
    case "Constitutional Treatment":
    default:
      return "brand";
  }
}

export function TreatmentsDirectory() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedLetter = normalizeLetterParam(searchParams.get("letter"));
  const selectedPillar = normalizePillarParam(searchParams.get("pillar"));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);

  const availableLetters = useMemo(() => getAvailableLetters(), []);
  const letterCounts = useMemo(() => getLetterCounts(), []);
  const pillarCounts = useMemo(() => {
    const counts = getPillarCounts();
    return {
      [ALL_PILLAR_VALUE]: DISEASES.length,
      ...counts,
    } as Partial<Record<string, number>>;
  }, []);

  const categoryOptions: readonly SelectOption[] = useMemo(
    () => [
      { value: ALL_CATEGORIES, label: "All Clinical Specialties" },
      ...DISEASE_CATEGORIES.map((category) => ({
        value: category,
        label: category,
      })),
    ],
    [],
  );

  const updateUrlParams = (nextLetter: string, nextPillar: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextLetter === ALL_FILTER_VALUE) {
      params.delete("letter");
    } else {
      params.set("letter", nextLetter);
    }

    if (nextPillar === ALL_PILLAR_VALUE) {
      params.delete("pillar");
    } else {
      params.set("pillar", nextPillar);
    }

    const qs = params.toString();
    router.replace(qs ? `/treatments?${qs}` : "/treatments", { scroll: false });
  };

  const handleLetterSelect = (letter: string) => {
    updateUrlParams(letter, selectedPillar);
  };

  const handlePillarSelect = (pillar: string) => {
    updateUrlParams(selectedLetter, pillar);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORIES);
    if (
      selectedLetter !== ALL_FILTER_VALUE ||
      selectedPillar !== ALL_PILLAR_VALUE
    ) {
      router.replace("/treatments", { scroll: false });
    }
  };

  const filteredDiseases = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return DISEASES.filter((disease) => {
      if (
        selectedLetter !== ALL_FILTER_VALUE &&
        disease.letter !== selectedLetter
      ) {
        return false;
      }

      if (
        selectedPillar !== ALL_PILLAR_VALUE &&
        disease.pillar !== (selectedPillar as DiseasePillar)
      ) {
        return false;
      }

      if (
        selectedCategory !== ALL_CATEGORIES &&
        disease.category !== selectedCategory
      ) {
        return false;
      }

      if (!query) return true;

      const matchesName = disease.name.toLowerCase().includes(query);
      const matchesPillar = disease.pillar.toLowerCase().includes(query);
      const matchesCareType = disease.careType.toLowerCase().includes(query);
      const matchesCategory = disease.category.toLowerCase().includes(query);
      const matchesSummary = disease.shortSummary.toLowerCase().includes(query);
      const matchesIntegrative = disease.integrativeSupportNote
        .toLowerCase()
        .includes(query);
      const matchesSymptoms = disease.commonSymptoms.some((symptom) =>
        symptom.toLowerCase().includes(query),
      );

      return (
        matchesName ||
        matchesPillar ||
        matchesCareType ||
        matchesCategory ||
        matchesSummary ||
        matchesIntegrative ||
        matchesSymptoms
      );
    });
  }, [searchQuery, selectedCategory, selectedLetter, selectedPillar]);

  const groupedByLetter = useMemo(() => {
    const map = new Map<AlphabetLetter, DiseaseCondition[]>();
    for (const disease of filteredDiseases) {
      const existing = map.get(disease.letter);
      if (existing) {
        existing.push(disease);
      } else {
        map.set(disease.letter, [disease]);
      }
    }
    return Array.from(map.entries());
  }, [filteredDiseases]);

  const hasActiveFilters =
    selectedLetter !== ALL_FILTER_VALUE ||
    selectedPillar !== ALL_PILLAR_VALUE ||
    selectedCategory !== ALL_CATEGORIES ||
    searchQuery.trim().length > 0;

  return (
    <>
      <section
        aria-label="Filter A to Z Homeopathy Conditions"
        className={styles.filterPanel}
      >
        <div className={styles.controlsGrid}>
          <Input
            label="Search Condition, Symptom, or Program"
            placeholder="e.g., cancer support, diabetes, height, sports, psoriasis..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            leadingIcon={<SearchIcon size={18} />}
          />

          <Select
            label="Filter by Clinical Specialty"
            options={categoryOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            leadingIcon={<FilterIcon size={18} />}
          />
        </div>

        <PillarFilter
          selected={selectedPillar}
          onSelect={handlePillarSelect}
          counts={pillarCounts}
        />

        <AlphabetFilter
          selected={selectedLetter}
          onSelect={handleLetterSelect}
          availableLetters={availableLetters}
          counts={letterCounts}
          ariaLabel="Filter conditions by starting letter A through Z"
        />

        <div className={styles.statusBar}>
          <p className={styles.countText} aria-live="polite">
            Showing{" "}
            <span className={styles.countNumber}>{filteredDiseases.length}</span>{" "}
            {filteredDiseases.length === 1 ? "condition" : "conditions"} of{" "}
            {DISEASES.length} total guides
            {selectedPillar !== ALL_PILLAR_VALUE
              ? ` in ${selectedPillar}`
              : ""}
            {selectedLetter !== ALL_FILTER_VALUE
              ? ` starting with "${selectedLetter}"`
              : ""}
            {selectedCategory !== ALL_CATEGORIES
              ? ` · ${selectedCategory}`
              : ""}
          </p>

          {hasActiveFilters ? (
            <Button variant="outline" size="sm" onClick={handleResetFilters}>
              Reset All Filters
            </Button>
          ) : (
            <Badge variant="brand" size="sm">
              All 26 Letters Covered
            </Badge>
          )}
        </div>
      </section>

      {groupedByLetter.length > 0 ? (
        <div className={styles.groupsStack}>
          {groupedByLetter.map(([letter, items]) => (
            <section
              key={letter}
              aria-labelledby={`letter-heading-${letter}`}
              className={styles.letterGroup}
            >
              <div className={styles.letterHeadingRow}>
                <span id={`letter-heading-${letter}`} className={styles.letterPill}>
                  {letter}
                </span>
                <span className={styles.letterMeta}>
                  {items.length} {items.length === 1 ? "condition" : "conditions"}
                </span>
              </div>

              <div className={styles.cardsGrid}>
                {items.map((disease) => (
                  <Link
                    key={disease.slug}
                    href={`/treatments/${disease.slug}`}
                    className={styles.cardLink}
                  >
                    <Card
                      hoverable
                      elevation="sm"
                      image={{
                        src: disease.imageUrl,
                        alt: disease.imageAlt,
                        aspectRatio: "16/9",
                        overlayBadge: (
                          <Badge
                            variant={getCareBadgeVariant(disease.careType)}
                            size="sm"
                          >
                            {disease.careType}
                          </Badge>
                        ),
                      }}
                      eyebrow={`${disease.pillar} · ${disease.category}`}
                      title={disease.name}
                      badge={
                        <Badge variant="accent" size="sm">
                          {disease.letter}
                        </Badge>
                      }
                      footer={
                        <div className={styles.cardFooter}>
                          <span className={styles.cardFooterMeta}>
                            <ClockIcon size={14} />
                            <span>View treatment guide</span>
                          </span>
                          <ArrowRightIcon size={16} />
                        </div>
                      }
                      className={styles.conditionCard}
                    >
                      <p className={styles.cardSummary}>
                        {disease.shortSummary}
                      </p>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <h2 className={styles.emptyTitle}>No matching conditions found</h2>
          <p className={styles.emptyText}>
            Try clearing your search keyword or switching filters back to &ldquo;All
            Care&rdquo; and &ldquo;All&rdquo; letters to explore all {DISEASES.length}{" "}
            integrative homeopathy guides.
          </p>
          <Button variant="primary" onClick={handleResetFilters}>
            Show All {DISEASES.length} Conditions
          </Button>
        </div>
      )}
    </>
  );
}

export default TreatmentsDirectory;
