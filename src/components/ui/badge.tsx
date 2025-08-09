import * as React from 'react'

type Variant = 'default' | 'secondary' | 'outline'

const variants: Record<Variant, string> = {
  default: 'bg-neutral-900 text-white',
  secondary: 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100',
  outline: 'border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300'
}

export const Badge = ({ className='', children, variant='default' as any, ...props }: any) => (
  <span className={`inline-flex items-center rounded-full text-xs px-2.5 py-1 ${variants[variant] || variants.default} ${className}`} {...props}>
    {children}
  </span>
)
