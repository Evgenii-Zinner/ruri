import type { Child } from 'hono/jsx'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface BadgeProps {
  children?: Child
  class?: string
  variant?: ThemeVariant | 'success' | 'warning' | 'danger' | 'neutral' | 'default'
  glow?: boolean
  blink?: boolean
  [key: string]: any
}

export function Badge({
  children,
  class: className = '',
  variant = 'default',
  glow = false,
  blink = false,
  ...props
}: BadgeProps) {
  const { badgeClass: colorClass } = getVariantClasses(variant)

  const isCritical = variant === 'danger' || variant === 'warning'
  const blinkClass = blink ? (isCritical ? 'ruri-badge-blink-sharp' : 'ruri-badge-blink-soft') : ''
  const badgeClass = `inline-flex items-center font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 rounded-sm backdrop-blur-sm ${colorClass} ${blinkClass} ${className}`.trim()

  const glowStyles = (glow && !blink) ? {
    boxShadow: '0 0 8px currentColor',
    filter: 'drop-shadow(0 0 3px currentColor)'
  } : {}

  return (
    <span
      class={badgeClass}
      style={glowStyles}
      {...props}
    >
      <span class="opacity-50 mr-1.5">[</span>
      <span class={(glow || blink) ? 'drop-shadow-[0_0_2px_currentColor]' : ''}>{children}</span>
      <span class="opacity-50 ml-1.5">]</span>
    </span>
  )
}
