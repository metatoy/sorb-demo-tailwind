// One-off capture script for the two committed theme moments (Indigo Classic →
// Acid Wash). Not part of the build; run manually against a live `npm run dev`
// + `sorb dev --port 7781`. Not wired into package.json scripts.
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const APP = process.env.APP_URL ?? 'http://127.0.0.1:5174'
const BRIDGE = process.env.BRIDGE_URL ?? 'http://127.0.0.1:7781'
const OUT = new URL('../screenshots/', import.meta.url)
mkdirSync(OUT, { recursive: true })

const acidWash = JSON.parse(readFileSync(new URL('../../sorb-demo-kit/tokens/variants/acid-wash.json', import.meta.url)))
const flat = {}
for (const [name, tok] of Object.entries(acidWash.color)) flat[`color-${name}`] = tok.$value

async function postPreview(body) {
  const res = await fetch(`${BRIDGE}/preview`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  return res.json()
}

async function shoot(page, url, outFile) {
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.screenshot({ path: fileURLToPath(new URL(outFile, OUT)), fullPage: false })
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } })

// Indigo Classic — committed tokens, no preview.
await shoot(page, `${APP}/`, 'home-indigo-classic.png')
await shoot(page, `${APP}/product/high-rise-straight-indigo`, 'pdp-indigo-classic.png')

// Acid Wash — pushed as a preview.
const { id } = await postPreview(flat)
await shoot(page, `${APP}/?preview=${id}`, 'home-acid-wash.png')
await shoot(page, `${APP}/product/high-rise-straight-indigo?preview=${id}`, 'pdp-acid-wash.png')

await fetch(`${BRIDGE}/preview/${id}`, { method: 'DELETE' })
await browser.close()
console.log('wrote screenshots/{home,pdp}-{indigo-classic,acid-wash}.png')
