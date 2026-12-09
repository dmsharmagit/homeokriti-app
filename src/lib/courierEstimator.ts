/**
 * ============================================================================
 * Homeokriti — Courier Zone Estimator & Indian PIN Code Lookup
 * Author: Mohit Sharma
 * Date: 2026-12-09
 *
 * Deterministic medicine parcel courier estimator dispatched from:
 *   Homeokriti Homeopathic Clinic
 *   Jawahar Colony, NIT, Faridabad — 121005 (Haryana)
 *
 * Estimates assume a standard 500g homeopathic medicine parcel and run
 * completely offline/deterministically from the 6-digit destination PIN code.
 * Optional city/state auto-fill queries India Post's public PIN API with
 * graceful silent fallback when offline or rate-limited.
 * ============================================================================
 */

import { INDIAN_STATES_AND_UTS, normalizeIndianPincode } from "./slots";

export type CourierZoneId = "zone-1" | "zone-2" | "zone-3" | "zone-4";

export interface CourierEstimate {
  zone: CourierZoneId;
  zoneNumber: 1 | 2 | 3 | 4;
  zoneName: string;
  zoneLabel: string;
  originLabel: string;
  originPincode: string;
  destinationPincode: string;
  chargeRange: string;
  minInr: number;
  maxInr: number;
  deliveryWindow: string;
  parcelWeightLabel: string;
  disclaimer: string;
}

export interface PincodeLookupResult {
  pincode: string;
  city: string;
  state: string;
  postOfficeName?: string;
}

export const COURIER_ORIGIN_PINCODE = "121005" as const;
export const COURIER_ORIGIN_LABEL = "NIT Faridabad (121005)" as const;
export const COURIER_PARCEL_WEIGHT_LABEL = "for standard 500g parcel" as const;
export const COURIER_ESTIMATE_DISCLAIMER =
  "Note: This is an approximate courier estimate for a standard 500g medicine parcel. Final courier charges depend on exact medicine weight after Dr. Kritika's prescription and are billed separately from the ₹100 consultation fee." as const;

interface ZoneDefinition {
  zone: CourierZoneId;
  zoneNumber: 1 | 2 | 3 | 4;
  zoneName: string;
  zoneLabel: string;
  chargeRange: string;
  minInr: number;
  maxInr: number;
  deliveryWindow: string;
}

const ZONE_1_DEF: ZoneDefinition = {
  zone: "zone-1",
  zoneNumber: 1,
  zoneName: "Faridabad & Delhi NCR",
  zoneLabel: "Zone 1 · Faridabad & Delhi NCR",
  chargeRange: "₹40 – ₹50",
  minInr: 40,
  maxInr: 50,
  deliveryWindow: "1–2 business days",
};

const ZONE_2_DEF: ZoneDefinition = {
  zone: "zone-2",
  zoneNumber: 2,
  zoneName: "North India",
  zoneLabel: "Zone 2 · North India",
  chargeRange: "₹70 – ₹90",
  minInr: 70,
  maxInr: 90,
  deliveryWindow: "2–3 business days",
};

const ZONE_3_DEF: ZoneDefinition = {
  zone: "zone-3",
  zoneNumber: 3,
  zoneName: "Metro Cities & West/Central India",
  zoneLabel: "Zone 3 · Metro & West/Central India",
  chargeRange: "₹90 – ₹110",
  minInr: 90,
  maxInr: 110,
  deliveryWindow: "3–4 business days",
};

const ZONE_4_DEF: ZoneDefinition = {
  zone: "zone-4",
  zoneNumber: 4,
  zoneName: "Rest of India, South, East, Hills & North-East",
  zoneLabel: "Zone 4 · Rest of India, Hills & North-East",
  chargeRange: "₹110 – ₹140",
  minInr: 110,
  maxInr: 140,
  deliveryWindow: "4–6 business days",
};

