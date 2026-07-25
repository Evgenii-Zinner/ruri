import type { Child } from 'hono/jsx'

export interface ClusterProps {
  children?: Child
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
  class?: string
  wFull?: boolean
  hFull?: boolean
  [key: string]: any
}

export function Cluster({
  children,
  gap = 4,
  align = 'center',
  justify = 'start',
  class: className = '',
  wFull = false,
  hFull = false,
  ...props
}: ClusterProps) {
  const baseClasses = ['flex', 'flex-wrap']

  if (gap !== undefined) baseClasses.push(`gap-${gap}`)
  if (align) baseClasses.push(`items-${align}`)
  
  if (justify) {
    if (justify === 'between' || justify === 'around' || justify === 'evenly') {
      baseClasses.push(`justify-${justify}`)
    } else {
      baseClasses.push(`justify-${justify}`)
    }
  }

  if (wFull) baseClasses.push('w-full')
  if (hFull) baseClasses.push('h-full')

  const combinedClasses = `${baseClasses.join(' ')} ${className}`.trim()

  return (
    <div class={combinedClasses} {...props}>
      {children}
    </div>
  )
}
