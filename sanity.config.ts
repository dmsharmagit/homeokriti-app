/**
 * Homeokriti Clinical Platform — Root Sanity Studio v6 Configuration
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Powers the embedded Sanity Studio at `/studio` using
 * `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
 * Registers singleton editors for Clinic Site Settings (`siteSettings`) and
 * Homepage Content (`homePage`), alongside A–Z Diseases and Patient Testimonials.
 */
import {
  defineConfig,
  defineSingleton,
  type SchemaTypeDefinition,
} from "sanity";
import { structureTool } from "sanity/structure";
import { SINGLETON_DOCUMENT_TYPES, schemaTypes } from "./sanity/schemas";

const PLACEHOLDER_TOKENS = [
  "your-sanity",
  "your-project",
  "your-dataset",
  "example",
  "placeholder",
] as const;

function sanitizeEnvValue(rawValue: string | undefined): string | null {
  const trimmed = rawValue?.trim();
  if (!trimmed) return null;
  const lowered = trimmed.toLowerCase();
  if (PLACEHOLDER_TOKENS.some((token) => lowered.includes(token))) {
    return null;
  }
  return trimmed;
}

const projectId =
  sanitizeEnvValue(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)?.toLowerCase() ??
  "";
const dataset =
  sanitizeEnvValue(process.env.NEXT_PUBLIC_SANITY_DATASET) ?? "production";

const siteSettingsSingleton = defineSingleton({
  id: "siteSettings",
  documentId: "siteSettings",
  schemaType: "siteSettings",
  title: "Clinic Site Settings & Logo",
});

const homePageSingleton = defineSingleton({
  id: "homePage",
  documentId: "homePage",
  schemaType: "homePage",
  title: "Homepage Content & Images",
});

const SINGLETON_TYPE_SET = new Set<string>(SINGLETON_DOCUMENT_TYPES);

export default defineConfig({
  name: "homeokriti-cms",
  title: "Homeokriti Clinical CMS",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: "Clinic Content",
      structure: (S) =>
        S.list()
          .id("root")
          .title("Homeokriti Clinical CMS")
          .items([
            S.listItem()
              .singleton("siteSettings")
              .title("Clinic Settings & Logo"),
            S.listItem()
              .singleton("homePage")
              .title("Homepage Content & Images"),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (listItem) => !SINGLETON_TYPE_SET.has(listItem.getId() ?? ""),
            ),
          ]),
    }),
  ],
  document: {
    singletons: [siteSettingsSingleton, homePageSingleton],
  },
  schema: {
    types: schemaTypes as unknown as SchemaTypeDefinition[],
  },
});
