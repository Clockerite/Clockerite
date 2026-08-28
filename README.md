# Clockerite

Phase 1 foundation: Astro + TypeScript + Tailwind CSS v4, design tokens for the
light/blue and dark/purple identities, homepage ported from the original static markup.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:4321`).

## What's here

```
src/
  pages/                     → file-based routes; pages compose layouts and sections
  layouts/BaseLayout.astro   → document shell, metadata, theme initialization
  components/
    layout/                  → site-wide header/footer and header-only components
    home/                    → homepage sections and their private components
    effects/                 → reusable visual effects and their client runtime
  scripts/                   → page-global client behavior
  styles/                    → global tokens, base styles, and effect styles
public/
  favicon.svg                → directly served static asset
```

Components are organized by ownership rather than by generic labels such as
`elements` or `sections`. A feature folder may contain its own supporting
components (for example, `home/hero`), while cross-page shell components stay
under `components/layout`.

## Theming

Tokens live in `src/styles/global.css` inside `@theme` (light/blue defaults) and
`[data-theme="dark"]` (dark/purple overrides). Tailwind v4 turns each
`--color-*` variable into utilities automatically (`bg-accent`, `text-primary`,
etc.), so overriding the variable re-themes every utility that uses it — no
duplicate class sets.

The theme button in the header toggles `data-theme` on `<html>` and persists
the choice to `localStorage`. An inline script in `BaseLayout.astro` reads that
preference before paint to avoid a flash of the wrong theme.

## Deliberately not built yet

Per `PROJECT_CONTEXT.md` / `TECHNICAL_CONTEXT.md` Phase 1 scope — no search
overlay, no cinematic entrance, no seasonal effects, no mascot, no portfolio/
blog content system, no auth/commerce. These come in later phases.

## Next steps

1. `npm install && npm run dev` — confirm it runs and looks right
2. Real fonts (currently system font stack; swap `--font-sans` in
   `global.css` once a typeface is chosen per DESIGN_SYSTEM.md §12)
3. Real avatar/profile image
4. `/portfolio/`, `/blog/`, `/projects/`, `/about/`, `/shop/` routes
   (currently linked but not built — Phase 2)
