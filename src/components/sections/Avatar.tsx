import type { Child, JSX } from 'hono/jsx'
import { Hex } from '../core/Hex'
import type { ThemeVariant } from '../core/theme'

/**
 * Props for the sci-fi styled Avatar component.
 */
export interface AvatarProps extends JSX.HTMLAttributes {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  variant?: ThemeVariant
  status?: 'online' | 'away' | 'busy' | 'offline'
  glow?: boolean
  fallback?: Child
  class?: string
}

/**
 * Node/operative user avatar component rendered inside a tactical flat-top hexagon frame with status indicators.
 */
export function Avatar({
  src,
  alt = '',
  size = 'md',
  variant = 'default',
  status,
  glow = false,
  fallback,
  class: className = '',
  ...props
}: AvatarProps) {
  const fallbackText = fallback || (alt ? alt.charAt(0).toUpperCase() : '?')

  return (
    <Hex
      size={size}
      variant={variant}
      src={src}
      label={undefined}
      fallback={fallbackText}
      status={status}
      glow={glow}
      class={`group/avatar ${className}`.trim()}
      {...props}
    />
  )
}
