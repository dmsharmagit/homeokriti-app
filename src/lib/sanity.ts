/**
 * Homeokriti Clinical Platform — Sanity.io Headless CMS Client & Image Builder
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Provides safe, non-throwing environment variable validation for
 * NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and server-only
 * SANITY_API_READ_TOKEN, plus a lazily initialized Sanity client and
 * `@sanity/image-url` builder. When Sanity credentials are unset or still
 * template placeholders, `getSanityClient()` returns `null` so `contentService.ts`
 * falls back cleanly to the built-in 73-condition A–Z dataset.
 */
import {
  createImageUrlBuilder,
  isImageWithAsset,
  type ImageUrlBuilder,
  type SanityImageLike,
  type SanityImageSource,
} from "@sanity/image-url";
import { createClient, type SanityClient } from "next-sanity";

export const DEFAULT_SANITY_API_VERSION = "2025-12-01";
export const DEFAULT_SANITY_DATASET = "production";

export interface SanityEnvStatus {
  isConfigured: boolean;
  hasReadToken: boolean;
  projectId: string | null;
  dataset: string | null;
  apiVersion: string;
  readToken: string | null;
}

function isNonPlaceholderEnv(
  value: string | undefined,
  placeholderTokens: readonly string[],
): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  const lowered = trimmed.toLowerCase();
  for (const token of placeholderTokens) {
    if (lowered.includes(token)) return null;
  }
  return trimmed;
}

/**
 * Safely reads Sanity environment variables without throwing when absent or
 * still populated with `.env.example` placeholder strings.
 */
export function getSanityEnvStatus(): SanityEnvStatus {
  const rawProjectId = isNonPlaceholderEnv(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    ["your-sanity", "your-project", "example", "placeholder"],
  );
  const projectId =
    rawProjectId && /^[a-z0-9-]+$/i.test(rawProjectId)
      ? rawProjectId.toLowerCase()
      : null;

  const rawDataset = isNonPlaceholderEnv(
    process.env.NEXT_PUBLIC_SANITY_DATASET,
    ["your-dataset", "your-sanity"],
  );
  const dataset =
    rawDataset && /^[a-z0-9_~-]+$/.test(rawDataset)
      ? rawDataset
      : projectId
        ? DEFAULT_SANITY_DATASET
        : null;

  const rawApiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim();
  const apiVersion =
    rawApiVersion && (/^\d{4}-\d{2}-\d{2}$/.test(rawApiVersion) || rawApiVersion === "1")
      ? rawApiVersion
      : DEFAULT_SANITY_API_VERSION;

  const readToken =
    typeof window === "undefined"
      ? isNonPlaceholderEnv(process.env.SANITY_API_READ_TOKEN, [
          "your-sanity",
          "your-read-token",
          "your-token",
        ])
      : null;

  return {
    isConfigured: Boolean(projectId && dataset),
    hasReadToken: Boolean(projectId && dataset && readToken),
    projectId,
    dataset,
    apiVersion,
    readToken,
  };
}

export function isSanityConfigured(): boolean {
  return getSanityEnvStatus().isConfigured;
}

let cachedPublicClient: SanityClient | null = null;
let cachedServerClient: SanityClient | null = null;
let cachedPublicKey: string | null = null;
let cachedServerKey: string | null = null;

/**
 * Returns a browser-safe Sanity client configured for published CDN reads,
 * or `null` when Sanity credentials are not configured.
 */
export function getSanityClient(): SanityClient | null {
  const status = getSanityEnvStatus();
  if (!status.isConfigured || !status.projectId || !status.dataset) {
    return null;
  }

  const cacheKey = `${status.projectId}:${status.dataset}:${status.apiVersion}`;
  if (!cachedPublicClient || cachedPublicKey !== cacheKey) {
    cachedPublicClient = createClient({
      projectId: status.projectId,
      dataset: status.dataset,
      apiVersion: status.apiVersion,
      useCdn: true,
      perspective: "published",
    });
    cachedPublicKey = cacheKey;
  }

  return cachedPublicClient;
}

/**
 * Returns a server-side Sanity client preferring `SANITY_API_READ_TOKEN`
 * (with `useCdn: false` so webhook-triggered ISR immediately reflects fresh
 * Content Lake updates), falling back to the public client, or `null` when unset.
 */
export function getSanityServerClient(): SanityClient | null {
  if (typeof window !== "undefined") {
    return getSanityClient();
  }

  const status = getSanityEnvStatus();
  if (!status.isConfigured || !status.projectId || !status.dataset) {
    return null;
  }

  if (!status.readToken) {
    return getSanityClient();
  }

  const cacheKey = `${status.projectId}:${status.dataset}:${status.apiVersion}:token`;
  if (!cachedServerClient || cachedServerKey !== cacheKey) {
    cachedServerClient = createClient({
      projectId: status.projectId,
      dataset: status.dataset,
      apiVersion: status.apiVersion,
      token: status.readToken,
      useCdn: false,
      perspective: "published",
    });
    cachedServerKey = cacheKey;
  }

  return cachedServerClient;
}

/**
 * Returns a configured `@sanity/image-url` builder for the given image source,
 * or `null` when Sanity is not configured or the image lacks an asset ref.
 */
export function urlForSanityImage(
  source: SanityImageSource | null | undefined,
): ImageUrlBuilder | null {
  if (!source) return null;
  const status = getSanityEnvStatus();
  if (!status.projectId || !status.dataset) return null;

  const builder = createImageUrlBuilder({
    projectId: status.projectId,
    dataset: status.dataset,
  });

  return builder.image(source);
}

/**
 * Resolves an optimized HTTPS URL from a Sanity image object or asset reference,
 * returning `null` if Sanity is unconfigured or the image has no uploaded asset.
 */
export function resolveSanityImageUrl(
  source: SanityImageSource | null | undefined,
  options: { width?: number; height?: number; quality?: number } = {},
): string | null {
  if (!source) return null;

  if (typeof source === "string") {
    return source.trim() || null;
  }

  if (typeof source === "object" && "asset" in source) {
    const imageLike = source as SanityImageLike;
    if (!isImageWithAsset(imageLike)) {
      return null;
    }
    const asset = imageLike.asset;
    if (
      asset &&
      typeof asset === "object" &&
      "url" in asset &&
      typeof asset.url === "string" &&
      asset.url.trim() &&
      !isSanityConfigured()
    ) {
      return asset.url;
    }
  }

  const builder = urlForSanityImage(source);
  if (!builder) return null;

  let chain = builder.auto("format").fit("max");
  if (options.width) chain = chain.width(options.width);
  if (options.height) chain = chain.height(options.height);
  if (options.quality) chain = chain.quality(options.quality);

  const built = chain.url();
  return built && /^https?:\/\//i.test(built) ? built : null;
}

export type { SanityImageSource };
