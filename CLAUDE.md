# CLAUDE.md — sorb-demo-tailwind

`sorb-demo-tailwind` — Janes Jeans on Tailwind v4 + shadcn/ui, a Sorb multi-stack demo
storefront (P1 of `spec/sorb/demo-sites-multistack.md`).

## What this is

A full Janes Jeans storefront (home · shop · PDP · cart · checkout · account) built on
real shadcn/ui components + Tailwind v4 utilities, themed entirely through Sorb-managed
CSS custom properties. Pushing a token change through the Sorb bridge (local `sorb dev`
or the hosted bridge) re-themes the running app live — including Tailwind-utility-styled
elements (`bg-primary`, `text-foreground`, …), not just inline-styled ones.

## Token pipeline

`npm run tokens` (Style Dictionary, config `sd.config.js`) reads the `@metatoy/janes-jeans`
kit's DTCG tree (`primitive.json` → `semantic.json` → `component.json`) and emits:

- `src/tokens/generated/variables.css` — the committed `--color-*`/`--radius-*`/… vars
- `src/tokens/generated/tailwind-theme.css` — Tailwind v4 `@theme inline` JJ token entries
  (`SORB_TAILWIND` format from `@sorb/seed`)
- `src/tokens/generated/tokens.js` — flat TokenSet consumed by `SorbProvider`
- `.sorb/resolved.json` / `.sorb/versions.json` — the bindable map + version stamp

A **hand-authored mapping layer** (not Style-Dictionary output — edit directly, keep in
sync with `variables.css`) bridges shadcn's semantic vocabulary onto the JJ vars:

- `src/tokens/shadcn-map.css` — `--background`/`--primary`/`--ring`/… → `var(--color-*)`
- `src/tokens/shadcn-theme.css` — the Tailwind `@theme inline` block that turns those into
  `bg-primary`/`text-foreground`/`border-input`/… utility classes

Import order in `src/index.css` matters: `tailwindcss` → `variables.css` → `shadcn-map.css`
→ `tailwind-theme.css` (JJ) → `shadcn-theme.css` (shadcn utilities).

## Hard rules

- **JavaScript only — never TypeScript.** All components are `.jsx`, hand-authored shadcn
  ports (no shadcn CLI TS scaffolds).
- **npm only — never pnpm** in this directory (standalone repo, not part of the pnpm
  workspace).
- Don't commit generated outputs (`.sorb/`, `src/tokens/generated/`, `dist/`,
  `storybook-static/`) — only sources.
- Don't hand-edit `src/tokens/generated/*` — always regenerate via `npm run tokens`.
- Commit/push only when asked. This repo has never been pushed to a remote — local-only
  by design per the P1 build-run instructions (no GitHub repo, no deploys).

## Local dev

```
npm install
npm run tokens        # generate variables.css / tailwind-theme.css / tokens.js
npm run dev           # Vite on :5173 (falls back to next free port on collision)
npm run sorb          # sorb dev bridge on :7781 (namespace jj-tailwind)
```

Push a token change through the bridge (`POST /preview` with a flat `{ "color-brand":
"#..." }` body), then open the app with `?preview=<id>` — the SorbProvider polls and
applies token updates live, in place, with no reload.