// Checked before Zone 2 because NCR prefixes 121, 122, 201 fall inside 12-16 and 20-28.
const ZONE_1_THREE_DIGIT_PREFIXES = new Set(["121", "110", "122", "201"]);
const ZONE_3_METRO_THREE_DIGIT_PREFIXES = new Set(["500", "560", "600", "700"]);

function isZone2TwoDigitPrefix(prefix2: number): boolean {
  return (
    (prefix2 >= 12 && prefix2 <= 16) ||
    (prefix2 >= 20 && prefix2 <= 28) ||
    (prefix2 >= 30 && prefix2 <= 34)
  );
}

function isZone3TwoDigitPrefix(prefix2: number): boolean {
  return prefix2 >= 36 && prefix2 <= 49;
}

/**
 * Deterministically computes courier zone, estimated fee range, and delivery
 * window from Faridabad (121005) for a standard 500g homeopathic parcel.
 * Returns null until a valid 6-digit Indian PIN code (100000-999999) is entered.
 */
export function estimateCourierByPincode(rawPincode: string): CourierEstimate | null {
  const destinationPincode = normalizeIndianPincode(rawPincode);
  if (!destinationPincode) {
    return null;
  }

  const prefix3 = destinationPincode.slice(0, 3);
  const prefix2 = Number(destinationPincode.slice(0, 2));

  let def: ZoneDefinition;
  if (ZONE_1_THREE_DIGIT_PREFIXES.has(prefix3)) {
    def = ZONE_1_DEF;
  } else if (isZone2TwoDigitPrefix(prefix2)) {
    def = ZONE_2_DEF;
  } else if (
    ZONE_3_METRO_THREE_DIGIT_PREFIXES.has(prefix3) ||
    isZone3TwoDigitPrefix(prefix2)
  ) {
    def = ZONE_3_DEF;
  } else {
    def = ZONE_4_DEF;
  }

  return {
    ...def,
    originLabel: COURIER_ORIGIN_LABEL,
    originPincode: COURIER_ORIGIN_PINCODE,
    destinationPincode,
    parcelWeightLabel: COURIER_PARCEL_WEIGHT_LABEL,
    disclaimer: COURIER_ESTIMATE_DISCLAIMER,
  };
}

const STATE_ALIAS_MAP: Record<string, string> = {
  "nct of delhi": "Delhi",
  "national capital territory of delhi": "Delhi",
  "new delhi": "Delhi",
  "jammu & kashmir": "Jammu and Kashmir",
  "j & k": "Jammu and Kashmir",
  "j&k": "Jammu and Kashmir",
  "andaman & nicobar islands": "Andaman and Nicobar Islands",
  "andaman & nicobar": "Andaman and Nicobar Islands",
  "andaman and nicobar": "Andaman and Nicobar Islands",
  "dadra & nagar haveli": "Dadra and Nagar Haveli and Daman and Diu",
  "dadra and nagar haveli": "Dadra and Nagar Haveli and Daman and Diu",
  "daman & diu": "Dadra and Nagar Haveli and Daman and Diu",
  "daman and diu": "Dadra and Nagar Haveli and Daman and Diu",
  "dadra & nagar haveli and daman & diu":
    "Dadra and Nagar Haveli and Daman and Diu",
  "dadra and nagar haveli & daman and diu":
    "Dadra and Nagar Haveli and Daman and Diu",
  orissa: "Odisha",
  pondicherry: "Puducherry",
  uttaranchal: "Uttarakhand",
  chattisgarh: "Chhattisgarh",
  chhatisgarh: "Chhattisgarh",
  telengana: "Telangana",
};

/**
 * Maps India Post state labels (e.g. "NCT of Delhi", "Jammu & Kashmir") to
 * the canonical names in INDIAN_STATES_AND_UTS so dropdown selection matches.
 */
