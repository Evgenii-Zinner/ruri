import { Panel } from './Panel'

export interface AvatarProps {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  shape?: 'hex' | 'square'
  fallback?: string
  class?: string
  [key: string]: any
}

export function Avatar({
  src,
  alt = '',
  size = 'md',
  shape = 'hex',
  fallback,
  class: className = '',
  ...props
}: AvatarProps) {
  const hexSizeMap = {
    sm: 'w-[32px] h-[28px]',
    md: 'w-[48px] h-[42px]',
    lg: 'w-[64px] h-[56px]'
  }
  const squareSizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }
  const textMap = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg'
  }
  const sizeClass = shape === 'square' ? squareSizeMap[size] : hexSizeMap[size]
  const textClass = textMap[size]

  if (shape === 'square') {
    return (
      <div class={`relative ${sizeClass} ${className}`.trim()} {...props}>
        <Panel class="w-full h-full !p-0 overflow-hidden flex items-center justify-center">
          {src ? (
            <img src={src} alt={alt} class="w-full h-full object-cover" />
          ) : (
            <div class={`w-full h-full flex items-center justify-center font-mono font-bold text-ruriPrimary ${textClass}`}>
              {fallback || alt.charAt(0) || '?'}
            </div>
          )}
        </Panel>
      </div>
    )
  }

  // Flat-top Hex shape with exact 32:28 aspect ratio
  const hexClip = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
  
  return (
    <div class={`relative flex items-center justify-center ${sizeClass} ${className}`.trim()} {...props}>
      {/* Hexagon outline SVG aligned with 32:28 aspect ratio */}
      <svg
        class="absolute inset-0 w-full h-full text-ruriPrimary/60 pointer-events-none"
        viewBox="0 0 32 28"
        fill="rgba(var(--ruri-primary-rgb), 0.12)"
        stroke="currentColor"
        stroke-width="1.5"
        style={{ filter: 'drop-shadow(0 0 4px rgba(var(--ruri-primary-rgb), 0.4))' }}
      >
        <polygon points="8,1 24,1 31,14 24,27 8,27 1,14" />
      </svg>
      
      <div 
        class="relative w-[calc(100%-3px)] h-[calc(100%-3px)] bg-ruriVoidBg overflow-hidden flex items-center justify-center"
        style={{ clipPath: hexClip }}
      >
        {src ? (
          <img src={src} alt={alt} class="w-full h-full object-cover" />
        ) : (
          <div class={`font-mono font-bold text-ruriPrimary ${textClass}`}>
            {fallback || alt.charAt(0) || '?'}
          </div>
        )}
      </div>
    </div>
  )
}

