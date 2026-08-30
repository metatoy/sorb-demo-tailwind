import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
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
  default: { background: '#e8632b', color: '#ffffff' },
  new: { background: '#ffa45c', color: '#182440' },
  sale: { background: '#c23b2e', color: '#ffffff' },
  outline: {},
}

function Badge({ className, variant = 'default', ...props }) {
  return <div className={cn(badgeVariants({ variant, className }))} style={variantStyle[variant]} {...props} />
}

export { Badge, badgeVariants }
