/**
 * Homeokriti A–Z Treatments Directory — Instant Shallow-Synced Client Filter & Grid
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { FilterIcon, SearchIcon } from "@/components/icons";
import {
  ALL_FILTER_VALUE,
  ALL_PILLAR_VALUE,
  AlphabetFilter,
  Badge,
  Button,
  ConditionCard,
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
  computeAvailableLetters,
  computeLetterCounts,
  computePillarCounts,
  type AlphabetLetter,
  type DiseaseCondition,
  type DiseasePillar,
} from "@/data/diseases";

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

function normalizeCategoryParam(raw: string | null): string {
  if (!raw) return ALL_CATEGORIES;
  const trimmed = raw.trim();
  return (DISEASE_CATEGORIES as readonly string[]).includes(trimmed)
    ? trimmed
    : ALL_CATEGORIES;
}

export interface TreatmentsDirectoryProps {
  /** Unified A–Z catalog from Sanity CMS or automatic local fallback. */
  diseases?: readonly DiseaseCondition[];
}

export function TreatmentsDirectory({
  diseases = DISEASES,
}: TreatmentsDirectoryProps) {
  const searchParams = useSearchParams();

  // Direct URL query reads keep A-Z / Pillar / Specialty synced with 0 server roundtrips
  // whenever Next <Link> navigates or shallow window.history.replaceState runs.
  const selectedLetter = normalizeLetterParam(searchParams.get("letter"));
  const selectedPillar = normalizePillarParam(searchParams.get("pillar"));
  const selectedCategory = normalizeCategoryParam(searchParams.get("category"));
  const urlQuery = searchParams.get("q") ?? "";
  const [searchDraft, setSearchDraft] = useState<string | null>(null);
  const searchQuery = searchDraft ?? urlQuery;

  const syncShallowUrl = (
    nextLetter: string,
    nextPillar: string,
    nextCategory: string,
    nextQuery: string,
  ) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (nextLetter !== ALL_FILTER_VALUE) params.set("letter", nextLetter);
    if (nextPillar !== ALL_PILLAR_VALUE) params.set("pillar", nextPillar);
    if (nextCategory !== ALL_CATEGORIES) params.set("category", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    const targetUrl = qs ? `/treatments?${qs}` : "/treatments";
    window.history.replaceState(null, "", targetUrl);
  };

  const handleLetterSelect = (letter: string) => {
    syncShallowUrl(letter, selectedPillar, selectedCategory, searchQuery);
  };

  const handlePillarSelect = (pillar: string) => {
    syncShallowUrl(selectedLetter, pillar, selectedCategory, searchQuery);
  };

  const handleCategoryChange = (category: string) => {
    syncShallowUrl(selectedLetter, selectedPillar, category, searchQuery);
  };

  const handleSearchChange = (nextQuery: string) => {
    setSearchDraft(nextQuery);
    syncShallowUrl(
      selectedLetter,
      selectedPillar,
      selectedCategory,
      nextQuery,
    );
  };

  const handleResetFilters = () => {
    setSearchDraft(null);
    syncShallowUrl(ALL_FILTER_VALUE, ALL_PILLAR_VALUE, ALL_CATEGORIES, "");
  };

  const availableLetters = useMemo(
    () => computeAvailableLetters(diseases),
    [diseases],
  );
  const letterCounts = useMemo(() => computeLetterCounts(diseases), [diseases]);
  const pillarCounts = useMemo(() => {
    const counts = computePillarCounts(diseases);
    return {
      [ALL_PILLAR_VALUE]: diseases.length,
      ...counts,
    } as Partial<Record<string, number>>;
  }, [diseases]);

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

  const filteredDiseases = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return diseases.filter((disease) => {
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

      return (
        disease.name.toLowerCase().includes(query) ||
        disease.pillar.toLowerCase().includes(query) ||
        disease.careType.toLowerCase().includes(query) ||
        disease.category.toLowerCase().includes(query) ||
        disease.shortSummary.toLowerCase().includes(query) ||
        disease.integrativeSupportNote.toLowerCase().includes(query) ||
        disease.commonSymptoms.some((symptom) =>
          symptom.toLowerCase().includes(query),
        )
      );
    });
  }, [diseases, searchQuery, selectedCategory, selectedLetter, selectedPillar]);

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
        className="hk-filter-panel"
      >
        <div className="hk-controls-grid">
          <Input
            label="Search Condition, Symptom, or Program"
            placeholder="e.g., cancer support, diabetes, height, sports, psoriasis..."
            value={searchQuery}
            onChange={(event) => handleSearchChange(event.target.value)}
            leadingIcon={<SearchIcon size={18} />}
          />

          <Select
            label="Filter by Clinical Specialty"
            options={categoryOptions}
            value={selectedCategory}
            onChange={handleCategoryChange}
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

        <div className="hk-status-bar">
          <p className="hk-count-text" aria-live="polite">
            Showing{" "}
            <span className="hk-count-number">{filteredDiseases.length}</span>{" "}
            {filteredDiseases.length === 1 ? "condition" : "conditions"} of{" "}
            {diseases.length} total guides
            {selectedPillar !== ALL_PILLAR_VALUE ? ` in ${selectedPillar}` : ""}
            {selectedLetter !== ALL_FILTER_VALUE
              ? ` starting with "${selectedLetter}"`
              : ""}
            {selectedCategory !== ALL_CATEGORIES ? ` · ${selectedCategory}` : ""}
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
        <div
          key={`${selectedLetter}-${selectedPillar}-${selectedCategory}`}
          className="hk-groups-stack"
        >
          {groupedByLetter.map(([letter, items], groupIndex) => (
            <section
              key={letter}
              aria-labelledby={`letter-heading-${letter}`}
              className="hk-letter-group"
            >
              <div className="hk-letter-heading-row">
                <span id={`letter-heading-${letter}`} className="hk-letter-pill">
                  {letter}
                </span>
                <span className="hk-letter-meta">
                  {items.length}{" "}
                  {items.length === 1 ? "condition" : "conditions"}
                </span>
              </div>

              <div className="hk-conditions-grid-compact">
                {items.map((disease, itemIndex) => (
                  <ConditionCard
                    key={disease.slug}
                    disease={disease}
                    showTimeline={false}
                    staggerIndex={groupIndex * 2 + itemIndex}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="hk-empty-state">
          <h2 className="hk-empty-title">No matching conditions found</h2>
          <p className="hk-empty-text">
            Try clearing your search keyword or switching filters back to
            &ldquo;All Care&rdquo; and &ldquo;All&rdquo; letters to explore all{" "}
            {diseases.length} classical &amp; integrative homeopathy guides.
          </p>
          <Button variant="primary" onClick={handleResetFilters}>
            Show All {diseases.length} Conditions
          </Button>
        </div>
      )}
    </>
  );
}

export default TreatmentsDirectory;
