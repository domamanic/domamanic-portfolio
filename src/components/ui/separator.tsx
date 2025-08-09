import * as React from 'react'

export const Separator = ({ orientation='horizontal', className='', ...props }: any) => {
  const base = 'bg-neutral-200 dark:bg-neutral-800'
  return orientation === 'vertical'
    ? <div className={`${base} w-px ${className}`} {...props} />
    : <div className={`${base} h-px ${className}`} {...props} />
}
