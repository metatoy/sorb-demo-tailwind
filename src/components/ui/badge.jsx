import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-[var(--badge-radius)] border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent',
        new: 'border-transparent',
        sale: 'border-transparent',
        outline: 'text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

const variantStyle = {
  default: { background: 'var(--badge-bg-default)', color: 'var(--badge-fg-default)' },
  new: { background: 'var(--badge-bg-new)', color: 'var(--badge-fg-new)' },
  sale: { background: 'var(--badge-bg-sale)', color: 'var(--badge-fg-sale)' },
  outline: {},
}

function Badge({ className, variant = 'default', ...props }) {
  return <div className={cn(badgeVariants({ variant, className }))} style={variantStyle[variant]} {...props} />
}

export { Badge, badgeVariants }
