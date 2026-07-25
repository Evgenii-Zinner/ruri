import type { Child } from 'hono/jsx'

export type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'hgroup'

export interface TextProps {
  as?: TextTag
  children?: Child
  class?: string
  glow?: boolean
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'muted' | 'default'
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
  font?: 'sans' | 'mono'
  transform?: 'uppercase' | 'lowercase' | 'capitalize' | 'normal-case'
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold'
  tracking?: 'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest'
  opacity?: 50 | 60 | 65 | 70 | 75 | 80 | 85 | 90 | 100
  italic?: boolean
  align?: 'left' | 'center' | 'right' | 'justify'
  [key: string]: any
}

export function Text({
  as: Tag = 'p',
  children,
  class: className = '',
  glow = false,
  variant,
  size,
  font,
  transform,
  weight,
  tracking,
  opacity,
  italic,
  align,
  ...props
}: TextProps) {
  const isHeading = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(Tag)
  const glowClass = glow || isHeading ? 'ruri-glow-text' : ''
  
  const baseClasses = [glowClass]

  if (variant === 'primary') baseClasses.push('text-ruriPrimary')
  else if (variant === 'success') baseClasses.push('text-ruriSuccess')
  else if (variant === 'warning') baseClasses.push('text-ruriWarning')
  else if (variant === 'danger') baseClasses.push('text-ruriDanger')
  else if (variant === 'info') baseClasses.push('text-ruriInfo')
  else if (variant === 'muted') baseClasses.push('text-ruriOnSurfaceMuted')
  // default has no extra color class

  if (size) baseClasses.push(`text-${size}`)
  if (font) baseClasses.push(`font-${font}`)
  if (transform) baseClasses.push(transform)
  if (weight) baseClasses.push(`font-${weight}`)
  if (tracking) baseClasses.push(`tracking-${tracking}`)
  if (opacity) baseClasses.push(`opacity-${opacity}`)
  if (italic) baseClasses.push('italic')
  if (align) baseClasses.push(`text-${align}`)

  const combinedClasses = `${baseClasses.filter(Boolean).join(' ')} ${className}`.trim()

  return (
    <Tag class={combinedClasses || undefined} {...props}>
      {children}
    </Tag>
  )
}
