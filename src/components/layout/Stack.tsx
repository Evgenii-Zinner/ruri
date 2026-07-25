import type { Child } from 'hono/jsx'

export interface StackProps {
  children?: Child
  direction?: 'row' | 'col'
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
  wrap?: boolean
  wFull?: boolean
  hFull?: boolean
  class?: string
  [key: string]: any
}

export function Stack({
  children,
  direction = 'col',
  gap = 4,
  align,
  justify,
  wrap = false,
  wFull = true,
  hFull = false,
  class: className = '',
  ...props
}: StackProps) {
  const baseClasses = ['flex']
  
  if (direction === 'col') baseClasses.push('flex-col')
  else baseClasses.push('flex-row')

  if (gap !== undefined) baseClasses.push(`gap-${gap}`)
  
  if (align === 'start') baseClasses.push('items-start')
  else if (align === 'center') baseClasses.push('items-center')
  else if (align === 'end') baseClasses.push('items-end')
  else if (align === 'stretch') baseClasses.push('items-stretch')
  else if (align === 'baseline') baseClasses.push('items-baseline')

  if (justify === 'start') baseClasses.push('justify-start')
  else if (justify === 'center') baseClasses.push('justify-center')
  else if (justify === 'end') baseClasses.push('justify-end')
  else if (justify === 'between') baseClasses.push('justify-between')
  else if (justify === 'around') baseClasses.push('justify-around')
  else if (justify === 'evenly') baseClasses.push('justify-evenly')

  if (wrap) baseClasses.push('flex-wrap')
  if (wFull) baseClasses.push('w-full')
  if (hFull) baseClasses.push('h-full')

  const combinedClasses = `${baseClasses.join(' ')} ${className}`.trim()

  return (
    <div class={combinedClasses} {...props}>
      {children}
    </div>
  )
}
