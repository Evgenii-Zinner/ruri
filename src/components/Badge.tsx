import type { Child } from 'hono/jsx'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface BadgeProps {
  children?: Child
  class?: string
  variant?: ThemeVariant | 'success' | 'warning' | 'danger' | 'neutral' | 'default'
  [key: string]: any
}

export function Badge({
  children,
  class: className = '',
  variant = 'default',
  ...props
}: BadgeProps) {
  const { badgeClass: colorClass } = getVariantClasses(variant)

  const badgeClass = `inline-flex items-center font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 rounded-sm backdrop-blur-sm ${colorClass} ${className}`.trim()

  return (
    <span
      class={badgeClass}
      style={{
        boxShadow: '0 0 8px currentColor',
        filter: 'drop-shadow(0 0 3px currentColor)'
      }}
      {...props}
    >
      <span class="opacity-50 mr-1.5">[</span>
      <span class="drop-shadow-[0_0_2px_currentColor]">{children}</span>
      <span class="opacity-50 ml-1.5">]</span>
    </span>
  )
}
