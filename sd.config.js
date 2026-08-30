import StyleDictionary from 'style-dictionary'
import {
  SORB_RESOLVED,
  SORB_TOKENSET,
  SORB_VERSIONS,
  SORB_SET_META,
  SORB_TAILWIND,
  sorbResolved,
  sorbTokenSet,
  sorbVersions,
  sorbSetMeta,
  sorbTailwind,
} from '@sorb/seed'

// Register Sorb's custom parser + formats before building.
StyleDictionary.registerParser(sorbSetMeta) // lifts per-set $version pre-merge
StyleDictionary.registerFormat({ name: SORB_RESOLVED, format: sorbResolved })
StyleDictionary.registerFormat({ name: SORB_TOKENSET, format: sorbTokenSet })
StyleDictionary.registerFormat({ name: SORB_VERSIONS, format: sorbVersions })
StyleDictionary.registerFormat({ name: SORB_TAILWIND, format: sorbTailwind })

/** @type {import('style-dictionary').Config} */
export default {
  source: [
    'node_modules/@metatoy/janes-jeans/tokens/primitive.json',
    'node_modules/@metatoy/janes-jeans/tokens/semantic.json',
    'node_modules/@metatoy/janes-jeans/tokens/component.json',
  ],
  parsers: [SORB_SET_META],
  platforms: {
    // CSS custom properties the app reads — --color-brand-primary, etc.
    css: {
      transformGroup: 'css',
      buildPath: 'src/tokens/generated/',
      files: [
        { destination: 'variables.css', format: 'css/variables', options: { outputReferences: true } },
      ],
    },
    // Flat TokenSet for @sorb/leaf's SorbProvider (the committed token set).
    js: {
      transformGroup: 'css',
      buildPath: 'src/tokens/generated/',
      files: [{ destination: 'tokens.js', format: SORB_TOKENSET }],
    },
    // The Sorb resolved bindable map — { id, cssVar, value, tier, type }.
    sorb: {
      transformGroup: 'css',
      buildPath: '.sorb/',
      files: [
        { destination: 'resolved.json', format: SORB_RESOLVED },
        { destination: 'versions.json', format: SORB_VERSIONS },
      ],
    },
    // Tailwind v4 theme: `@theme inline { … }` of var(--token) refs from the
    // same resolved tree, so Tailwind utilities (bg-*/rounded-*/…) resolve
    // through the runtime-swappable Sorb vars — live preview, zero TW-specific code.
    tailwind: {
      transformGroup: 'css',
      buildPath: 'src/tokens/generated/',
      files: [{ destination: 'tailwind-theme.css', format: SORB_TAILWIND }],
    },
  },
}
