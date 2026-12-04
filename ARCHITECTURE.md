<!--
  Homeokriti Frontend Architecture & Styling Standards
  Author: Mohit Sharma
  Date: 2026-12-03
-->

# Homeokriti Frontend Architecture

This document defines the mandatory styling, layout, and code-authoring standards for `homeokriti-app`. Every contributor and automated tool must adhere to these rules without exception.

---

## 1. Directory Structure

```text
src/
├── app/                    # Next.js App Router pages, layouts, and page-level *.module.scss
│   ├── layout.tsx          # Root layout loading @/styles/globals.scss (zero hydration drift)
│   ├── page.tsx
│   └── page.module.scss
├── components/             # Reusable UI components paired with *.module.scss
│   └── ui/
│       ├── Button.tsx
│       ├── Button.module.scss
│       └── index.ts
├── lib/                    # Framework-agnostic utilities (e.g., cn.ts)
└── styles/                 # Enterprise modular SCSS token & layout layer
    ├── _primitives.scss    # 10-shade (50–900) raw color palettes
    ├── _semantic.scss      # Light & dark theme semantic token maps
    ├── _grid.scss          # 4px spacing scale, 4px-multiple radii, mobile-first mixins, 12-col grid
    └── globals.scss        # Single global entry emitting :root, [data-theme='dark'], reset, and grid
```

---

## 2. Mandatory Styling Rules

### Rule 1 — Zero Hardcoded Hex Colors in Components
- **Never** write raw hex values (`#ffffff`, `#236432`, etc.), `rgb()`, or `hsl()` literals inside any `*.tsx` file or component `*.module.scss` file.
- Raw hex colors live **exclusively** inside `src/styles/_primitives.scss`.
- Semantic role mapping lives **exclusively** inside `src/styles/_semantic.scss`, referencing `_primitives.scss` via `primitive($palette, $shade)`.
- Components must reference semantic CSS custom properties (`var(--bg-surface-default)`, `var(--text-primary)`, `var(--action-primary-default)`, `var(--status-success-bg)`, etc.).

### Rule 2 — Strictly Use CSS Variables and `*.module.scss`
- Tailwind CSS and all utility-first CSS frameworks are **prohibited** and permanently removed from this codebase.
- All component and route styling must live in co-located `*.module.scss` files (`ComponentName.module.scss`).
- Component stylesheets must consume CSS custom properties (`var(--...)`) for colors, spacing, radii, typography, and motion so light and dark themes (`:root` and `[data-theme='dark']`) work automatically without component recompilation.
- Global SCSS partials (`_primitives.scss`, `_semantic.scss`, `_grid.scss`) must remain **pure** (variables, maps, functions, mixins only) so `@use "grid" as *;` inside `*.module.scss` never emits duplicate CSS.

### Rule 3 — Strict 4px Grid Spacing & Radii
- Every margin, padding, gap, and dimension must align strictly to the **4px baseline grid** defined in `src/styles/_grid.scss`:
  - `$space-1` (`0.25rem` / 4px) through `$space-32` (`8rem` / 128px), exposed globally as `--space-0` through `--space-32`.
- Border-radius values must use 4px-multiple tokens (`--radius-none`, `--radius-sm` = 4px, `--radius-md` = 8px, `--radius-lg` = 12px, `--radius-xl` = 16px, `--radius-2xl` = 24px, `--radius-full`).
- Avoid arbitrary pixel values (e.g., `13px`, `18px`) in spacing or radii.

### Rule 4 — Mobile-First Design
- Base styles in every `*.module.scss` file must target the **smallest mobile viewport first**.
- Progressive enhancements for larger viewports must use the mobile-first `min-width` mixins from `src/styles/_grid.scss`:
  - `@include sm` (`min-width: 640px`)
  - `@include md` (`min-width: 768px`)
  - `@include lg` (`min-width: 1024px`)
  - `@include xl` (`min-width: 1280px`)
- Desktop-first `max-width` overrides are discouraged. Use the 12-column container grid mixins (`@include container`, `@include grid-12`, `@include col-span(...)`) or global `.container` / `.grid-12` classes for page structure.

### Rule 5 — Clean Author & Date Comments
- All architectural documents, style partials, layouts, and component modules must begin with a clean header block recording authorship and creation/revision date:
  - **Author**: `Mohit Sharma`
  - **Date**: `YYYY-MM-DD` (e.g., `2026-12-03`)

### Rule 6 — Living Design System Sync (Single Source of Truth)
- **Mandatory Single Source of Truth**: Whenever ANY new primitive/semantic color token, new SVG icon in `src/components/icons/Icons.tsx`, or new reusable UI/section component (`src/components/ui/` or `src/components/sections/`) is created anywhere in the project, it **MUST simultaneously be registered and rendered on `src/app/design-system/page.tsx`** (or its interactive client view `DesignSystemShowcase.tsx` rendered by `page.tsx`) in the same task.
- The `/design-system` page must never fall behind production. Every public PR or feature task introducing tokens, icons, or reusable components is incomplete until `/design-system` visibly showcases and documents them in both Light and Dark themes.

---

## 3. Theme Injection & Hydration Safety

- `src/styles/globals.scss` automatically iterates over `$semantic-themes` to inject light theme tokens on `:root` and dark theme tokens on `[data-theme="dark"]`.
- `src/app/layout.tsx` imports `@/styles/globals.scss` directly and renders deterministic server/client markup (`<html lang="en" className={...} suppressHydrationWarning>`) to guarantee zero React hydration mismatches.
