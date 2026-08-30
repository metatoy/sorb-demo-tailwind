import * as React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { assetUrl, formatPrice, copy } from '@/lib/kit'
import { useCart } from '@/lib/cart'

export function Cart() {
  const cart = useCart()
  const navigate = useNavigate()

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">{copy.cart.emptyTitle}</h1>
        <p className="mt-2 text-muted-foreground">{copy.cart.emptyBody}</p>
        <Button asChild className="mt-6">
          <Link to="/shop">{copy.cart.emptyCta}</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{copy.cart.title}</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
        <ul className="divide-y">
          {cart.items.map((item) => (
            <li key={item.key} className="flex items-center gap-4 py-4">
              <img src={assetUrl(item.imageRef)} alt={item.name} className="h-20 w-20 rounded-[var(--card-radius)] object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">Size {item.size}</p>
                <div className="mt-2 flex items-center rounded-[var(--input-radius)] border border-input">
                  <button className="h-8 w-8" onClick={() => cart.setQty(item.key, item.qty - 1)} aria-label="Decrease quantity">
                    −
                  </button>
                  <span className="w-8 text-center text-sm">{item.qty}</span>
                  <button className="h-8 w-8" onClick={() => cart.setQty(item.key, item.qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{formatPrice(item.priceCents * item.qty)}</p>
                <button
                  className="mt-2 text-xs text-muted-foreground underline"
                  onClick={() => cart.removeItem(item.key)}
                >
                  {copy.cart.removeLabel}
                </button>
              </div>
            </li>
          ))}
        </ul>

        <Card>
          <CardHeader>
            <CardTitle>{copy.cart.subtotalLabel}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{formatPrice(cart.subtotalCents)}</p>
            <p className="mt-2 text-xs text-muted-foreground">{copy.cart.shippingNote}</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={() => navigate('/checkout')}>
              {copy.cart.checkoutCta}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
