import * as React from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { assetUrl, formatPrice } from '@/lib/kit'

const badgeVariant = (badge) => {
  if (!badge) return null
  if (badge === 'new wash') return 'new'
  if (badge === 'sale') return 'sale'
  return 'default'
}

export function ProductCard({ product }) {
  const variant = badgeVariant(product.badge)
  return (
    <Link to={`/product/${product.slug}`}>
      <Card className="overflow-hidden transition-transform hover:-translate-y-0.5">
        <div className="relative aspect-[4/5] bg-muted">
          <img
            src={assetUrl(product.imageRef)}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          {variant && (
            <Badge variant={variant} className="absolute left-2 top-2">
              {product.badge}
            </Badge>
          )}
        </div>
        <CardContent className="pt-4">
          <p className="text-sm font-medium">{product.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {product.fit} · {product.wash}
          </p>
          <p className="mt-2 text-sm font-semibold">{formatPrice(product.priceCents)}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
