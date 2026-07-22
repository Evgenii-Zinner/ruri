import type { Child } from 'hono/jsx'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface HexProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  variant?: ThemeVariant
  src?: string
  color?: string
  icon?: Child
  label?: Child
  status?: 'online' | 'away' | 'busy' | 'offline'
  glow?: boolean
  active?: boolean
  fallback?: Child
  class?: string
  style?: any
  [key: string]: any
}

export function Hex({
  size = 'md',
  variant = 'default',
  src,
  color,
  icon,
  label,
  status,
  glow = false,
  active = false,
  fallback,
  class: className = '',
  style: customStyle = {},
  ...props
}: HexProps) {
  const vStyles = getVariantClasses(variant)
  const themeColor = color || vStyles.hex

  const sizeDimensions = {
    sm: { width: 32, height: 28, text: 'text-[9px]', icon: 'w-3 h-3' },
    md: { width: 48, height: 42, text: 'text-xs', icon: 'w-4 h-4' },
    lg: { width: 64, height: 56, text: 'text-sm', icon: 'w-5 h-5' },
    xl: { width: 96, height: 84, text: 'text-base', icon: 'w-7 h-7' },
    '2xl': { width: 128, height: 112, text: 'text-lg', icon: 'w-9 h-9' }
  }

  const { width, height, text: textClass, icon: iconClass } = sizeDimensions[size] || sizeDimensions.md

  const hexClip = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'

  const statusColors = {
    online: '#10b981',
    away: '#f59e0b',
    busy: '#f43f5e',
    offline: '#94a3b8'
  }
  const statusColor = status ? statusColors[status] : null
  const filterGlow = glow || active ? `drop-shadow(0 0 8px ${themeColor})` : ''

  return (
    <div
      class={`relative inline-flex items-center justify-center cursor-pointer transition-all duration-300 ${className}`.trim()}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        filter: filterGlow,
        ...customStyle
      }}
      {...props}
    >
      {/* Outer Hexagon Border Frame */}
      <div
        class="w-full h-full p-[1.5px] transition-all duration-300"
        style={{
          clipPath: hexClip,
          backgroundColor: themeColor,
          color: themeColor
        }}
      >
        {/* Inner Hex Container */}
        <div
          class="w-full h-full bg-ruriSurface relative flex flex-col items-center justify-center overflow-hidden transition-colors duration-300 group-hover:bg-ruriSurface/80"
          style={{
            clipPath: hexClip,
            backgroundColor: color ? color : undefined
          }}
        >
          {/* Background Image Layer */}
          {src && (
            <img
              src={src}
              alt={typeof label === 'string' ? label : ''}
              class="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-110"
            />
          )}

          {/* Content Overlay Layer */}
          <div className="relative z-10 flex flex-col items-center justify-center p-1 text-center gap-0.5 text-ruriOnSurface">
            {icon && (
              <div class={`${iconClass} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                {icon}
              </div>
            )}

            {label && (
              <span class={`font-sans font-bold uppercase tracking-wider leading-none ${textClass}`}>
                {label}
              </span>
            )}

            {!src && !icon && !label && fallback && (
              <span class={`font-mono font-bold ${textClass}`} style={{ color: themeColor }}>
                {fallback}
              </span>
            )}
          </div>

          {/* Active Overlay Glow */}
          {active && (
            <div
              class="absolute inset-0 pointer-events-none opacity-20"
              style={{ backgroundColor: themeColor }}
            />
          )}
        </div>
      </div>

      {/* Status Indicator Badge */}
      {statusColor && (
        <div
          class="absolute -bottom-0.5 -right-0.5 z-20 w-3 h-3 md:w-3.5 md:h-3.5 lg:w-4 lg:h-4"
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
