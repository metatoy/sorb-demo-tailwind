import * as React from 'react'
import { useSearchParams } from 'react-router-dom'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from '@/components/ui/pagination'
import { ProductCard } from '@/components/site/ProductCard'
import { products, copy } from '@/lib/kit'

const PAGE_SIZE = 8

export function Shop() {
  const [params] = useSearchParams()
  const [fits, setFits] = React.useState(new Set())
  const [maxPrice, setMaxPrice] = React.useState([15000])
  const [sort, setSort] = React.useState(copy.shop.sortOptions[0])
  const [page, setPage] = React.useState(1)

  const allFits = Array.from(new Set(products.map((p) => p.fit))).sort()

  const toggleFit = (fit) => {
    setFits((prev) => {
      const next = new Set(prev)
      next.has(fit) ? next.delete(fit) : next.add(fit)
      return next
    })
    setPage(1)
  }

  let filtered = products.filter((p) => p.priceCents <= maxPrice[0])
  if (fits.size > 0) filtered = filtered.filter((p) => fits.has(p.fit))
  if (sort === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.priceCents - b.priceCents)
  if (sort === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.priceCents - a.priceCents)

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{copy.shop.title}</h1>
      {params.get('category') && (
        <p className="mt-1 text-sm text-muted-foreground">Category: {params.get('category')}</p>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
        <aside>
          <p className="text-sm font-semibold">{copy.shop.filterHeading}</p>

          <div className="mt-4 space-y-2">
            {allFits.map((fit) => (
              <div key={fit} className="flex items-center gap-2">
                <Checkbox id={`fit-${fit}`} checked={fits.has(fit)} onCheckedChange={() => toggleFit(fit)} />
                <Label htmlFor={`fit-${fit}`} className="cursor-pointer text-sm font-normal">
                  {fit}
                </Label>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Label className="text-sm">Max price: ${(maxPrice[0] / 100).toFixed(0)}</Label>
            <Slider
              className="mt-3"
              min={5000}
              max={15000}
              step={500}
              value={maxPrice}
              onValueChange={(v) => {
                setMaxPrice(v)
                setPage(1)
              }}
            />
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{filtered.length} results</p>
            <div className="flex items-center gap-2">
              <Label className="text-sm">{copy.shop.sortLabel}</Label>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {copy.shop.sortOptions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <p className="mt-10 text-center text-muted-foreground">{copy.shop.emptyState}</p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {pageItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Pagination className="mt-10">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious onClick={() => setPage((p) => Math.max(1, p - 1))} />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <PaginationItem key={n}>
                    <PaginationLink isActive={n === page} onClick={() => setPage(n)}>
                      {n}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext onClick={() => setPage((p) => Math.min(totalPages, p + 1))} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </div>
    </div>
  )
}
