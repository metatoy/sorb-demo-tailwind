import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Card, CardContent } from '@/components/ui/card'
import { formatPrice, copy } from '@/lib/kit'
import { useCart } from '@/lib/cart'

const REGIONS = ['Minnesota', 'California', 'New York', 'Texas', 'Washington']

export function Checkout() {
  const [step, setStep] = React.useState(0)
  const [region, setRegion] = React.useState(REGIONS[0])
  const [shipping, setShipping] = React.useState('standard')
  const [errors, setErrors] = React.useState({})
  const cart = useCart()
  const navigate = useNavigate()
  const steps = copy.checkout.steps

  const [form, setForm] = React.useState({ name: '', address: '', city: '', zip: '' })

  const validateShipping = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.address.trim()) next.address = 'Address is required'
    if (!form.city.trim()) next.city = 'City is required'
    if (!/^\d{5}$/.test(form.zip)) next.zip = 'Enter a 5-digit ZIP'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const next = () => {
    if (step === 0 && !validateShipping()) return
    setStep((s) => Math.min(steps.length - 1, s + 1))
  }

  const placeOrder = () => {
    cart.clear()
    toast.success(copy.checkout.orderConfirmedTitle, { description: copy.checkout.orderConfirmedBody })
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold">{copy.checkout.title}</h1>

      <ol className="mt-6 flex gap-4 text-sm">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-2 ${i === step ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full border text-xs"
              style={i <= step ? { background: 'var(--color-brand)', color: 'var(--color-brand-contrast)', borderColor: 'var(--color-brand)' } : {}}
            >
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>

      <Card className="mt-8">
        <CardContent className="pt-6">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-medium">{copy.checkout.shippingHeading}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="zip">ZIP</Label>
                  <Input id="zip" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} aria-invalid={!!errors.zip} />
                  {errors.zip && <p className="mt-1 text-xs text-destructive">{errors.zip}</p>}
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} aria-invalid={!!errors.address} />
                  {errors.address && <p className="mt-1 text-xs text-destructive">{errors.address}</p>}
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} aria-invalid={!!errors.city} />
                  {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city}</p>}
                </div>
                <div>
                  <Label htmlFor="region">{copy.checkout.regionLabel}</Label>
                  <Select value={region} onValueChange={setRegion}>
                    <SelectTrigger id="region">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {REGIONS.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>{copy.checkout.shippingMethodLabel}</Label>
                <RadioGroup value={shipping} onValueChange={setShipping} className="mt-2">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="standard" id="ship-standard" />
                    <Label htmlFor="ship-standard" className="font-normal">Standard (5–7 days) — free</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="express" id="ship-express" />
                    <Label htmlFor="ship-express" className="font-normal">Express (2 days) — $12.00</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-lg font-medium">{copy.checkout.paymentHeading}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="card">Card number (demo)</Label>
                  <Input id="card" placeholder="4242 4242 4242 4242" disabled />
                </div>
                <div>
                  <Label htmlFor="exp">Expiry</Label>
                  <Input id="exp" placeholder="MM/YY" disabled />
                </div>
                <div>
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" disabled />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-lg font-medium">{copy.checkout.reviewHeading}</h2>
              <ul className="mt-4 divide-y text-sm">
                {cart.items.map((i) => (
                  <li key={i.key} className="flex justify-between py-2">
                    <span>
                      {i.name} × {i.qty}
                    </span>
                    <span>{formatPrice(i.priceCents * i.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between text-sm font-semibold">
                <span>Total</span>
                <span>{formatPrice(cart.subtotalCents)}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 flex justify-between">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
          Back
        </Button>

        {step < steps.length - 1 ? (
          <Button onClick={next}>Continue</Button>
        ) : (
          <Dialog>
            <DialogTrigger asChild>
              <Button>{copy.checkout.placeOrderCta}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{copy.checkout.confirmDialogTitle}</DialogTitle>
                <DialogDescription>{copy.checkout.confirmDialogBody}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={placeOrder}>{copy.checkout.placeOrderCta}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
