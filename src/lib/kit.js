// Janes Jeans demo-kit fixtures/assets — re-exported from the `@metatoy/janes-jeans`
// kit package (file: dep in dev, pinned semver at deploy). Never hand-author
// product/nav/copy data here — the kit is the single source of truth shared
// across all six multi-stack demos.
import productsData from '@metatoy/janes-jeans/fixtures/products.json'
import navData from '@metatoy/janes-jeans/fixtures/nav.json'
import copyData from '@metatoy/janes-jeans/fixtures/copy.json'

export const products = productsData.products
export const nav = navData
export const copy = copyData

export function findProduct(slugOrId) {
  return products.find((p) => p.slug === slugOrId || p.id === slugOrId)
}

export function formatPrice(cents) {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

const assetModules = import.meta.glob('/node_modules/@metatoy/janes-jeans/assets/*.{svg,jpg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function assetUrl(fileName) {
  const key = `/node_modules/@metatoy/janes-jeans/assets/${fileName}`
  return assetModules[key]
}
