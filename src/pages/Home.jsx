import * as React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/site/ProductCard'
import { products, copy } from '@/lib/kit'

export function Home() {
  const featured = products.slice(0, 4)
  const newWashes = products.filter((p) => p.badge === 'new wash').slice(0, 4)

  return (
    <div>
      <section className="border-b bg-secondary/30">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">{copy.hero.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{copy.hero.headline}</h1>
            <p className="mt-4 max-w-md text-muted-foreground">{copy.hero.subhead}</p>
            <div className="mt-6 flex gap-3">
              <Button asChild size="lg">
                <Link to="/shop">{copy.hero.primaryCta}</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/shop?view=fits">{copy.hero.secondaryCta}</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[var(--card-radius)] bg-primary/10 p-10 text-center text-sm text-muted-foreground">
            Denim hero imagery
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold">{copy.sections.featuredTitle}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold">{copy.sections.newWashesTitle}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {newWashes.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="border-t bg-secondary/30">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="text-2xl font-semibold">{copy.sections.aboutTeaserTitle}</h2>
          <p className="mt-3 text-muted-foreground">{copy.sections.aboutTeaserBody}</p>
        </div>
      </section>
    </div>
  )
}
