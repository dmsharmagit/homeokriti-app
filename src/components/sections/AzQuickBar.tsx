/**
 * Homeokriti Sections — Reusable A–Z Quick Access Navigation Bar
 * Author: Mohit Sharma
 * Date: 2026-12-04
 *
 * Shared across the homepage and /design-system using Next.js <Link> SPA
 * prefetching directly into pre-filtered /treatments?letter=... routes.
 */
import Link from "next/link";
import { Badge } from "@/components/ui";
import { ALPHABET_LETTERS, DISEASES } from "@/data/diseases";
import { cn } from "@/lib/cn";

export interface AzQuickBarProps {
  title?: string;
  diseaseCount?: number;
  className?: string;
}

export function AzQuickBar({
  title = "Browse All 26 Letters (A–Z)",
  diseaseCount = DISEASES.length,
  className,
}: AzQuickBarProps) {
  return (
    <div className={cn("hk-az-bar-card", className)}>
      <div className="hk-az-bar-header">
        <h3 className="hk-az-bar-title">{title}</h3>
        <Badge variant="info" size="sm">
          {diseaseCount} Clinical Guides &bull; All A&ndash;Z Letters Covered
        </Badge>
      </div>

      <nav aria-label="Quick A to Z condition links" className="hk-az-bar-list">
        <Link
          href="/treatments"
          className={cn("hk-az-link-chip", "hk-az-all-chip")}
        >
          View All
        </Link>
        {ALPHABET_LETTERS.map((letter) => (
          <Link
            key={letter}
            href={`/treatments?letter=${letter}`}
            className="hk-az-link-chip"
            aria-label={`Browse conditions starting with ${letter}`}
          >
            {letter}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default AzQuickBar;
