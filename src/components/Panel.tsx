import type { Child } from 'hono/jsx'
import { Corners } from './Corners'
import { getVariantClasses, type ThemeVariant } from './theme'

export interface PanelProps {
  children?: Child
  shape?: 'rectangle' | 'sci-fi' | 'corners'
  variant?: ThemeVariant
  class?: string
  title?: Child
  status?: string
  headerRight?: Child
  footer?: Child
  noPadding?: boolean
  glow?: boolean
  [key: string]: any
}

export function Panel({
  children,
  shape = 'rectangle',
  variant = 'default',
  class: className = '',
  title,
  status,
  headerRight,
  footer,
  noPadding = false,
  glow = false,
  ...props
}: PanelProps) {
  const vStyles = getVariantClasses(variant)
  const isSciFi = shape === 'sci-fi'
  const isCorners = shape === 'corners'
  const isRectangle = shape === 'rectangle'

  const clipClass = isSciFi ? 'ruri-clip-sci-fi' : ''
  const colorHex = vStyles.hex

  const glowStyle = glow ? { filter: vStyles.dropShadow } : {}
  const borderStyle = { borderColor: colorHex }

  return (
    <div
      class={`ruri-panel-wrapper relative group flex flex-col w-full transition-all duration-300 ${className}`.trim()}
      style={{ ...glowStyle, color: colorHex }}
      {...props}
    >
      {/* Corner accents for standard rectangular panels */}
      {isRectangle && <Corners variant="panel" />}

      {/* Frame / Shape Overlay lines & decals bound directly to colorHex with interactive hover transition */}
      {(isSciFi || isCorners) && (
        <div class="ruri-frame-border absolute inset-0 pointer-events-none z-2" aria-hidden="true">
          {isSciFi && (
            <>
              {/* Outer Edge lines (opacity-60 resting -> opacity-100 on hover) */}
              <span class="absolute top-0 left-[12px] right-[12px] h-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute right-0 top-[12px] bottom-[12px] w-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute bottom-0 left-[12px] right-[12px] h-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute left-0 top-[12px] bottom-[12px] w-[1.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />

              {/* 4 Diagonal cut SVG lines */}
              <svg class="absolute top-0 left-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 12 12">
                <line x1="12" y1="0" x2="0" y2="12" stroke={colorHex} stroke-width="2" />
              </svg>
              <svg class="absolute top-0 right-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 12 12">
                <line x1="0" y1="0" x2="12" y2="12" stroke={colorHex} stroke-width="2" />
              </svg>
              <svg class="absolute bottom-0 right-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 12 12">
                <line x1="0" y1="12" x2="12" y2="0" stroke={colorHex} stroke-width="2" />
              </svg>
              <svg class="absolute bottom-0 left-0 w-[12px] h-[12px] opacity-60 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 12 12">
                <line x1="0" y1="0" x2="12" y2="12" stroke={colorHex} stroke-width="2" />
              </svg>

              {/* Sci-Fi Decorative Decals & Accents */}
              <span class="absolute -top-[3px] left-[24px] w-[16px] h-[3px] opacity-70 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute -top-[3px] left-[44px] w-[6px] h-[3px] opacity-50 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute -bottom-[3px] right-[24px] w-[20px] h-[3px] opacity-70 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute -bottom-[3px] right-[48px] w-[8px] h-[3px] opacity-50 group-hover:opacity-90 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />

              {/* Corner Bracket Accents */}
              <span class="absolute top-[2px] left-[14px] w-[8px] h-[1px] opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute top-[14px] left-[2px] w-[1px] h-[8px] opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute top-[2px] right-[14px] w-[8px] h-[1px] opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
              <span class="absolute top-[14px] right-[2px] w-[1px] h-[8px] opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: colorHex }} />
            </>
          )}

          {isCorners && (
            <>
              <span class="absolute inset-0 border opacity-30 group-hover:opacity-60 transition-opacity duration-300" style={{ borderColor: colorHex }} />
              <span class="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t-2 border-l-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: colorHex }} />
              <span class="absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t-2 border-r-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: colorHex }} />
              <span class="absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b-2 border-l-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: colorHex }} />
              <span class="absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b-2 border-r-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: colorHex }} />
            </>
          )}
        </div>
      )}

      {/* Main Panel Background Layer with Subtle Color Tint */}
      <div 
        class={`ruri-panel-bg overflow-hidden flex flex-col h-full w-full ${clipClass} ${vStyles.bgClass}`.trim()}
        style={borderStyle}
      >
        {/* HUD Header Bar - Material Surface Color Tokens */}
        {(title || status || headerRight) && (
          <div class="px-6 pt-5 pb-2 flex justify-between items-center z-1 relative border-b border-ruriOutline text-ruriOnSurface">
            <div class="flex items-center gap-3">
              {title && (
                <div class="text-[11px] font-sans font-medium uppercase tracking-widest text-ruriOnSurface group-hover:text-ruriOnSurface transition-colors duration-300">
                  {title}
                </div>
              )}
            </div>

            <div class="flex items-center gap-3">
              {status && (
                <span class="font-mono text-[10px] tracking-widest uppercase text-ruriOnSurfaceMuted group-hover:text-ruriOnSurface font-semibold transition-colors duration-300">
                  {status}
                </span>
              )}
              {headerRight}
            </div>
          </div>
        )}

        {/* Main Content Area - Text on Surface */}
        <div class={`${noPadding ? 'p-0' : 'p-6'} flex-1 relative z-1 flex flex-col text-ruriOnSurface`.trim()}>
          {children}
        </div>

        {/* Optional Integrated HUD Footer */}
        {footer && (
          <div class="px-6 py-2 border-t border-ruriOutline text-xs font-mono flex justify-between items-center z-1 relative bg-ruriSurface/40 backdrop-blur-sm text-ruriOnSurfaceMuted">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
