/**
 * Homeokriti Sanity CMS — Schema Registry
 * Author: Mohit Sharma
 * Date: 2026-12-08
 */
import { diseaseSchema } from "./disease";
import { homePageSchema } from "./homePage";
import { siteSettingsSchema } from "./siteSettings";
import { testimonialSchema } from "./testimonial";

export const SINGLETON_DOCUMENT_TYPES = ["siteSettings", "homePage"] as const;

export {
  diseaseSchema,
  homePageSchema,
  siteSettingsSchema,
  testimonialSchema,
};

export const schemaTypes = [
  siteSettingsSchema,
  homePageSchema,
  diseaseSchema,
  testimonialSchema,
] as const;
