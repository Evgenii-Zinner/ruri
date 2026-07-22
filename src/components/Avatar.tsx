import { Corners } from './Corners'


export interface AvatarProps {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  shape?: 'hex' | 'square' | 'honeycomb' | 'sci-fi'
  status?: 'online' | 'away' | 'busy' | 'offline'
  glow?: boolean
  fallback?: string
  class?: string
  [key: string]: any
}

export function Avatar({
  src,
  alt = '',
  size = 'md',
  shape = 'hex',
  status,
  glow = false,
  fallback,
  class: className = '',
  ...props
}: AvatarProps) {
  const sizeMap = {
    sm: 'w-8 h-7', // 32x28
    md: 'w-12 h-[42px]', // 48x42
    lg: 'w-16 h-14', // 64x56
    xl: 'w-24 h-[84px]' // 96x84
  }
  const textMap = {
    sm: 'text-[10px]',
    md: 'text-sm',
    lg: 'text-lg',
    xl: 'text-2xl'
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

  // Used for text and basic strokes
  const baseColor = 'rgb(var(--ruri-primary-rgb))'

  const filterGlow = glow ? 'drop-shadow(0 0 6px rgba(var(--ruri-primary-rgb), 0.6))' : ''

  // Fallback letters
  const fallbackText = fallback || alt.charAt(0) || '?'

  const fallbackElement = (
    <div class={`w-full h-full flex items-center justify-center font-mono font-bold ${textClass}`} style={{ color: baseColor, backgroundColor: 'rgba(var(--ruri-primary-rgb), 0.1)' }}>
      {fallbackText}
    </div>
  )

  const imageElement = src ? (
    <img src={src} alt={alt} class="w-full h-full object-cover" />
  ) : fallbackElement

  const statusIndicator = statusColor && (
    <div
      class="absolute -bottom-1 -right-1 z-10 w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"
      style={{
        clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
        backgroundColor: statusColor,
        boxShadow: glow ? `0 0 6px ${statusColor}` : 'none'
      }}
    >
      <div
        class="absolute inset-[2px] bg-black"
        style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
      >
        <div
          class="absolute inset-[1px]"
          style={{
            clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
            backgroundColor: statusColor
          }}
        />
      </div>
    </div>
  )

  if (shape === 'square') {
    return (
      <div class={`relative inline-flex items-center justify-center ${sizeClass} ${className}`.trim()} style={{ filter: filterGlow }} {...props}>
        <div class="relative w-full h-full border border-ruriPrimary/30 bg-black/50">
          <Corners variant="panel" class="text-ruriPrimary/80" />
          <div class="absolute inset-[2px] overflow-hidden">
            {imageElement}
          </div>
        </div>
        {statusIndicator}
      </div>
    )
  }

  if (shape === 'sci-fi') {
    const sciFiClip = 'polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)'
    return (
      <div class={`relative inline-flex items-center justify-center ${sizeClass} ${className}`.trim()} style={{ filter: filterGlow }} {...props}>
        <div class="relative w-full h-full bg-ruriPrimary/30" style={{ clipPath: sciFiClip }}>
          <div class="absolute inset-[2px] bg-black/50" style={{ clipPath: sciFiClip }}>
            <div class="absolute inset-0 overflow-hidden">
              {imageElement}
            </div>
          </div>
        </div>
        {statusIndicator}
      </div>
    )
  }

  const hexClip = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'

  if (shape === 'honeycomb') {
    return (
      <div class={`relative inline-flex items-center justify-center ${sizeClass} ${className}`.trim()} style={{ filter: filterGlow }} {...props}>
         <svg
          class="absolute inset-0 w-full h-full text-ruriPrimary"
          viewBox="0 0 100 100"
          fill="rgba(var(--ruri-primary-rgb), 0.1)"
          stroke="currentColor"
          stroke-width="3"
        >
          {/* Main outer hex */}
          <polygon points="25,2 75,2 98,50 75,98 25,98 2,50" />

          {/* Inner multi-cell styling lines */}
          <line x1="25" y1="2" x2="25" y2="15" stroke-width="2" />
          <line x1="75" y1="2" x2="75" y2="15" stroke-width="2" />
          <line x1="2" y1="50" x2="15" y2="50" stroke-width="2" />
          <line x1="98" y1="50" x2="85" y2="50" stroke-width="2" />
          <line x1="25" y1="98" x2="25" y2="85" stroke-width="2" />
          <line x1="75" y1="98" x2="75" y2="85" stroke-width="2" />
        </svg>
        <div
          class="relative w-[calc(100%-8px)] h-[calc(100%-8px)] bg-black/50 overflow-hidden"
          style={{ clipPath: hexClip }}
        >
          {imageElement}
        </div>
        {statusIndicator}
      </div>
    )
  }

  // Default Hex shape
  return (
    <div class={`relative inline-flex items-center justify-center ${sizeClass} ${className}`.trim()} style={{ filter: filterGlow }} {...props}>
      <svg
        class="absolute inset-0 w-full h-full text-ruriPrimary/60"
        viewBox="0 0 100 100"
        fill="rgba(var(--ruri-primary-rgb), 0.1)"
        stroke="currentColor"
        stroke-width="2"
      >
        <polygon points="25,1 75,1 99,50 75,99 25,99 1,50" />
      </svg>
      
      <div 
        class="relative w-[calc(100%-4px)] h-[calc(100%-4px)] bg-black/50 overflow-hidden"
        style={{ clipPath: hexClip }}
      >
         {imageElement}
      </div>
      {statusIndicator}
    </div>
  )
}