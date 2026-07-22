import type { Child } from 'hono/jsx'

export interface AvatarProps {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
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
  const sizeMap = {
    sm: 'w-8 h-7',       // 32x28
    md: 'w-12 h-[42px]', // 48x42
    lg: 'w-16 h-14',     // 64x56
    xl: 'w-24 h-[84px]'  // 96x84
  }
  const textMap = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-base',
    xl: 'text-xl'
  }
  const sizeClass = sizeMap[size] || sizeMap.md
  const textClass = textMap[size] || textMap.md

  const statusColors = {
    online: '#10b981',
    away: '#f59e0b',
    busy: '#f43f5e',
    offline: '#94a3b8'
  }
  const statusColor = status ? statusColors[status] : null
  const hexClip = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'

  const filterGlow = glow ? 'drop-shadow(0 0 6px rgba(var(--ruri-primary-rgb), 0.6))' : ''
  const fallbackText = fallback || (alt ? alt.charAt(0).toUpperCase() : '?')

  return (
    <div
      class={`relative inline-flex items-center justify-center ${sizeClass} ${className}`.trim()}
      style={{ filter: filterGlow }}
      {...props}
    >
      {/* Outer Hexagon HUD Frame */}
      <svg
        class="absolute inset-0 w-full h-full text-ruriPrimary/60 pointer-events-none"
        viewBox="0 0 32 28"
        fill="rgba(var(--ruri-primary-rgb), 0.12)"
        stroke="currentColor"
        stroke-width="1.8"
      >
        <polygon points="8,1 24,1 31,14 24,27 8,27 1,14" />
      </svg>

      {/* Hex-Clipped Content Layer (Image or Monospace Fallback) */}
      <div
        class="relative w-[calc(100%-4px)] h-[calc(100%-4px)] bg-ruriSurface flex items-center justify-center overflow-hidden"
        style={{ clipPath: hexClip }}
      >
        {src ? (
          <img src={src} alt={alt} class="w-full h-full object-cover" />
        ) : (
          <div class={`w-full h-full flex items-center justify-center font-mono font-bold text-ruriPrimary bg-ruriPrimary/10 ${textClass}`}>
            {fallbackText}
          </div>
        )}
      </div>

      {/* Mini Flat-Top Hex Status Indicator Badge */}
      {statusColor && (
        <div
          class="absolute -bottom-0.5 -right-0.5 z-10 w-3 h-3 md:w-3.5 md:h-3.5 lg:w-4 lg:h-4 xl:w-5 xl:h-5"
          style={{
            clipPath: hexClip,
            backgroundColor: statusColor,
            boxShadow: glow ? `0 0 6px ${statusColor}` : 'none'
          }}
        >
          <div
            class="absolute inset-[1.5px] bg-ruriVoid"
            style={{ clipPath: hexClip }}
          >
            <div
              class="absolute inset-[1px]"
              style={{
                clipPath: hexClip,
                backgroundColor: statusColor
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
