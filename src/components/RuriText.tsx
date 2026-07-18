import type { Child } from 'hono/jsx'

export type RuriTextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'hgroup'

export interface RuriTextProps {
  as?: RuriTextTag
  children?: Child
  class?: string
  glow?: boolean
  [key: string]: any
}

export function RuriText({ as: Tag = 'p', children, class: className = '', glow = false, ...props }: RuriTextProps) {
  const isHeading = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(Tag)
  const glowClass = (glow || isHeading) ? 'ruri-glow-text' : ''
  const combinedClasses = `${glowClass} ${className}`.trim()

  return (
    <Tag class={combinedClasses || undefined} {...props}>
      {children}
    </Tag>
  )
}
