<!--
  Homeokriti Frontend Architecture & Styling Standards
  Author: Mohit Sharma
  Date: 2026-12-04
-->

# Homeokriti Frontend Architecture

This document defines the mandatory styling, layout, and code-authoring standards for `homeokriti-app`. Every contributor and automated tool must adhere to these rules without exception.

---

## 1. Directory Structure

```text
src/
├── app/                    # Next.js App Router pages and SEO metadata routes
│   ├── layout.tsx          # Root layout loading globals.scss, SEO metadata, JSON-LD & BookingProvider
│   ├── page.tsx            # Homepage composing modular sections & shared _layouts.scss classes
│   ├── treatments/         # A–Z directory & dynamic [slug] SEO condition pages
│   └── design-system/      # Living component showcase (Light & Dark interactive verification)
├── components/             # Reusable UI atoms (ui/) & composite organisms (sections/)
├── context/                # Global client providers (BookingContext.tsx for 4-step drawer)
├── data/                   # Typed datasets (doctors.ts, clinicConfig.ts, mediaAssets.ts, conditions/)
├── lib/                    # Framework-agnostic utilities (cn.ts)
└── styles/                 # Enterprise modular SCSS token & layout layer
    ├── _primitives.scss    # 10-shade (50–900) raw color palettes
    ├── _semantic.scss      # Light & dark theme semantic token maps
    ├── _grid.scss          # 4px spacing scale, radii, hairline border/blur tokens & media-up/respond-to mixins
    ├── _motion.scss        # Smooth motion curves, durations, hover/press/pulse mixins
    ├── _layouts.scss       # Single-source-of-truth shared route bands, grids & card compositions
    └── globals.scss        # Single global entry emitting :root, [data-theme='dark'], reset, grid & layouts
```

---

## 2. Mandatory Styling Rules

### Rule 1 — Zero Hardcoded Colors or Pixel Magic Numbers in Components
- **Never** write raw hex values (`#ffffff`, `#236432`, etc.), `rgb()`, `rgba()`, or `hsl()` literals inside any `*.tsx`, `*.ts`, or component `*.module.scss` file.
- Raw hex colors live **exclusively** inside `src/styles/_primitives.scss`.
- Semantic role mapping lives **exclusively** inside `src/styles/_semantic.scss`, referencing `_primitives.scss` via `primitive($palette, $shade)`.
- Components and routes must reference semantic CSS custom properties (`var(--bg-surface-default)`, `var(--text-primary)`, `var(--action-primary-default)`, `var(--border-width-thin)`, `var(--focus-ring-width)`, etc.) and 4px grid tokens.

### Rule 2 — Single-Source CSS Modules + Shared `_layouts.scss`
- Tailwind CSS and all utility-first CSS frameworks are **prohibited** and permanently removed from this codebase.
- Reusable UI atoms and sections use co-located `*.module.scss` files (`ComponentName.module.scss`); shared page bands, grids, and multi-page card compositions live centrally in `src/styles/_layouts.scss` to prevent duplicate `page.module.scss` files across routes.
- Global SCSS partials (`_primitives.scss`, `_semantic.scss`, `_grid.scss`, `_motion.scss`, `_layouts.scss`) never leak duplicate CSS into `*.module.scss` imports; emit rules once inside `globals.scss`.

### Rule 3 — Strict 4px Grid Spacing & Radii
- Every margin, padding, gap, and dimension aligns strictly to the **4px baseline grid** defined in `src/styles/_grid.scss`:
  - `$space-1` (`0.25rem` / 4px) through `$space-32` (`8rem` / 128px), plus `$space-0-5` (`0.125rem` / 2px optical alignment) and `$hairline-tokens`.
- Border-radius values must use 4px-multiple tokens (`--radius-none`, `--radius-sm` = 4px, `--radius-md` = 8px, `--radius-lg` = 12px, `--radius-xl` = 16px, `--radius-2xl` = 24px, `--radius-full`).

### Rule 4 — Mobile-First Design
- Base styles in every stylesheet target the **smallest mobile viewport first**.
- Progressive enhancements for larger viewports use the mobile-first `min-width` mixins from `src/styles/_grid.scss`:
  - `@include sm` / `@include media-up("sm")` (`min-width: 640px`)
  - `@include md` / `@include media-up("md")` (`min-width: 768px`)
  - `@include lg` / `@include media-up("lg")` (`min-width: 1024px`)
  - `@include xl` / `@include media-up("xl")` (`min-width: 1280px`)
- Desktop-first `max-width` overrides are discouraged. Use `@include container`, `@include grid-12`, `@include col-span(...)`, or `.hk-*` layout primitives.

### Rule 5 — Clean Author & Date Comments
- All architectural documents, style partials, layouts, and component modules begin with a clean header block recording authorship and creation/revision date:
  - **Author**: `Mohit Sharma`
  - **Date**: `YYYY-MM-DD` (e.g., `2026-12-04`)

### Rule 6 — Living Design System Sync (Single Source of Truth)
- **Mandatory Single Source of Truth**: Whenever ANY new primitive/semantic token, SVG icon, reusable UI/section component (`ConditionCard`, `ConditionBookingCard`, `PatientStoryCard`, `AzQuickBar`, `BookingProvider`/`ConsultationModal`), or layout rule is created or refactored, it **MUST simultaneously be registered and rendered on `src/app/design-system/page.tsx`** (`DesignSystemShowcase.tsx`) in both Light and Dark themes.

---

## 3. Theme Injection & Hydration Safety

- `src/styles/globals.scss` automatically iterates over `$semantic-themes` to inject light theme tokens on `:root` and dark theme tokens on `[data-theme="dark"]`.
- `src/app/layout.tsx` imports `@/styles/globals.scss` directly and renders deterministic server/client markup (`<html lang="en" className={...} suppressHydrationWarning>`) wrapped cleanly in `BookingProvider` and `ClinicShell` to guarantee zero React hydration mismatches.
