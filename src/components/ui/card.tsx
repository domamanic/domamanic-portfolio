import * as React from 'react'

export const Card = ({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 ${className}`} {...props} />
)

export const CardHeader = ({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`p-4 sm:p-5 ${className}`} {...props} />
)

export const CardTitle = ({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <h3 className={`font-semibold tracking-tight ${className}`} {...props} />
)

export const CardContent = ({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`p-4 sm:p-5 ${className}`} {...props} />
)
