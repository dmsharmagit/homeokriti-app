/**
 * Homeokriti Embedded CMS — Client Studio Mount
 * Author: Mohit Sharma
 * Date: 2026-12-08
 *
 * Isolates the non-serializable `sanity.config.ts` functions (validation rules,
 * preview formatters, structure builder) inside a Client Component boundary so
 * `<NextStudio config={config} />` renders cleanly under React Server Components.
 */
"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export function StudioClient() {
  return <NextStudio config={config} />;
}

export default StudioClient;
