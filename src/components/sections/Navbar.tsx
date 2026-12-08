/**
 * Homeokriti Sections — Global Responsive Navbar Organism
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useLayoutEffect, useState } from "react";
import {
  ArrowRightIcon,
  CalendarIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/icons";
import { BrandLogo, Button, ThemeToggle } from "@/components/ui";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import { cn } from "@/lib/cn";
import { useOptionalBooking } from "./BookingContext";
import styles from "./Navbar.module.scss";

export interface NavItem {
  label: string;
  href: string;
  matchPrefix?: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "A–Z Treatments", href: "/treatments", matchPrefix: "/treatments" },
  { label: "Healing Approach", href: "/#healing-approach" },
  { label: "Why Homeokriti", href: "/#why-homeokriti" },
  { label: "Patient Stories", href: "/#patient-stories" },
];

interface NavLinksViewProps {
  items: readonly NavItem[];
  pathname: string | null;
  mobile?: boolean;
  onNavigate?: () => void;
}

function isLinkActive(item: NavItem, pathname: string | null): boolean {
  if (!pathname) return false;
  if (item.href === "/") return pathname === "/";
  if (item.matchPrefix) {
    return (
      pathname === item.matchPrefix ||
      pathname.startsWith(`${item.matchPrefix}/`)
    );
  }
  return pathname === item.href;
}

function NavLinksList({
  items,
  pathname,
  mobile = false,
  onNavigate,
}: NavLinksViewProps) {
  return (
    <ul className={mobile ? styles.mobileNavList : styles.navList}>
      {items.map((item) => {
        const active = isLinkActive(item, pathname);
        return (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                mobile ? styles.mobileNavLink : styles.navLink,
                active &&
                  (mobile ? styles.mobileNavLinkActive : styles.navLinkActive),
              )}
            >
              <span>{item.label}</span>
              {mobile ? <ArrowRightIcon size={16} /> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActivePathNavLinks(props: Omit<NavLinksViewProps, "pathname">) {
  const pathname = usePathname();
  return <NavLinksList {...props} pathname={pathname} />;
}

export interface NavbarProps {
  /** Override handler when clicking the primary Book Consultation CTA. */
  onBookConsultation?: () => void;
  /** Optional custom brand logo path (e.g., "/images/logo.png"). */
  logoSrc?: string;
  /** Optional clinic brand name override from Sanity siteSettings. */
  clinicName?: string;
  /** Optional logo alt text from Sanity siteSettings. */
  logoAlt?: string;
  /** Renders inline non-sticky preview frame for /design-system showcase. */
  preview?: boolean;
  className?: string;
}

export function Navbar({
  onBookConsultation,
  logoSrc,
  clinicName = CLINIC_CONFIG.brandName,
  logoAlt,
  preview = false,
  className,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerId = useId();
  const booking = useOptionalBooking();

  useLayoutEffect(() => {
    return () => {
      setMobileMenuOpen(false);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    if (onBookConsultation) {
      onBookConsultation();
      return;
    }
    booking?.openBookingModal();
  };

  return (
    <header
      className={cn(
        styles.header,
        !preview && styles.sticky,
        preview && styles.previewFrame,
        className,
      )}
    >
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.brandLink}
          aria-label={`${clinicName} Home`}
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandLogo
            size="sm"
            tagline={CLINIC_CONFIG.tagline}
            logoSrc={logoSrc}
            clinicName={clinicName}
            alt={logoAlt}
          />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary Navigation">
          <Suspense
            fallback={
              <NavLinksList items={PRIMARY_NAV_ITEMS} pathname={null} />
            }
          >
            <ActivePathNavLinks items={PRIMARY_NAV_ITEMS} />
          </Suspense>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle size="sm" showLabel={false} />

          <div className={styles.desktopCta}>
            <Button
              variant="primary"
              size="sm"
              leadingIcon={<CalendarIcon size={16} />}
              onClick={handleBookClick}
            >
              Book Consultation
            </Button>
          </div>

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={mobileMenuOpen}
            aria-controls={drawerId}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div id={drawerId} className={styles.mobileDrawer}>
          <nav
            className={styles.mobileDrawerInner}
            aria-label="Mobile Navigation"
          >
            <Suspense
              fallback={
                <NavLinksList
                  items={PRIMARY_NAV_ITEMS}
                  pathname={null}
                  mobile
                  onNavigate={() => setMobileMenuOpen(false)}
                />
              }
            >
              <ActivePathNavLinks
                items={PRIMARY_NAV_ITEMS}
                mobile
                onNavigate={() => setMobileMenuOpen(false)}
              />
            </Suspense>

            <div className={styles.mobileDrawerFooter}>
              <Button
                variant="primary"
                size="md"
                fullWidth
                leadingIcon={<CalendarIcon size={16} />}
                onClick={handleBookClick}
              >
                Book Consultation
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
