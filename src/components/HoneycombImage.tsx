import { Corners } from './Corners'
import { getVariantClasses, ThemeVariant } from './theme'
import { stretchedHexClip } from './constants'

export interface HoneycombImageProps {
  src: string
  alt?: string
  variant?: ThemeVariant
  headerText?: string
  class?: string
  [key: string]: any
}

export function HoneycombImage({
  src,
  alt = '',
  variant = 'default',
  headerText,
  class: className = '',
  ...props
}: HoneycombImageProps) {
  const { textClass, baseColorClass, bgClass, dropShadow } = getVariantClasses(variant)

  return (
    <div class={`relative ruri-panel-wrapper inline-block ${className}`.trim()} {...props}>
      <div
        class={`relative w-full h-full border overflow-hidden transition-colors duration-300 ${baseColorClass} ${bgClass}`}
        style={{ filter: dropShadow }}
      >
        <Corners variant="panel" class={textClass} />

        {headerText && (
          <div class={`px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-widest border-b border-current ${baseColorClass}`}>
            {headerText}
          </div>
        )}

        <div class="relative w-full aspect-video p-4 group">
          {/* SVG Honeycomb overlay mask */}
          <div class="absolute inset-4 z-10 pointer-events-none mix-blend-overlay">
            <svg
              class="w-full h-full text-current opacity-30 transition-opacity duration-300 group-hover:opacity-70"
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="100%"
            >
              <defs>
                <pattern id="honeycomb-pattern" x="0" y="0" width="31.2" height="18" patternUnits="userSpaceOnUse">
                  <path d="M0 9 L5.2 0 L15.6 0 L20.8 9 L15.6 18 L5.2 18 Z M20.8 9 L31.2 9" stroke="currentColor" stroke-width="1.5" fill="none" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#honeycomb-pattern)" />
            </svg>
          </div>

          {/* Actual Image with flat-top hex clip-path */}
          <div
            class="relative w-full h-full overflow-hidden bg-black/50"
            style={{ clipPath: stretchedHexClip }}
          >
            <img src={src} alt={alt} class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />

            {/* Inner scanline effect */}
            <div class="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay" style={{ background: 'repeating-linear-gradient(to bottom, transparent 0, transparent 2px, black 2px, black 4px)' }}></div>
          </div>

          {/* HUD Target brackets (corners of the hex) */}
          <div class="absolute inset-4 pointer-events-none z-20 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
             <svg
              class="w-full h-full text-current drop-shadow-md"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              stroke="currentColor"
              stroke-width="0.5"
            >
              <polyline points="3,5 15,5" />
              <polyline points="85,5 97,5" />
              <polyline points="3,95 15,95" />
              <polyline points="85,95 97,95" />

              <polyline points="95,50 100,50" />
              <polyline points="0,50 5,50" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}