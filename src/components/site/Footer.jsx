import * as React from 'react'
import { Link } from 'react-router-dom'
import { nav, copy } from '@/lib/kit'

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-5">
        <div className="md:col-span-1">
          <p className="text-lg font-bold">Janes Jeans</p>
          <p className="mt-2 text-sm text-muted-foreground">{copy.footer.newsletterHeading}</p>
        </div>
        {nav.footer.columns.map((col) => (
          <div key={col.heading}>
            <p className="text-sm font-semibold">{col.heading}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t px-4 py-4 text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-4">
          {nav.footer.legal.map((l) => (
            <Link key={l.label} to={l.href} className="hover:text-foreground">
              {l.label}
            </Link>
          ))}
          <span>Demo storefront — no real orders.</span>
        </div>
      </div>
    </footer>
  )
}
