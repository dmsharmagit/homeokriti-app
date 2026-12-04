/**
 * Homeokriti Design System Showcase Route (/design-system)
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import type { Metadata } from "next";
import { DesignSystemShowcase } from "./DesignSystemShowcase";

export const metadata: Metadata = {
  title: "Design System & Component Library",
  description:
    "Live interactive showcase of Homeokriti semantic and gradient tokens, BotanicalBackdrop art variants, ClinicalImage fallback, PillarFilter chips, gold Badges, HeroSection, HomeokritiMethodSection, SupportiveCareShowcaseSection, privacy-first testimonials, About Doctor, Conversion CTAs, and Footer.",
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
