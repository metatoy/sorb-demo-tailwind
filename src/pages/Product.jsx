import * as React from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { findProduct, assetUrl, formatPrice, copy } from '@/lib/kit'
import { useCart } from '@/lib/cart'

export function Product() {
  const { id } = useParams()
  const product = findProduct(id)
  const cart = useCart()
  const [size, setSize] = React.useState(product?.sizes?.[0])
  const [qty, setQty] = React.useState(1)

  if (!product) {
    return <div className="mx-auto max-w-6xl px-4 py-16">Product not found.</div>
  }

  const handleAdd = () => {
    cart.addItem(product, size, qty)
    toast.success(copy.product.toastAdded, { description: `${product.name} · ${size}` })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-[var(--card-radius)] bg-muted">
          <img src={assetUrl(product.imageRef)} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div>
          {product.badge && <Badge variant={product.badge === 'new wash' ? 'new' : 'default'}>{product.badge}</Badge>}
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-1 text-muted-foreground">
            {product.fit} · {product.wash}
          </p>
          <p className="mt-4 text-2xl font-semibold">{formatPrice(product.priceCents)}</p>

          <div className="mt-6">
            <p className="text-sm font-medium">{copy.product.sizeLabel}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-9 min-w-9 rounded-[var(--input-radius)] border px-3 text-sm transition-colors ${
                    s === size ? 'border-primary bg-primary text-primary-foreground' : 'border-input hover:bg-accent'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{copy.product.sizeHelp}</p>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <p className="text-sm font-medium">{copy.product.quantityLabel}</p>
            <div className="flex items-center rounded-[var(--input-radius)] border border-input">
              <button className="h-9 w-9" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button className="h-9 w-9" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button size="lg" onClick={handleAdd}>
              {copy.product.addToCart}
            </Button>
            <Button size="lg" variant="secondary">
              {copy.product.buyNow}
            </Button>
          </div>

          <Tabs defaultValue="details" className="mt-10">
            <TabsList>
              <TabsTrigger value="details">{copy.product.tabs.details}</TabsTrigger>
              <TabsTrigger value="care">{copy.product.tabs.care}</TabsTrigger>
              <TabsTrigger value="reviews">{copy.product.tabs.reviews}</TabsTrigger>
            </TabsList>
            <TabsContent value="details">
              <Accordion type="single" collapsible>
                <AccordionItem value="fit">
                  <AccordionTrigger>Fit &amp; wash</AccordionTrigger>
                  <AccordionContent>
                    {product.fit} fit, {product.wash} wash. True to size — see the size guide above.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="fabric">
                  <AccordionTrigger>Fabric</AccordionTrigger>
                  <AccordionContent>98% cotton, 2% elastane. 12oz denim.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>
            <TabsContent value="care">
              <p className="text-sm text-muted-foreground">{copy.product.careBody}</p>
            </TabsContent>
            <TabsContent value="reviews">
              <p className="text-sm text-muted-foreground">No reviews yet in this demo.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
