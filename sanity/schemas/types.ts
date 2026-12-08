/**
 * Homeokriti Sanity CMS — Lightweight Schema Definition Types
 * Author: Mohit Sharma
 * Date: 2026-12-07
 *
 * Keeps Sanity Studio schemas strongly typed without requiring the heavy
 * `sanity` Studio bundle as a production Next.js dependency.
 */

export interface SanityValidationRule {
  required: () => SanityValidationRule;
  min: (limit: number) => SanityValidationRule;
  max: (limit: number) => SanityValidationRule;
  integer: () => SanityValidationRule;
  length: (exactLength: number) => SanityValidationRule;
  warning: (message?: string) => SanityValidationRule;
  error: (message?: string) => SanityValidationRule;
}

export interface SanityListOption<T = string | number> {
  title: string;
  value: T;
}

export interface SanityFieldDefinition {
  name: string;
  title: string;
  type: string;
  description?: string;
  group?: string;
  rows?: number;
  initialValue?: unknown;
  options?: {
    source?: string;
    maxLength?: number;
    hotspot?: boolean;
    layout?: "radio" | "dropdown" | "tags";
    list?: readonly (SanityListOption | string | number)[];
  };
  of?: readonly SanityFieldDefinition[] | readonly { type: string; name?: string; title?: string; fields?: readonly SanityFieldDefinition[] }[];
  fields?: readonly SanityFieldDefinition[];
  validation?: (rule: SanityValidationRule) => unknown;
}

export interface SanityDocumentSchema {
  name: string;
  title: string;
  type: "document";
  fields: readonly SanityFieldDefinition[];
  preview?: {
    select?: Record<string, string>;
    prepare?: (selection: Record<string, unknown>) => {
      title?: string;
      subtitle?: string;
      media?: unknown;
    };
  };
}