export function normalizeStateToSelectOption(rawState: string | undefined | null): string {
  if (!rawState) {
    return "";
  }
  const cleaned = rawState.replace(/\s+/g, " ").trim();
  if (!cleaned) {
    return "";
  }

  const lower = cleaned.toLowerCase();
  if (STATE_ALIAS_MAP[lower]) {
    return STATE_ALIAS_MAP[lower];
  }

  const normalizedAmpersand = lower.replace(/\s*&\s*/g, " and ");
  if (STATE_ALIAS_MAP[normalizedAmpersand]) {
    return STATE_ALIAS_MAP[normalizedAmpersand];
  }

  const exactMatch = INDIAN_STATES_AND_UTS.find((state) => {
    const candidateLower = state.toLowerCase();
    return candidateLower === lower || candidateLower === normalizedAmpersand;
  });

  return exactMatch ?? "";
}

const PINCODE_LOOKUP_CACHE = new Map<string, PincodeLookupResult>();

interface PostalPincodeOffice {
  Name?: string;
  DeliveryStatus?: string;
  District?: string;
  State?: string;
}

interface PostalPincodeApiItem {
  Status?: string;
  PostOffice?: PostalPincodeOffice[] | null;
}

/**
 * Queries India Post's public PIN API (`https://api.postalpincode.in/pincode/{pin}`)
 * to resolve District (city) and State when a 6-digit Indian PIN code is entered.
 * Fails silently and returns `null` when offline, aborted, timed out, or rate-limited.
 */
export async function lookupIndianPincode(
  rawPincode: string,
  signal?: AbortSignal,
): Promise<PincodeLookupResult | null> {
  const pincode = normalizeIndianPincode(rawPincode);
  if (!pincode) {
    return null;
  }

  const cached = PINCODE_LOOKUP_CACHE.get(pincode);
  if (cached) {
    return cached;
  }

  const timeoutController = new AbortController();
  const timeoutId = setTimeout(() => timeoutController.abort(), 6000);
  const onExternalAbort = () => timeoutController.abort();

  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      return null;
    }
    signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  try {
    const response = await fetch(
      `https://api.postalpincode.in/pincode/${pincode}`,
      {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: timeoutController.signal,
      },
    );

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as unknown;
    if (!Array.isArray(payload) || payload.length === 0) {
      return null;
    }

    const firstEntry = payload[0] as PostalPincodeApiItem | undefined;
    if (
      !firstEntry ||
      firstEntry.Status !== "Success" ||
      !Array.isArray(firstEntry.PostOffice) ||
      firstEntry.PostOffice.length === 0
    ) {
      return null;
    }

    const preferredOffice =
      firstEntry.PostOffice.find(
        (office) =>
          office.DeliveryStatus === "Delivery" &&
          Boolean(office.District?.trim()) &&
          Boolean(office.State?.trim()),
      ) ??
      firstEntry.PostOffice.find(
        (office) => Boolean(office.District?.trim()) || Boolean(office.State?.trim()),
      ) ??
      firstEntry.PostOffice[0];

    const city = preferredOffice?.District?.replace(/\s+/g, " ").trim() ?? "";
    const state = normalizeStateToSelectOption(preferredOffice?.State);
    const postOfficeName =
      preferredOffice?.Name?.replace(/\s+/g, " ").trim() || undefined;

    if (!city && !state) {
      return null;
    }

    const result: PincodeLookupResult = {
      pincode,
      city,
      state,
      postOfficeName,
    };

    if (PINCODE_LOOKUP_CACHE.size >= 100) {
      const oldestKey = PINCODE_LOOKUP_CACHE.keys().next().value;
      if (oldestKey) {
        PINCODE_LOOKUP_CACHE.delete(oldestKey);
      }
    }
    PINCODE_LOOKUP_CACHE.set(pincode, result);

    return result;
  } catch {
    // Graceful silent fallback when offline, blocked, or rate-limited.
    return null;
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener("abort", onExternalAbort);
    }
  }
}
