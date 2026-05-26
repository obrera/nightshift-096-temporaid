import type { ComponentProps } from 'react'

import { cn } from '@/core/util/utils'

export function SelectNative({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'mt-1 h-9 w-full rounded-md border border-slate-700 bg-slate-950 px-2 text-xs text-slate-100 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20',
        className,
      )}
      {...props}
    />
  )
}
