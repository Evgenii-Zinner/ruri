import type { Child } from 'hono/jsx'

export interface GridProps {
  children?: Child
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12 | { sm?: number; md?: number; lg?: number; xl?: number }
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16
  class?: string
  [key: string]: any
}

export function Grid({ children, cols = 1, gap = 6, class: className = '', ...props }: GridProps) {
  const baseClasses = ['grid']

  if (typeof cols === 'number') {
    baseClasses.push(`grid-cols-${cols}`)
  } else if (typeof cols === 'object') {
    baseClasses.push(`grid-cols-${cols.sm || 1}`)
    if (cols.md) baseClasses.push(`md:grid-cols-${cols.md}`)
    if (cols.lg) baseClasses.push(`lg:grid-cols-${cols.lg}`)
    if (cols.xl) baseClasses.push(`xl:grid-cols-${cols.xl}`)
  }

  if (gap !== undefined) baseClasses.push(`gap-${gap}`)

  const combinedClasses = `${baseClasses.join(' ')} ${className}`.trim()

  return (
    <div class={combinedClasses} {...props}>
      {children}
    </div>
  )
}
