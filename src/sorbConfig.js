import { tokens } from './tokens/generated/tokens'

// One leaf SorbConfig shared by the running app (main.jsx) AND every Storybook
// story (.storybook/preview.jsx). Local dev talks to `sorb dev` on
// localhost:7781; a hosted build talks to Sorb Cloud's bridge with a
// read-only publishable key. Env-driven per Plugin-UX U4 — nothing hardcoded.

const env = import.meta.env

const origin = env.VITE_SORB_ORIGIN ?? 'http://localhost:7781'
const key = env.VITE_SORB_KEY || undefined
const previewEnabled = env.VITE_SORB_PREVIEW === 'on' || Boolean(key) || env.MODE !== 'production'

const isLocal = (o) => !o || /^https?:\/\/(localhost|127\.0\.0\.1|\[?::1\]?)(:|\/|$)/.test(o)
const allowedOrigins = [origin, env.VITE_SORB_DEMO_ORIGIN].filter((o) => !isLocal(o))

/** @type {import('@sorb/leaf').SorbConfig} */
export const sorbConfig = {
  namespace: 'jj-tailwind',
  tokens,
  preview: {
    enabled: previewEnabled,
    origin,
    key,
    allowedOrigins,
    pollInterval: 1500,
    // Vocabulary/contract guard. The SORB_TAILWIND emit's dominant themable
    // namespace is `color-*` (shadcn's semantic vars — --background/--primary/
    // etc — are *mapped from* this set in shadcn-map.css), so a preview push
    // carrying zero `color-*` keys is almost certainly the wrong project.
    expectPrefixes: ['color-'],
  },
}
