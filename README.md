# sorb-demo-tailwind

Janes Jeans on **Tailwind v4 + shadcn/ui** — a Sorb multi-stack demo storefront (P1 of
`spec/sorb/demo-sites-multistack.md`). Full storefront (home · shop · PDP · cart ·
checkout · account) on real shadcn components, themed entirely through Sorb-managed CSS
custom properties. See `CLAUDE.md` for the token-pipeline mechanics and hard rules.

## Live-preview proof

Pushing a token change through the Sorb bridge (`sorb dev` locally, hosted bridge in
prod) re-themes the running app **live, in place, no reload** — including
Tailwind-*utility*-styled elements (`bg-primary`, `text-foreground`, …), not just
inline-styled ones. Verified end-to-end: `POST /preview` on the bridge → load the app at
`?preview=<id>` → `PUT /preview/:id` updates apply within one poll interval (1.5s) with
zero navigation.

## Migration narrative — `pre-sorb` → `sorb-migrated`

This repo also carries a retroactively-built **legacy state** to make the "hardcoded app
→ Sorb-migrated app" story concrete (the actual build here went token-first, so this
branch exists specifically to give `sorb-seed adapt` something real to report on):

- **`pre-sorb` branch/tag** — hardcodes 15 literal hex values across 4 real
  component-source files (`src/components/site/NavBar.jsx`, `src/components/ui/badge.jsx`,
  `src/components/ui/card.jsx`, `src/pages/Checkout.jsx`) plus the shadcn semantic-var
  mapping layer (`src/tokens/shadcn-map.css`) — no `var(--color-*)` indirection, a Figma
  edit does nothing. Full writeup: `docs/migration-report.md` on that branch.
- **`sorb-migrated` tag** — sits at `main`'s HEAD (this branch), the fully token-driven
  state.
- **`npx sorb-seed adapt --mode report --src 'src/{components,pages,lib}/**/*.{jsx,js}'`**
  against `pre-sorb` (excluding the gitignored `src/tokens/generated/` build artifact,
  which otherwise produces ~100 false-positive "hardcoded" hits — it's the *resolved
  token set*, not technical debt): **28 files scanned, 15 hardcoded sites, 4 auto / 11
  review / 0 unmapped.** All 15 map to a real Janes Jeans token id; the `review` bucket is
  mostly brand-color/`#ffffff` collisions across multiple plausible token candidates —
  exactly the ambiguity a human should resolve before a codemod write.
- **The diff that IS the migration artifact:**
  `git diff pre-sorb sorb-migrated -- src/tokens/shadcn-map.css src/components/site/NavBar.jsx src/components/ui/badge.jsx src/components/ui/card.jsx src/pages/Checkout.jsx`
  — literal hex → `var(--color-*)`/`var(--*)` indirection, restoring the live-preview seam.

## Theme moments

Two committed re-theme states, captured via `scripts/theme-moments.mjs` (Playwright,
manual-run — not wired into `npm run` scripts):

| | Home | PDP |
|---|---|---|
| Indigo Classic (committed) | `screenshots/home-indigo-classic.png` | `screenshots/pdp-indigo-classic.png` |
| Acid Wash (pushed as a preview) | `screenshots/home-acid-wash.png` | `screenshots/pdp-acid-wash.png` |

Re-run: `APP_URL=http://127.0.0.1:5173 node scripts/theme-moments.mjs` against a live
`npm run dev` + `sorb dev --port 7781`.
