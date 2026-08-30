import * as React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, User } from 'lucide-react'
import { nav } from '@/lib/kit'
import { useCart } from '@/lib/cart'

export function NavBar() {
  const { items } = useCart()
  const count = items.reduce((n, i) => n + i.qty, 0)

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{ background: 'var(--nav-bg)', color: 'var(--nav-fg)' }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold tracking-tight">
          Janes Jeans
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {nav.primary.map((section) => (
            <Link
              key={section.label}
              to={section.href}
              className="transition-colors hover:opacity-80"
              style={{ color: 'var(--nav-fg-muted)' }}
            >
              {section.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/account" aria-label="Account" className="opacity-90 hover:opacity-100">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative opacity-90 hover:opacity-100">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span
                className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold"
                style={{ background: 'var(--color-accent)', color: 'var(--color-accent-contrast)' }}
              >
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
