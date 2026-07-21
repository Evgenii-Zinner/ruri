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
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }
  const textMap = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-xl'
  }
  const sizeClass = sizeMap[size]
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

  // Hex shape
  const hexClip = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
  
  return (
    <div class={`relative flex items-center justify-center ${sizeClass} ${className}`.trim()} {...props}>
      {/* Hexagon outline using an SVG behind the clipped content */}
      <svg
        class="absolute inset-0 w-full h-full text-ruriPrimary/60"
        viewBox="0 0 100 100"
        fill="rgba(var(--ruri-primary-rgb), 0.1)"
        stroke="currentColor"
        stroke-width="2"
        style={{ filter: 'drop-shadow(0 0 4px rgba(var(--ruri-primary-rgb), 0.4))' }}
      >
        <polygon points="25,1 75,1 99,50 75,99 25,99 1,50" />
      </svg>
      
      <div 
        class="relative w-[calc(100%-4px)] h-[calc(100%-4px)] bg-black/50 overflow-hidden flex items-center justify-center"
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
