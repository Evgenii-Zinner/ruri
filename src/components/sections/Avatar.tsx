import type { Child } from 'hono/jsx'
import { Hex } from '../core/Hex'


export interface AvatarProps {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  status?: 'online' | 'away' | 'busy' | 'offline'
  glow?: boolean
  fallback?: Child
  class?: string
  [key: string]: any
}

export function Avatar({
  src,
  alt = '',
  size = 'md',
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
