# Migration narrative — `pre-sorb` → `sorb-migrated`

This branch (`pre-sorb`, tag `pre-sorb`) is the **legacy state**: a hand-picked brand
palette hardcoded as literal hex values, no connection to the Sorb token pipeline. A
Figma edit does nothing here — the point of the tag is to have a real "before" to adapt
away from, since the storefront was otherwise built directly against tokens from day one
(see the team-lead handoff note — this branch retroactively creates the legacy state that
build-order step 1 normally produces before wiring).

## What's hardcoded on this branch

- `src/tokens/shadcn-map.css` — every shadcn semantic var (`--primary`, `--background`, …)
  is a literal hex, not `var(--color-*)`.
- `src/components/site/NavBar.jsx` — nav bg/fg/muted-fg + cart-count badge, inline `style={}`.
- `src/components/ui/badge.jsx` — all three badge variants (default/new/sale), inline `style={}`.
- `src/components/ui/card.jsx` — card border color, inline `style={}`.
- `src/pages/Checkout.jsx` — active-step indicator background/foreground/border, inline `style={}`.

15 literal values total across 4 real component-source files (the CSS mapping-layer file
isn't counted — `sorb-seed adapt` is JS/JSX-only, per its own scope).

## `sorb-seed adapt --mode report` — honest numbers

Run against **only real app source**, not the gitignored `src/tokens/generated/` build
artifact (an unscoped `--src` glob picks up that file too and produces noise — see the
gotcha note below):

```
npx sorb-seed adapt --mode report --src 'src/{components,pages,lib}/**/*.{jsx,js}'
```

```
scanned 28 file(s), 15 hardcoded site(s)
  auto: 4   review: 11   unmapped: 0
```

All 15 hits map to a real JJ token id (0 unmapped). 4 resolve to a single unambiguous
candidate (`auto`); 11 have multiple plausible candidates (`review`, confidence 0.6) since
several component tokens/semantic tokens share the same resolved color (e.g. `#ffffff`
matches `color.white`, `button.primary.fg.default`, `badge.fg.default`, `card.bg`, …) —
exactly the collision risk you'd expect from a literal-hex legacy codebase, and exactly
what the adapt tool's `review` bucket exists to flag for human judgment before a codemod
write.

Full detail: `.sorb/adapt-report.json` on this branch (gitignored — regenerate with the
command above).

## Gotcha: default `--src` glob scans generated output

`sorb-seed adapt`'s default `--src` is `src/**/*.{jsx,tsx,js,ts}`, which includes
`src/tokens/generated/tokens.js` (Style-Dictionary output, gitignored, never hand-edited).
That file is one giant flat object of every resolved token value, so an unscoped scan
reports 99–114 "hardcoded sites" that are actually the *token source of truth*, not
technical debt. Always scope `--src` to real component directories
(`src/{components,pages,lib}/**/*.{jsx,js}`) when running this against a Sorb-managed app.

## The diff

`git diff pre-sorb sorb-migrated -- src/tokens/shadcn-map.css src/components/site/NavBar.jsx src/components/ui/badge.jsx src/components/ui/card.jsx src/pages/Checkout.jsx`
is the load-bearing migration diff — literal hex → `var(--color-*)`/`var(--*)` indirection,
restoring the live-preview seam.
