/**
 * Homeokriti UI — SEO-Friendly Breadcrumbs Trail
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Breadcrumbs.module.scss";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  ariaLabel?: string;
  className?: string;
}

export function Breadcrumbs({
  items,
  ariaLabel = "Breadcrumb",
  className,
}: BreadcrumbsProps) {
  return (
    <nav aria-label={ariaLabel} className={cn(styles.nav, className)}>
      <ol
        className={styles.list}
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              className={styles.item}
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              {!isLast && item.href ? (
                <Link
                  href={item.href}
                  itemProp="item"
                  className={styles.link}
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  itemProp="name"
                  className={styles.current}
                >
                  {item.label}
                </span>
              )}
              <meta itemProp="position" content={String(index + 1)} />

              {!isLast ? (
                <span className={styles.separator} aria-hidden="true">
                  <ChevronRightIcon size={16} />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
