/**
 * Homeokriti Sanity CMS — Schema Registry
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
import { diseaseSchema } from "./disease";
import { testimonialSchema } from "./testimonial";

export { diseaseSchema, testimonialSchema };
export const schemaTypes = [diseaseSchema, testimonialSchema] as const;
